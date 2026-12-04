# Nexo · Trabajo práctico integrador

Sitio de hosting y red de desarrolladores. Implementa un frontend Next.js, un servidor HTTP en Node.js, base de datos SQLite y un formulario de contacto con Nodemailer y plantillas Handlebars.

**Autor:** Juan Bautista Gil Coseglia. Proyecto académico. Los perfiles, sitios y precios de ejemplo son ficticios.

[Repositorio público](https://github.com/Juanbautistagilcoseglia2003-del/Entrega-Final) · [Video demostrativo (MP4)](docs/demo.mp4) · [Pruebas y capturas](docs/PRUEBAS-CI.md)

La verificación completa en GitHub Actions terminó correctamente: 28 pruebas automáticas, 12 pruebas adicionales con HTTP real y un recorrido Chromium en escritorio y móvil. El video subtitulado está en `docs/demo.mp4`; las capturas y el informe, en `docs/PRUEBAS-CI.md`. La grabación demuestra envío y recepción SMTP en Mailpit, una bandeja local de pruebas. Para recibir mensajes en Gmail u otra casilla externa hay que configurar un proveedor SMTP propio en `.env`.

## Instalación rápida

Requisito: **Node.js 24 o superior**, con npm. No requiere un servidor de bases de datos externo.

```bash
git clone https://github.com/Juanbautistagilcoseglia2003-del/Entrega-Final.git
cd Entrega-Final
npm install
cp .env.example .env
npm run db:init
npm run dev
```

Abrir **http://localhost:3000**. Usar ese mismo origen en toda la navegación; `APP_URL` debe coincidir con el origen que se abre en el navegador.

Si recibiste el ZIP, descomprimilo y ejecutá los comandos desde la carpeta `nexo-web`, omitiendo `git clone` y `cd Entrega-Final`. En macOS también podés abrir `INICIAR.command`: instala dependencias, prepara la configuración inicial si falta e inicia el sitio. La primera vez requiere Internet.

Credenciales iniciales de la configuración de ejemplo:

- Email: `admin@nexo.local`
- Contraseña: `NexoDemo2026!`

Estas credenciales son solo para evaluación local. Cambiar `ADMIN_EMAIL` y `ADMIN_PASSWORD` **antes de la primera inicialización** si el proyecto va a publicarse. Modificar `.env` después de crear la base no cambia una cuenta existente. No subir `.env`, archivos de base de datos, consultas privadas ni credenciales a GitHub.

## Qué incluye

| Sección | URL | Función |
| --- | --- | --- |
| Inicio | `/` | Presentación, servicios y navegación |
| Planes | `/planes` | Tres planes y preguntas frecuentes |
| Desarrolladores | `/desarrolladores` | Directorio desde SQL y búsqueda por nombre o tecnología |
| Contacto | `/contacto` | Formulario validado, persistencia y envío de correo |
| Mi panel | `/panel` | Login, listado, alta, detalle, edición, baja y filtros de proyectos |

Desde el panel también se consultan los mensajes recibidos, su estado de envío y la plantilla HTML que produce el servidor. El botón **Exportar SQL** descarga los proyectos y desarrolladores actuales.

Los botones de planes y perfiles abren el contacto con el asunto precargado. El sitio no cobra, vende planes reales ni crea servidores: es una demostración de gestión.

## Correo real: paso obligatorio antes de entregar

La configuración inicial usa `MAIL_MODE=preview` para poder explorar el proyecto sin credenciales de terceros. En ese modo, Nodemailer genera archivos `.eml` en `data/outbox/`; el formulario indica expresamente que **no se envió un correo real**. Este modo por sí solo no cumple el requisito de envío real de la consigna.

Configurar en `.env` una cuenta de tu proveedor SMTP y un destinatario real:

```dotenv
MAIL_MODE=smtp
SMTP_HOST=smtp.tu-proveedor.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=tu-cuenta@tu-dominio.com
SMTP_PASS=tu-credencial-SMTP
MAIL_FROM=Nexo <tu-cuenta@tu-dominio.com>
CONTACT_TO=casilla-destinataria@tu-dominio.com
```

Para el puerto 465 normalmente corresponde `SMTP_SECURE=true`. Consultar la documentación del proveedor. Si usás Gmail, utilizá su método de autenticación admitido para aplicaciones; no pegues tu contraseña habitual en el repositorio.

```bash
npm run mail:verify
```

Este comando comprueba conexión y autenticación; **no manda un mensaje**. Después, enviar el formulario y verificar la recepción en la casilla `CONTACT_TO`, incluida la carpeta de spam. El transporte SMTP debe aceptar al destinatario para que la aplicación registre `sent`. La aceptación SMTP no garantiza por sí sola llegada a la bandeja de entrada. El usuario que completa el formulario queda como `replyTo`; no controla el remitente ni el destinatario.

## Base de datos y archivo SQL

- Motor: **SQLite**, mediante `node:sqlite` incluido en Node.js 24+.
- Archivo de trabajo: `data/nexo.sqlite`, excluido de Git.
- Esquema: `database/schema.sql`.
- Datos iniciales ficticios: `database/seed.sql`.
- **Exportación entregable:** `database/nexo-export.sql`.
- El seed se ejecuta una sola vez; reiniciar no restaura proyectos eliminados.

Para regenerar la exportación:

```bash
npm run db:export
```

Para importar la exportación con la herramienta opcional de SQLite, elegir un archivo **nuevo**:

```bash
sqlite3 data/correccion.sqlite < database/nexo-export.sql
```

Luego indicar `DATABASE_PATH=./data/correccion.sqlite` en `.env` y ejecutar `npm run db:init`. El administrador se crea desde `.env`. La exportación contiene esquema y datos de ejemplo, sin usuarios, hashes, sesiones ni mensajes privados. No es un dump de MySQL o PostgreSQL: debe importarse en SQLite.

## Comandos

| Comando | Resultado |
| --- | --- |
| `npm run dev` | Inicia Node.js y Next.js en desarrollo |
| `npm run build` | Compila Next.js para producción |
| `npm start` | Sirve la compilación con el servidor Node.js propio |
| `npm test` | Prueba validación, base real y controladores con transporte HTTP en memoria |
| `npm run test:http` | Repite las pruebas de API con sockets HTTP reales en puertos efímeros |
| `npm run test:e2e` | Recorre la aplicación y graba el video; requiere Chromium instalado con Playwright y Mailpit local |
| `npm run db:init` | Crea tablas, datos iniciales y administrador si faltan |
| `npm run db:export` | Genera el SQL para entregar |
| `npm run mail:verify` | Verifica la configuración SMTP |

Para `npm start` configurar antes SMTP: el arranque de producción rechaza el modo preview. En un servidor con HTTPS, habilitar `COOKIE_SECURE=true` y configurar `APP_URL` con su URL real. No corresponde usar `next start`: es necesario iniciar `server/index.js` para disponer también de la API.

## Arquitectura

```text
app/          Páginas, layout, estilos, estados de error y página 404
components/   Interfaz Next.js y formularios React
lib/api.js    Cliente HTTP del frontend
server/       Servidor HTTP, API, validación, autenticación, base y correo
server/views/ Plantillas Handlebars HTML y texto del correo
database/     Esquema, seed y exportación SQL
scripts/      Inicialización, exportación y verificación SMTP
tests/        Pruebas automáticas
docs/         Matriz de requisitos, guion y estado de verificación
```

Todas las páginas y la interfaz administrativa usan **Next.js**. **Handlebars** actúa como motor de plantillas en el backend para generar el correo HTML y texto; la vista del correo es accesible desde el panel. No se usa Handlebars para reemplazar las páginas Next.js. Esta distribución permite cumplir ambas tecnologías sin duplicar el frontend.

Node.js recibe las llamadas `/api/*` y Next.js procesa el resto. El servidor usa el módulo HTTP nativo de Node.js; Express no es un requisito de la consigna y no es una dependencia. Se usan cookies HttpOnly con expiración, sesiones revocables persistidas en SQL, contraseñas con scrypt, consultas preparadas, validación del servidor, comprobación de origen, límites por IP y un campo antispam. Las sesiones vencen después de ocho horas.

## Entrega

Consultar `docs/ENTREGA.md` y `docs/GUION-VIDEO.md`. El código ya está publicado en el repositorio público, con SQL, pruebas, capturas y video. Antes de enviarlo a la institución: revisar el video y confirmar si se exige recepción en una casilla externa; si es así, configurar SMTP propio y añadir esa recepción a la demostración. El ZIP no contiene `node_modules`, `.next`, `.env` ni bases privadas.

La consigna adjunta indica fecha **20/02/2026**. Se conserva el dato tal como aparece: confirmar con la institución cuál es la fecha aplicable a esta entrega.

## Documentación utilizada

- [Next.js: servidor personalizado](https://nextjs.org/docs/app/guides/custom-server)
- [Node.js: SQLite](https://nodejs.org/api/sqlite.html)
- [Handlebars: guía](https://handlebarsjs.com/guide/)
- [Nodemailer: SMTP](https://nodemailer.com/smtp)
- [React: documentación](https://react.dev/)
- [GitHub: crear un repositorio](https://docs.github.com/es/repositories/creating-and-managing-repositories/creating-a-new-repository)
