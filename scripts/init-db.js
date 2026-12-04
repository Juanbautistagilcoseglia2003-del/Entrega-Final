import { openDatabase } from '../server/database.js';
const db = openDatabase();
console.log(`Base preparada: ${db.prepare('SELECT count(*) AS total FROM projects').get().total} proyectos. Los datos existentes se conservan.`);
db.close();
