import { createMailer } from '../server/mail.js';
const mailer = createMailer();
if (mailer.mode !== 'smtp') { console.error('MAIL_MODE=preview: no hay envío real. Configurá SMTP antes de entregar.'); process.exit(1); }
await mailer.verify(); console.log('Conexión y autenticación SMTP verificadas. Esto no envía un mensaje; probá también el formulario y comprobá la recepción.');
