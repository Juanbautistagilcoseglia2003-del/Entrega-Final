# Guion de video · Nexo

Ya hay un recorrido automatizado subtitulado en [demo.mp4](demo.mp4), con la aplicación real y recepción SMTP en Mailpit. Este guion adicional sirve si preferís grabar una presentación personal con narración, de **4 a 6 minutos**. Para demostrar recepción externa, configurar primero un proveedor SMTP propio.

## Preparación

- Ejecutar `npm run dev` y abrir http://localhost:3000.
- Tener disponible una casilla real de recepción y `MAIL_MODE=smtp`.
- Abrir el repositorio público en una pestaña.
- Preparar un proyecto de prueba llamado **Video demo**, con dominio `video-demo.example`.
- Usar datos ficticios y ocultar credenciales. No mostrar la contraseña de la cuenta SMTP.

## Recorrido

| Tiempo aproximado | Acción en pantalla | Explicación sugerida |
| --- | --- | --- |
| 0:00 a 0:25 | Mostrar Inicio y navegación | «Soy Juan Bautista Gil Coseglia. Nexo es una plataforma académica de hosting y conexión con desarrolladores. El frontend está hecho con Next.js y el servidor con Node.js». |
| 0:25 a 0:55 | Abrir Planes, desplegar una pregunta y elegir Profesional | «Las secciones son navegables y los botones llevan al formulario con el asunto elegido». |
| 0:55 a 1:20 | Abrir Desarrolladores, buscar React, limpiar búsqueda y consultar un perfil | «El directorio se carga desde SQL y permite buscar por nombre o tecnología. Los perfiles son ficticios». |
| 1:20 a 2:05 | Completar y enviar Contacto; mostrar recepción del correo | «Node valida el formulario, guarda la consulta y envía el correo con Nodemailer. Handlebars genera las plantillas HTML y texto. La dirección destinataria está definida en el servidor». |
| 2:05 a 2:30 | Abrir Mi panel e iniciar sesión | «El panel requiere sesión. Las contraseñas se almacenan como hashes y la API protege las rutas administrativas». |
| 2:30 a 3:10 | Crear Video demo y abrir su detalle | «Esta es la escritura en la base. La nueva fila y su detalle muestran la lectura del registro creado». |
| 3:10 a 3:40 | Editar el proyecto, cambiar estado a Activo, filtrar y recargar | «La modificación queda guardada en SQLite. Al recargar se conserva». |
| 3:40 a 4:00 | Eliminar Video demo y confirmar | «La cuarta operación es la baja. La confirmación evita eliminar por accidente». |
| 4:00 a 4:30 | Abrir Consultas y Ver plantilla del correo | «El panel permite consultar mensajes y su estado. Esta vista es renderizada en Node con Handlebars». |
| 4:30 a 5:00 | Exportar SQL, mostrar el archivo en GitHub y el README | «El repositorio incluye package.json y la base exportada, sin node_modules ni credenciales. El README explica instalación y ejecución». |
| 5:00 a 5:20 | Mostrar vista móvil y cerrar sesión | «La interfaz se adapta a pantallas pequeñas y permite cerrar la sesión». |

## Qué comprobar antes de publicar

- Se ve el alta, la lectura, la modificación y la eliminación del mismo registro.
- Se ve la recepción real del correo. Un aviso de vista previa no reemplaza esa evidencia.
- Se recorren al menos cuatro secciones.
- Se identifica el archivo SQL y el `package.json` en el repositorio.
- El video tiene audio comprensible o subtítulos, y su enlace es accesible al docente.

Se puede subir como video no listado si la plataforma y el docente lo permiten. Copiar el enlace real en la entrega.
