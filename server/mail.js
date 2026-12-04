import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

let templates;
export async function renderContact(contact) {
  if (!templates) {
    const { default: Handlebars } = await import('handlebars');
    templates = {
      html: Handlebars.compile(readFileSync(new URL('./views/contact.hbs', import.meta.url), 'utf8')),
      text: Handlebars.compile(readFileSync(new URL('./views/contact-text.hbs', import.meta.url), 'utf8'), { noEscape: true })
    };
  }
  return { html: templates.html(contact), text: templates.text(contact) };
}
export function createMailer(env = process.env) {
  const mode = env.MAIL_MODE || 'preview';
  if (!['preview', 'smtp'].includes(mode)) throw new Error('MAIL_MODE debe ser preview o smtp.');
  if (mode === 'smtp' && (!env.SMTP_HOST || !env.CONTACT_TO || !env.MAIL_FROM || env.CONTACT_TO.endsWith('@example.com')))
    throw new Error('Completá SMTP_HOST, CONTACT_TO real y MAIL_FROM para enviar correos.');
  if (env.NODE_ENV === 'production' && mode !== 'smtp') throw new Error('Producción requiere MAIL_MODE=smtp.');
  let transport;
  async function getTransport() {
  if (transport) return transport;
  const { default: nodemailer } = await import('nodemailer');
  transport = nodemailer.createTransport(mode === 'smtp' ? {
    host: env.SMTP_HOST, port: Number(env.SMTP_PORT || 587), secure: env.SMTP_SECURE === 'true',
    ...(env.SMTP_USER ? { auth: { user: env.SMTP_USER, pass: env.SMTP_PASS } } : {}),
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000
  } : { streamTransport: true, newline: 'unix', buffer: true });
  return transport;
  }
  return {
    mode,
    verify: async () => (await getTransport()).verify(),
    async send(contact) {
      const content = await renderContact(contact);
      const info = await (await getTransport()).sendMail({
        from: env.MAIL_FROM || 'Nexo <no-reply@nexo.local>',
        to: env.CONTACT_TO || 'contacto@nexo.local', replyTo: contact.email,
        subject: `Nexo | ${contact.subject}`, ...content,
        disableFileAccess: true, disableUrlAccess: true
      });
      if (mode === 'smtp' && !info.accepted?.length) throw new Error('El servidor SMTP no aceptó al destinatario.');
      if (mode === 'preview') {
        const folder = resolve('./data/outbox'); mkdirSync(folder, { recursive: true });
        writeFileSync(resolve(folder, `consulta-${contact.id}.eml`), info.message, { mode: 0o600 });
      }
      return { status: mode === 'smtp' ? 'sent' : 'preview', messageId: info.messageId };
    }
  };
}
