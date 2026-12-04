import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openDatabase } from '../server/database.js';

function workspace(t) {
  const directory = mkdtempSync(join(tmpdir(), 'nexo-import-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  return directory;
}
const run = (destination, source = 'database/nexo-export.sql') => spawnSync(process.execPath, ['scripts/import-db.js', source], {
  encoding: 'utf8', env: { ...process.env, DATABASE_PATH: destination }
});

test('la base entregada se importa y permite crear el administrador sin duplicar datos', t => {
  const destination = join(workspace(t), 'importada.sqlite');
  const result = run(destination);
  assert.equal(result.status, 0, result.stderr);
  const db = openDatabase(destination, { email: 'admin@nexo.local', password: 'NexoDemo2026!' });
  assert.equal(db.prepare('SELECT count(*) AS total FROM projects').get().total, 4);
  assert.equal(db.prepare('SELECT count(*) AS total FROM developers').get().total, 3);
  assert.equal(db.prepare('SELECT count(*) AS total FROM admins').get().total, 1);
  db.close();
});

test('importar sobre un archivo existente falla y conserva sus bytes', t => {
  const destination = join(workspace(t), 'existente.sqlite');
  writeFileSync(destination, 'datos que deben conservarse');
  assert.equal(run(destination).status, 1);
  assert.equal(readFileSync(destination, 'utf8'), 'datos que deben conservarse');
});

test('una importación SQL fallida elimina únicamente la base incompleta', t => {
  const directory = workspace(t);
  const destination = join(directory, 'fallida.sqlite');
  const source = join(directory, 'invalido.sql');
  writeFileSync(source, 'CREATE TABLE example (id INTEGER); SQL INVALIDO;');
  assert.equal(run(destination, source).status, 1);
  assert.equal(existsSync(destination), false);
  assert.equal(readFileSync(source, 'utf8'), 'CREATE TABLE example (id INTEGER); SQL INVALIDO;');
});
