import { writeFileSync } from 'node:fs';
import { openDatabase, exportDatabase } from '../server/database.js';
const db = openDatabase();
writeFileSync(new URL('../database/nexo-export.sql', import.meta.url), exportDatabase(db));
db.close(); console.log('Exportación lista en database/nexo-export.sql');
