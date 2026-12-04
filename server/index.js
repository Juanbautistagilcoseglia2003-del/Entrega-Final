import next from 'next';
import { createServer } from 'node:http';
import { createApiHandler } from './app.js';
import { openDatabase } from './database.js';
import { createMailer } from './mail.js';

const dev = !process.argv.includes('--production');
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '127.0.0.1';
const appUrl = process.env.APP_URL || `http://localhost:${port}`;
const mailer = createMailer(dev ? process.env : { ...process.env, NODE_ENV: 'production' });
const db = openDatabase();
const frontend = next({ dev, hostname: host, port, webpack: true });
await frontend.prepare();
const api = createApiHandler({ db, mailer, appUrl, secureCookie: process.env.COOKIE_SECURE === 'true' });
const handler = frontend.getRequestHandler();
const server = createServer(async (req,res) => {
  if (!await api(req,res)) handler(req,res);
});
server.headersTimeout = 15000;
server.requestTimeout = 30000;
server.listen(port, host, () => console.log(`Nexo listo en ${appUrl} | Correo: ${mailer.mode}`));
let stopping = false;
function shutdown() {
  if (stopping) return; stopping = true;
  server.close(() => { db.close(); process.exit(0); });
  setTimeout(() => process.exit(1), 5000).unref();
}
process.on('SIGINT', shutdown); process.on('SIGTERM', shutdown);
