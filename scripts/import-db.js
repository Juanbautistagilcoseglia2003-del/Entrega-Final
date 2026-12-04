import { DatabaseSync } from 'node:sqlite';
import { closeSync, mkdirSync, openSync, readFileSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const source = resolve(process.argv[2] || 'database/nexo-export.sql');
const destination = resolve(process.env.DATABASE_PATH || './data/nexo.sqlite');
let created = false;
let db;
try {
  const sql = readFileSync(source, 'utf8');
  mkdirSync(dirname(destination), { recursive: true });
  // La importación solo admite una base nueva para conservar los datos existentes.
  closeSync(openSync(destination, 'wx', 0o600));
  created = true;
  db = new DatabaseSync(destination);
  db.exec(sql);
  for (const table of ['settings', 'admins', 'sessions', 'developers', 'projects', 'contacts']) {
    db.prepare(`SELECT count(*) FROM ${table}`).get();
  }
  if (db.prepare('PRAGMA integrity_check').get().integrity_check !== 'ok' || db.prepare('PRAGMA foreign_key_check').all().length) {
    throw new Error('La base importada tiene errores de integridad.');
  }
  db.close();
  db = undefined;
  console.log('Base importada. Ejecutá npm run db:init para crear el acceso de administración definido en .env.');
} catch (error) {
  db?.close();
  if (created) {
    for (const suffix of ['', '-wal', '-shm', '-journal']) rmSync(destination + suffix, { force: true });
  }
  console.error(error.code === 'EEXIST'
    ? 'La base de destino ya existe. Sus datos se conservaron. Elegí otra ruta con DATABASE_PATH en .env.'
    : `No se pudo importar la base: ${error.message}`);
  process.exitCode = 1;
}
