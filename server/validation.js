export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
const text = (value, label, min, max) => {
  if (typeof value !== 'string' || value.trim().length < min || value.trim().length > max)
    throw new HttpError(400, `${label}: ingresá entre ${min} y ${max} caracteres.`);
  return value.trim();
};
export function email(value) {
  const result = text(value, 'Email', 5, 254).toLowerCase();
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(result)) throw new HttpError(400, 'Ingresá un email válido.');
  return result;
}
export function positiveId(value) {
  if (!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value)) || Number(value) < 1)
    throw new HttpError(400, 'El identificador no es válido.');
  return Number(value);
}
export function projectInput(input) {
  const name = text(input.name, 'Nombre', 2, 100);
  const client = text(input.client, 'Cliente', 2, 100);
  const client_email = email(input.client_email);
  const domain = text(input.domain, 'Dominio', 4, 150).toLowerCase();
  if (!/^(?=.{4,150}$)[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/.test(domain))
    throw new HttpError(400, 'Escribí el dominio sin https:// ni barras.');
  if (!['esencial', 'profesional', 'escala'].includes(input.plan)) throw new HttpError(400, 'Elegí un plan válido.');
  if (!['activo', 'desarrollo', 'pausado'].includes(input.status)) throw new HttpError(400, 'Elegí un estado válido.');
  const developer_id = positiveId(input.developer_id);
  return { name, client, client_email, domain, plan: input.plan, status: input.status, developer_id };
}
export function contactInput(input) {
  return { name: text(input.name, 'Nombre', 2, 100), email: email(input.email),
    subject: text(input.subject, 'Asunto', 3, 150), message: text(input.message, 'Mensaje', 15, 3000) };
}
