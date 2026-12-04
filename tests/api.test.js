import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { Readable } from 'node:stream';
import { openDatabase } from '../server/database.js';
import { createApiHandler } from '../server/app.js';
const credentials={email:'admin@nexo.local',password:'NexoDemo2026!'};
const valid={name:'Proyecto de prueba',client:'Cliente Prueba',client_email:'cliente@example.com',domain:'prueba.example',plan:'esencial',status:'desarrollo',developer_id:1};
const contact={name:'Ana Demo',email:'ana@example.com',subject:'Consulta por hosting',message:'Quisiera consultar por los planes de alojamiento.'};
async function setup(t,mailOptions={}){
 const db=openDatabase(':memory:',credentials);let now=Date.now();
 const mailer={mode:'preview',send:async()=>({status:'preview',messageId:'test-id'}),...mailOptions};
 const handler=createApiHandler({db,mailer,clock:()=>now});
 let server,base;
 if(process.env.NEXO_HTTP_TESTS==='1'){
   server=createServer(async(req,res)=>{if(!await handler(req,res)){res.statusCode=404;res.end();}});
   server.listen(0,'127.0.0.1');await once(server,'listening');
   base=`http://127.0.0.1:${server.address().port}`;
 }
 t.after(async()=>{if(server)await new Promise(resolve=>server.close(resolve));db.close();});
 let cookie='';
 const request=async(path,method='GET',body,headers={})=>{
   const allHeaders={...(body?{'Content-Type':'application/json'}:{}),...(cookie?{Cookie:cookie}:{}),...headers};
   if(server)return fetch(base+'/api'+path,{method,headers:allHeaders,...(body?{body:JSON.stringify(body)}:{})});
   // Solo se sustituye el transporte. Se ejecutan el controlador real y SQLite.
   const req=Readable.from(body?[Buffer.from(JSON.stringify(body))]:[]);
   Object.assign(req,{method,url:'/api'+path,headers:Object.fromEntries(Object.entries(allHeaders).map(([k,v])=>[k.toLowerCase(),v])),socket:{remoteAddress:'127.0.0.1'}});
   const responseHeaders=new Headers();let responseBody;
   const res={statusCode:200,setHeader:(k,v)=>responseHeaders.set(k,v),end:value=>{responseBody=value;}};
   await handler(req,res);
   return new Response(res.statusCode===204?null:responseBody,{status:res.statusCode,headers:responseHeaders});
 };
 const login=async()=>{const r=await request('/auth/login','POST',credentials);cookie=r.headers.get('set-cookie').split(';')[0];return r;};
 return{db,request,login,expire:()=>{now+=9*3600000;}};
}
test('las rutas privadas requieren sesión y el directorio es público',async t=>{const s=await setup(t);assert.equal((await s.request('/projects')).status,401);assert.equal((await s.request('/contacts')).status,401);assert.equal((await s.request('/database/export')).status,401);assert.equal((await s.request('/developers')).status,200);});
test('login, ciclo CRUD completo y logout',async t=>{
 const s=await setup(t);assert.equal((await s.login()).status,200);
 let r=await s.request('/projects','POST',valid);assert.equal(r.status,201);const project=await r.json();assert.equal(project.domain,valid.domain);
 assert.equal((await s.request(`/projects/${project.id}`)).status,200);
 r=await s.request(`/projects/${project.id}`,'PUT',{...valid,name:'Proyecto modificado',status:'activo'});assert.equal(r.status,200);assert.equal((await r.json()).name,'Proyecto modificado');
 assert.equal((await s.request(`/projects/${project.id}`,'DELETE',{})).status,204);assert.equal((await s.request(`/projects/${project.id}`)).status,404);
 assert.equal((await s.request('/auth/logout','POST',{})).status,200);assert.equal((await s.request('/projects')).status,401);
});
test('rechaza dominios duplicados y responsables inexistentes',async t=>{const s=await setup(t);await s.login();assert.equal((await s.request('/projects','POST',valid)).status,201);assert.equal((await s.request('/projects','POST',valid)).status,409);assert.equal((await s.request('/projects','POST',{...valid,domain:'otra.example',developer_id:999})).status,400);});
test('una contraseña incorrecta no abre sesión',async t=>{const s=await setup(t);assert.equal((await s.request('/auth/login','POST',{...credentials,password:'mal'})).status,401);});
test('rechaza cambios con origen de otro sitio',async t=>{const s=await setup(t);await s.login();assert.equal((await s.request('/projects','POST',valid,{Origin:'https://otro.example'})).status,403);});
test('rechaza cuerpos JSON inválidos semánticamente',async t=>{const s=await setup(t);assert.equal((await s.request('/contact','POST',[])).status,400);});
test('la cookie expira y no permite seguir administrando',async t=>{const s=await setup(t);await s.login();s.expire();assert.equal((await s.request('/projects')).status,401);});
test('la consulta de prueba no dice que se haya enviado un email real',async t=>{const s=await setup(t);const r=await s.request('/contact','POST',contact);assert.equal(r.status,201);const data=await r.json();assert.equal(data.delivery,'preview');assert.match(data.message,/no se envió/);assert.equal(s.db.prepare('SELECT delivery_status FROM contacts').get().delivery_status,'preview');});
test('el fallo SMTP conserva la consulta y devuelve error',async t=>{const s=await setup(t,{mode:'smtp',send:async()=>{throw new Error('SMTP fuera de servicio');}});const r=await s.request('/contact','POST',contact);assert.equal(r.status,502);assert.equal(s.db.prepare('SELECT delivery_status FROM contacts').get().delivery_status,'failed');});
test('el transporte que acepta el mensaje registra el envío',async t=>{const s=await setup(t,{mode:'smtp',send:async()=>({status:'sent',messageId:'smtp-test'})});const r=await s.request('/contact','POST',contact);assert.equal((await r.json()).delivery,'sent');assert.equal(s.db.prepare('SELECT message_id FROM contacts').get().message_id,'smtp-test');});
test('limita los envíos repetidos del formulario',async t=>{const s=await setup(t);for(let i=0;i<5;i++)assert.equal((await s.request('/contact','POST',contact)).status,201);assert.equal((await s.request('/contact','POST',contact)).status,429);});
test('la exportación desde la API incluye SQL y excluye contraseñas',async t=>{const s=await setup(t);await s.login();const r=await s.request('/database/export');assert.match(r.headers.get('content-disposition'),/nexo-export.sql/);const sql=await r.text();assert.match(sql,/INSERT INTO projects/);assert.ok(!sql.includes(credentials.password));});
