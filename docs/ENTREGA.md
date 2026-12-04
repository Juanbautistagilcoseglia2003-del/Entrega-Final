# Requisitos y entrega

Correspondencia con «Trabajo práctico final - Recuperatorio», Diplomatura en programación web full stack con React JS.

| Requisito | Implementación | Evidencia |
| --- | --- | --- |
| Al menos cuatro secciones | Inicio, Planes, Desarrolladores, Contacto y Mi panel | Cinco rutas navegables |
| Frontend Next.js | App Router y componentes React | `app/`, `components/` y `package.json` |
| Backend Node.js | Servidor HTTP y API | `server/index.js` y `server/app.js` |
| Handlebars | Plantillas HTML y texto | Correo y vista de plantilla desde Consultas |
| Envío desde formulario | Nodemailer y `CONTACT_TO` fijo | SMTP probado en Mailpit; pendiente comprobar una casilla externa |
| Lectura | Tabla y detalle de proyectos | Panel |
| Escritura | Nuevo proyecto | Alta en SQLite |
| Modificación | Editar proyecto | Cambio conservado al recargar |
| Eliminación | Eliminar con confirmación | Baja del registro de prueba |
| Navegación | Enlaces Next.js, consulta por plan y perfil, página 404 | Recorrido de navegador |
| SQL exportado | `database/nexo-export.sql` | Importación en una base nueva con `npm run db:import` |
| Dependencias y exclusiones | `package.json`, lockfile y `.gitignore` | Sin `node_modules`, `.env` ni base privada versionados |
| Repositorio público | `Juanbautistagilcoseglia2003-del/Entrega-Final` | Enlace público |
| Video | `docs/demo.mp4` | Recorrido automatizado subtitulado; completar recepción externa |

## Antes de presentar

1. Seguir el [README](../README.md) desde una carpeta nueva. Importar SQL antes de `db:init`.
2. Configurar el correo con [CORREO.md](CORREO.md), enviar el formulario y abrir el mensaje recibido.
3. Ejecutar `npm test`, `npm run test:http` y `npm run build`.
4. Usar el [guion](GUION-VIDEO.md) para preparar una presentación y explicar las tecnologías y el ciclo CRUD.
5. Mostrar las cinco secciones, alta, lectura, edición, persistencia, baja y recepción del correo. Ocultar credenciales.
6. Verificar que el docente pueda abrir el repositorio y reproducir o descargar el video. Si se publica otra grabación, usar su enlace en la entrega.

## Enlaces

- Repositorio: https://github.com/Juanbautistagilcoseglia2003-del/Entrega-Final
- Video existente: https://github.com/Juanbautistagilcoseglia2003-del/Entrega-Final/blob/main/docs/demo.mp4
- Base: [database/nexo-export.sql](../database/nexo-export.sql)
- Instalación y acceso: [README.md](../README.md)

El video actual verifica SMTP hasta una bandeja local de pruebas. La configuración real y su recepción externa siguen pendientes antes de presentar esa evidencia.
