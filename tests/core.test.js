import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { openDatabase, exportDatabase, hashPassword, verifyPassword } from '../server/database.js';
import { contactInput, projectInput, positiveId } from '../server/validation.js';
const options={email:'admin@nexo.local',password:'NexoDemo2026!'};
const valid={name:'Mi web',client:'Cliente Demo',client_email:'cliente@example.com',domain:'mi-web.example',plan:'esencial',status:'desarrollo',developer_id:1};
test('la base inicial contiene proyectos y relaciones válidas',()=>{
 const db=openDatabase(':memory:',options);
 assert.equal(db.prepare('SELECT count(*) AS n FROM projects').get().n,4);
 assert.equal(db.prepare('PRAGMA foreign_key_check').all().length,0);db.close();
});
test('un reinicio conserva cambios y no repone proyectos eliminados',()=>{
 const directory=mkdtempSync(join(tmpdir(),'nexo-'));const path=join(directory,'test.sqlite');
 try{let db=openDatabase(path,options);db.exec('DELETE FROM projects');db.close();db=openDatabase(path,options);assert.equal(db.prepare('SELECT count(*) AS n FROM projects').get().n,0);db.close();}finally{rmSync(directory,{recursive:true,force:true});}
});
test('la exportación SQL se importa en una base vacía y omite datos privados',()=>{
 const db=openDatabase(':memory:',options);db.prepare("INSERT INTO contacts (name,email,subject,message,delivery_status) VALUES ('Privado','privado@example.com','Consulta','Mensaje privado','preview')").run();
 const sql=exportDatabase(db);const imported=new DatabaseSync(':memory:');imported.exec(sql);
 assert.equal(imported.prepare('SELECT count(*) AS n FROM projects').get().n,4);
 assert.equal(imported.prepare('SELECT count(*) AS n FROM admins').get().n,0);
 assert.equal(imported.prepare('SELECT count(*) AS n FROM contacts').get().n,0);
 assert.ok(!sql.includes('privado@example.com'));db.close();imported.close();
});
test('los hashes son distintos para la misma contraseña y verifican correctamente',()=>{
 const a=hashPassword(options.password),b=hashPassword(options.password);assert.notEqual(a,b);assert.ok(verifyPassword(options.password,a));assert.equal(verifyPassword('incorrecta',a),false);assert.equal(verifyPassword({},a),false);
});
test('la validación normaliza datos de proyecto',()=>{assert.equal(projectInput({...valid,domain:'MI-WEB.EXAMPLE'}).domain,'mi-web.example');});
for(const [key,value]of [['domain','https://miweb.com'],['client_email','sin-email'],['plan','gratis'],['status','inexistente'],['developer_id',-1],['name',' ']])test(`rechaza el campo inválido ${key}`,()=>assert.throws(()=>projectInput({...valid,[key]:value}),{status:400}));
test('la validación de consultas exige un mensaje suficientemente largo',()=>assert.throws(()=>contactInput({name:'Ana',email:'ana@example.com',subject:'Hola',message:'Corto'}),{status:400}));
test('rechaza identificadores parciales y fuera del rango seguro',()=>{for(const value of ['1abc','1e2',0,'9007199254740992'])assert.throws(()=>positiveId(value),{status:400});});
