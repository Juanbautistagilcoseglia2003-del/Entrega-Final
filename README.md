**Estimada profesora:**

**Quisiera aclarar que, para completar este trabajo dentro del plazo de entrega, necesité recurrir a la asistencia de herramientas de inteligencia artificial, específicamente ChatGPT Codex y Gemini. Preferí presentarlo y ser transparente sobre la asistencia recibida, en lugar de dejarlo incompleto.**

**Soy consciente de la importancia de comprender y poder desarrollar por mi cuenta los contenidos de la cursada. Por eso, una vez que logre ponerme al día, quisiera realizar nuevamente el trabajo con mayor autonomía y volver a presentarlo, si usted lo permite.**

**Le agradezco su comprensión y el tiempo dedicado a evaluar esta entrega. Le deseo un buen día.**

**Juan Bautista Gil Coseglia**

---

# Nexo

Trabajo práctico integrador: plataforma de hosting y red de desarrolladores. Incluye un sitio público y un panel privado para administrar proyectos y consultar mensajes. Los perfiles, clientes y precios son datos de demostración.

## Instalación

Requiere Node.js 24 o superior y npm. SQLite está integrado en Node.js.

```bash
git clone https://github.com/Juanbautistagilcoseglia2003-del/Entrega-Final.git
cd Entrega-Final
npm ci
cp .env.example .env
npm run db:import
npm run db:init
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000). Ejecutar los comandos desde la raíz del proyecto. En PowerShell, reemplazar `cp .env.example .env` por `Copy-Item .env.example .env`.

`db:import` restaura el SQL entregado en una base nueva. Si ya existe una base, se detiene y conserva sus datos: para seguir usando esa base, omitir la importación y ejecutar `db:init`. Este último comando también crea una base con datos de ejemplo cuando se omite la importación.

## Secciones y acceso

| Ruta | Función |
| --- | --- |
| `/` | Presentación y accesos a las secciones |
| `/planes` | Planes, preguntas frecuentes y consulta por plan |
| `/desarrolladores` | Directorio desde SQL y búsqueda por nombre o tecnología |
| `/contacto` | Formulario de consulta con validación y envío por correo |
| `/panel` | Sesión, alta, lectura, edición, eliminación, consultas y exportación SQL |

En una instalación nueva con `.env.example`, ingresar al panel con `admin@nexo.local` y `NexoDemo2026!`. Son credenciales de evaluación local. Se pueden cambiar en `.env` **antes de crear la base**; `db:init` conserva los usuarios existentes y no cambia sus contraseñas.

## Correo

El ejemplo inicia con `MAIL_MODE=preview`: guarda un archivo `.eml` en `data/outbox/` y muestra que el correo no fue enviado. **Para demostrar el envío, configurar `MAIL_MODE=smtp` y comprobar la recepción en `CONTACT_TO`.**

Completar las variables en `.env` siguiendo la [guía de correo](docs/CORREO.md), que incluye un ejemplo para Gmail. No subir `.env` ni credenciales.

```bash
npm run mail:verify
```

Este comando comprueba conexión y autenticación SMTP; no envía mensajes. Después, reiniciar la aplicación, enviar el formulario y revisar la casilla destinataria y spam. El destinatario está definido en el servidor y no puede elegirse desde el formulario.

## Tecnologías y estructura

| Componente | Implementación |
| --- | --- |
| Frontend | Next.js App Router y React en `app/` y `components/` |
| Servidor | HTTP de Node.js en `server/index.js`; API en `server/app.js` |
| Base | SQLite y consultas parametrizadas en `server/database.js` |
| Plantillas | Handlebars genera HTML y texto desde `server/views/`; el panel permite abrir el HTML |
| Envío | Nodemailer mediante SMTP; resultado guardado en `contacts` |
| Sesión | Hash scrypt, cookie HttpOnly y rutas administrativas protegidas |

## Base de datos

La exportación está en [database/nexo-export.sql](database/nexo-export.sql). Incluye estructura, tres desarrolladores y cuatro proyectos. Excluye usuarios, sesiones y consultas privadas. `db:init` crea el administrador después de importar.

```bash
npm run db:export
```

Exporta el estado actual a ese mismo archivo. También se puede descargar SQL desde el panel. La base en uso se guarda en `data/nexo.sqlite`, según `DATABASE_PATH`.

## Pruebas y producción

```bash
npm test
npm run test:http
npm run build
npm start
```

`npm start` requiere SMTP configurado: producción rechaza el modo de vista previa. Si cambia el puerto o dominio, ajustar `APP_URL` a la dirección usada en el navegador.

El [workflow](https://github.com/Juanbautistagilcoseglia2003-del/Entrega-Final/actions/workflows/verificar.yml) instala dependencias, prueba, compila y recorre la aplicación en Chromium. `npm run test:e2e` necesita Chromium de Playwright, la aplicación activa, credenciales de administración en el entorno y Mailpit en los puertos 1025 y 8025, como en el workflow.

## Video y entrega

- [Video subtitulado](https://github.com/Juanbautistagilcoseglia2003-del/Entrega-Final/blob/main/docs/demo.mp4).
- [Requisitos y pendientes](docs/ENTREGA.md).
- [Guion de presentación](docs/GUION-VIDEO.md).

El video existente muestra un recorrido automatizado y recepción SMTP en Mailpit, una bandeja local de pruebas. La recepción en una casilla externa debe comprobarse después de configurar el proveedor y agregarse a la demostración final.
