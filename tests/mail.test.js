import test from 'node:test';
import assert from 'node:assert/strict';
import { createMailer, renderContact } from '../server/mail.js';
test('SMTP incompleto falla de forma explícita',()=>assert.throws(()=>createMailer({MAIL_MODE:'smtp'}),/Completá/));
test('producción exige envío real',()=>assert.throws(()=>createMailer({NODE_ENV:'production',MAIL_MODE:'preview'}),/Producción/));
test('Handlebars escapa HTML ingresado por el usuario',async t=>{
 try{const result=await renderContact({id:1,name:'<script>alert(1)</script>',email:'a@example.com',subject:'Consulta',message:'Mensaje seguro de prueba'});assert.ok(!result.html.includes('<script>'));assert.ok(result.html.includes('&lt;script&gt;'));assert.ok(result.text.includes('<script>'));}
 catch(e){if(e.code==='ERR_MODULE_NOT_FOUND'){t.skip('Handlebars no está instalado en este entorno; ejecutar npm install y repetir.');return;}throw e;}
});
