import { randomBytes } from 'node:crypto';
import { HttpError, contactInput, email, positiveId, projectInput } from './validation.js';
import { exportDatabase, tokenHash, verifyPassword } from './database.js';

// API HTTP de Node.js. Next.js se ocupa de todas las páginas del frontend.
export function createApiHandler({ db, mailer, appUrl = 'http://localhost:3000', secureCookie = false, clock = Date.now }) {
  const buckets = new Map();
  const project = id => {
    const row = db.prepare('SELECT * FROM projects WHERE id=?').get(id);
    if (!row) throw new HttpError(404, 'El proyecto no existe.');
    return row;
  };
  const checkDeveloper = id => {
    if (!db.prepare('SELECT id FROM developers WHERE id=?').get(id)) throw new HttpError(400, 'El desarrollador no existe.');
  };
  const send = (res, code, data) => {
    res.statusCode = code;
    if (code === 204) return res.end();
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(data));
  };
  function rateLimit(req, key, max, windowMs) {
    const now = clock();
    for (const [id, bucket] of buckets) if (bucket.reset <= now) buckets.delete(id);
    const id = `${key}:${req.socket.remoteAddress}`;
    let bucket = buckets.get(id);
    if (!bucket) { bucket = { count: 0, reset: now + windowMs }; buckets.set(id, bucket); }
    if (++bucket.count > max) throw new HttpError(429, 'Demasiados intentos. Esperá unos minutos.');
  }
  function authenticate(req) {
    const token = req.headers.cookie?.split(';').map(s => s.trim()).find(s => s.startsWith('nexo_session='))?.slice(13);
    if (!token || !/^[a-f0-9]{64}$/.test(token)) throw new HttpError(401, 'Iniciá sesión para continuar.');
    const session = db.prepare('SELECT s.token_hash, a.id, a.email FROM sessions s JOIN admins a ON a.id=s.admin_id WHERE s.token_hash=? AND s.expires_at>?').get(tokenHash(token), clock());
    if (!session) throw new HttpError(401, 'La sesión venció. Volvé a ingresar.');
    return session;
  }
  async function body(req) {
    if (!req.headers['content-type']?.toLowerCase().startsWith('application/json')) throw new HttpError(415, 'Se requiere JSON.');
    let size = 0; const chunks = [];
    for await (const chunk of req) {
      size += chunk.length;
      if (size > 20480) throw new HttpError(413, 'El formulario supera el tamaño permitido.');
      chunks.push(chunk);
    }
    let value;
    try { value = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
    catch { throw new HttpError(400, 'El JSON no es válido.'); }
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new HttpError(400, 'El formulario no es válido.');
    return value;
  }
  return async function handleApi(req, res) {
    const path = new URL(req.url, 'http://localhost').pathname;
    if (!path.startsWith('/api/') && path !== '/api') return false;
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    try {
      const method = req.method;
      let input;
      if (['POST','PUT','DELETE'].includes(method)) {
        if ((req.headers.origin && req.headers.origin !== new URL(appUrl).origin) || req.headers['sec-fetch-site'] === 'cross-site')
          throw new HttpError(403, 'Origen no autorizado.');
        input = await body(req);
      }
      if (path === '/api/health' && method === 'GET') { send(res,200,{ok:true,mailMode:mailer.mode}); return true; }
      if (path === '/api/developers' && method === 'GET') { send(res,200,db.prepare('SELECT * FROM developers ORDER BY id').all()); return true; }
      if (path === '/api/auth/login' && method === 'POST') {
        rateLimit(req,'login',10,15*60000);
        const admin = db.prepare('SELECT * FROM admins WHERE email=?').get(email(input.email));
        if (!verifyPassword(input.password,admin?.password_hash)) throw new HttpError(401,'Email o contraseña incorrectos.');
        const token = randomBytes(32).toString('hex');
        db.prepare('DELETE FROM sessions WHERE expires_at<=?').run(clock());
        db.prepare('INSERT INTO sessions VALUES (?,?,?)').run(tokenHash(token),admin.id,clock()+8*3600000);
        res.setHeader('Set-Cookie',`nexo_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=28800${secureCookie?'; Secure':''}`);
        send(res,200,{email:admin.email}); return true;
      }
      if (path === '/api/contact' && method === 'POST') {
        rateLimit(req,'contact',5,10*60000);
        if(input.website)throw new HttpError(400,'No se pudo procesar la consulta.');
        const c=contactInput(input);
        const result=db.prepare("INSERT INTO contacts (name,email,subject,message,delivery_status) VALUES (?,?,?,?,'pending')").run(c.name,c.email,c.subject,c.message);
        const id=Number(result.lastInsertRowid);
        try {
          const delivery=await mailer.send({...c,id});
          db.prepare('UPDATE contacts SET delivery_status=?,message_id=? WHERE id=?').run(delivery.status,delivery.messageId||null,id);
          send(res,201,{id,delivery:delivery.status,message:delivery.status==='sent'?'Tu consulta se envió por correo. Gracias por escribirnos.':'Consulta guardada en modo demostración. Se generó una vista del correo; no se envió a una casilla real.'});
        } catch(error) {
          db.prepare("UPDATE contacts SET delivery_status='failed' WHERE id=?").run(id);
          console.error('No se pudo enviar la consulta',id,error.code||error.name);
          throw new HttpError(502,`Guardamos tu consulta #${id}, pero el correo no pudo enviarse. Intentá más tarde.`);
        }
        return true;
      }
      const known = /^\/api\/(auth\/(me|logout)|projects(?:\/[^/]+)?|contacts(?:\/[^/]+\/html)?|database\/export)$/.test(path);
      if(!known)throw new HttpError(404,'El recurso no existe.');
      const admin=authenticate(req);
      if(path==='/api/auth/me'&&method==='GET'){send(res,200,{email:admin.email});return true;}
      if(path==='/api/auth/logout'&&method==='POST'){
        db.prepare('DELETE FROM sessions WHERE token_hash=?').run(admin.token_hash);
        res.setHeader('Set-Cookie',`nexo_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secureCookie?'; Secure':''}`);
        send(res,200,{ok:true});return true;
      }
      if(path==='/api/projects'&&method==='GET'){
        send(res,200,db.prepare('SELECT p.*,d.name AS developer_name FROM projects p JOIN developers d ON d.id=p.developer_id ORDER BY p.id DESC').all());return true;
      }
      if(path==='/api/projects'&&method==='POST'){
        const p=projectInput(input);checkDeveloper(p.developer_id);
        const r=db.prepare('INSERT INTO projects (name,client,client_email,domain,plan,status,developer_id) VALUES (?,?,?,?,?,?,?)').run(...Object.values(p));
        send(res,201,project(Number(r.lastInsertRowid)));return true;
      }
      const match=path.match(/^\/api\/projects\/([^/]+)$/);
      if(match){
        const id=positiveId(match[1]);project(id);
        if(method==='GET'){send(res,200,project(id));return true;}
        if(method==='PUT'){
          const p=projectInput(input);checkDeveloper(p.developer_id);
          db.prepare("UPDATE projects SET name=?,client=?,client_email=?,domain=?,plan=?,status=?,developer_id=?,updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id=?").run(...Object.values(p),id);
          send(res,200,project(id));return true;
        }
        if(method==='DELETE'){db.prepare('DELETE FROM projects WHERE id=?').run(id);send(res,204);return true;}
      }
      if(path==='/api/contacts'&&method==='GET'){send(res,200,db.prepare('SELECT * FROM contacts ORDER BY id DESC LIMIT 200').all());return true;}
      const mailMatch=path.match(/^\/api\/contacts\/([^/]+)\/html$/);
      if(mailMatch&&method==='GET'){
        const c=db.prepare('SELECT * FROM contacts WHERE id=?').get(positiveId(mailMatch[1]));
        if(!c)throw new HttpError(404,'La consulta no existe.');
        const {renderContact}=await import('./mail.js');
        res.setHeader('Content-Type','text/html; charset=utf-8');
        res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; sandbox");
        res.end((await renderContact(c)).html);return true;
      }
      if(path==='/api/database/export'&&method==='GET'){
        res.setHeader('Content-Disposition','attachment; filename="nexo-export.sql"');
        res.setHeader('Content-Type','text/plain; charset=utf-8');res.end(exportDatabase(db));return true;
      }
      throw new HttpError(405,'El método no está permitido.');
    }catch(err){
      const conflict=err.code?.startsWith('ERR_SQLITE')&&err.message.includes('UNIQUE');
      const status=conflict?409:err.status||500;
      if(status>=500)console.error('Error de servidor:',err.code||err.name);
      send(res,status,{error:conflict?'Ya existe un proyecto con ese dominio.':status===500?'Ocurrió un error inesperado.':err.message});
    }
    return true;
  };
}
