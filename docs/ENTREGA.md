# Matriz de requisitos y pasos de entrega

## Correspondencia con la consigna

| Requisito | Implementación | Evidencia a mostrar |
| --- | --- | --- |
| Al menos cuatro secciones | Inicio, Planes, Desarrolladores, Contacto y Mi panel | Recorrido por la navegación |
| Frontend Next.js | App Router en `app/`, componentes React | Páginas y `package.json` |
| Servidor Node.js | `server/index.js` y `server/app.js` | Arranque y endpoints `/api/*` |
| Handlebars | `server/views/contact.hbs` y `contact-text.hbs` | Correo recibido y vista HTML desde Consultas |
| Formulario que envía email | `POST /api/contact`, Nodemailer SMTP y destinatario fijo | Envío desde el formulario y recepción en `CONTACT_TO` |
| Lectura de registros | Tabla de proyectos y detalle | Abrir panel y un proyecto |
| Escritura de registros | Modal Nuevo proyecto | Crear y ver aparecer la fila |
| Modificación | Modal Editar proyecto | Cambiar nombre o estado y guardar |
| Eliminación | Confirmación de eliminación | Eliminar la fila de prueba |
| Navegación funcional | Enlaces Next.js, CTAs con asunto precargado y página 404 | Recorrido por las secciones |
| Base exportada | `database/nexo-export.sql`, SQLite | Archivo en el repositorio e importación en una base nueva |
| `package.json` incluido | Versiones fijadas y scripts de ejecución | Raíz del repositorio |
| Sin `node_modules` | `.gitignore` y ZIP filtrado | Archivos del repositorio |
| Repositorio público | `Juanbautistagilcoseglia2003-del/Entrega-Final` | Enlace público al código |
| Video demostrativo | El flujo de GitHub intenta generar `docs/demo.mp4`; guion de presentación personal incluido | Comprobar que el video existe y se reproduce |

## Preparación final

1. Instalar con `npm install`, copiar `.env.example` a `.env` y ejecutar `npm run db:init`.
2. Configurar SMTP y destinatario real. Ejecutar `npm run mail:verify`.
3. Ejecutar `npm test`, `npm run test:http` y `npm run build`.
4. Con `npm run dev`, recorrer todas las páginas y probar el panel a 390 px y en escritorio.
5. Enviar el formulario; confirmar que el mensaje aparece como **Enviado** y que llegó al destinatario.
6. Grabar el recorrido indicado en el guion. No mostrar `.env` ni credenciales del proveedor de correo.
7. Ejecutar `npm run db:export` con los datos que se quieran entregar. Revisar que los proyectos no contengan datos personales reales.
8. Crear un repositorio **público** llamado, por ejemplo, `nexo-integrador` y subir los archivos del proyecto.

Si usás Git desde esta carpeta, comprobar primero la lista de archivos a publicar:

```bash
git init
git add .
git status
git commit -m "Implementa Nexo: trabajo practico integrador"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/nexo-integrador.git
git push -u origin main
```

`TU-USUARIO` es un ejemplo: reemplazar por el destino real. No ejecutar `remote add` si ya existe un origen. El directorio tiene que ser `nexo-web`, no su carpeta padre, para evitar publicar archivos de trabajo.

## Texto sugerido para la plataforma de entrega

> Proyecto: Nexo, plataforma de hosting y red de desarrolladores.
>
> Autor: Juan Bautista Gil Coseglia.
>
> Repositorio público: https://github.com/Juanbautistagilcoseglia2003-del/Entrega-Final
>
> Video demostrativo: completar con el enlace real.
>
> Tecnologías: Next.js, React, Node.js, SQLite, Handlebars y Nodemailer.
>
> Instrucciones de instalación en README.md; exportación SQL en database/nexo-export.sql.

No enviar este texto con el enlace al video sin completar. Comprobar el resultado de GitHub Actions, reproducir el video generado si existe y decidir si el docente acepta una bandeja SMTP de pruebas o exige una casilla externa. Si exige correo externo, configurarlo y agregar esa recepción al video.
