import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';

export function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  return `${salt}:${scryptSync(password, salt, 64).toString('hex')}`;
}
export function verifyPassword(password, stored) {
  if (typeof password !== 'string' || password.length > 200 || !stored) return false;
  const [salt, encoded] = stored.split(':');
  const actual = scryptSync(password, salt, 64);
  const expected = Buffer.from(encoded, 'hex');
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
export const tokenHash = token => createHash('sha256').update(token).digest('hex');

export function openDatabase(path = process.env.DATABASE_PATH || './data/nexo.sqlite', options = {}) {
  if (path !== ':memory:') mkdirSync(dirname(resolve(path)), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec('PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;');
  db.exec(readFileSync(new URL('../database/schema.sql', import.meta.url), 'utf8'));
  // Nunca repone registros borrados por el usuario: el seed corre solo una vez.
  if (!db.prepare("SELECT value FROM settings WHERE key='seed_version'").get()) {
    db.exec('BEGIN');
    try {
      db.exec(readFileSync(new URL('../database/seed.sql', import.meta.url), 'utf8'));
      db.prepare("INSERT INTO settings (key,value) VALUES ('seed_version','1')").run();
      db.exec('COMMIT');
    } catch (e) { db.exec('ROLLBACK'); throw e; }
  }
  if (!db.prepare('SELECT id FROM admins LIMIT 1').get()) {
    const password = options.password || process.env.ADMIN_PASSWORD;
    const email = options.email || process.env.ADMIN_EMAIL;
    if (!password || password.length < 12 || !email) {
      db.close();
      throw new Error('Configurá ADMIN_EMAIL y ADMIN_PASSWORD (mínimo 12 caracteres) en .env. Consultá .env.example.');
    }
    db.prepare('INSERT INTO admins (email,password_hash) VALUES (?,?)').run(email.toLowerCase(), hashPassword(password));
  }
  return db;
}

export function exportDatabase(db) {
  const quote = value => value === null ? 'NULL' : typeof value === 'number' ? String(value) : `'${String(value).replaceAll("'", "''")}'`;
  const tables = ['settings', 'developers', 'projects'];
  let sql = '-- Nexo: exportación SQLite sin usuarios, sesiones ni consultas privadas.\nPRAGMA foreign_keys=ON;\nBEGIN TRANSACTION;\n';
  sql += readFileSync(new URL('../database/schema.sql', import.meta.url), 'utf8') + '\n';
  for (const table of tables) {
    for (const row of db.prepare(`SELECT * FROM ${table}`).all()) {
      sql += `INSERT INTO ${table} (${Object.keys(row).join(', ')}) VALUES (${Object.values(row).map(quote).join(', ')});\n`;
    }
  }
  return sql + 'COMMIT;\n';
}
