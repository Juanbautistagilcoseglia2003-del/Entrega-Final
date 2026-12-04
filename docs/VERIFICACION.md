# Verificación del proyecto

Fecha: 4 de diciembre de 2026.

La [ejecución de GitHub Actions](https://github.com/Juanbautistagilcoseglia2003-del/Entrega-Final/actions/runs/47397735278) terminó correctamente sobre la revisión `eca049179bf2c41f18a2efa17acc141fadaebf6d`.

## Resultados

- Instalación reproducible con `npm ci` en Node.js 24.
- **31 pruebas aprobadas, ninguna fallida ni omitida**: validación, autenticación, estados de correo, escape HTML con Handlebars, persistencia, exportación e importación SQL.
- **12 pruebas con HTTP real aprobadas**, sin fallos ni omisiones.
- Compilación de producción de Next.js correcta.
- Recorrido Chromium por Inicio, Planes, Desarrolladores, Contacto y Mi panel.
- Alta, lectura, edición y eliminación del mismo proyecto desde la interfaz.
- Persistencia del cambio después de recargar.
- Inicio y cierre de sesión y protección de las rutas administrativas.
- Envío con Nodemailer por SMTP y recepción en Mailpit, bandeja local de pruebas.
- Vista HTML del correo renderizada con Handlebars.
- Exportación SQL desde el panel.
- Importación del SQL entregado en una base nueva y creación del administrador sin duplicar datos.
- Rechazo de importaciones sobre un destino existente y limpieza de una importación fallida.
- Navegación móvil a 390 px, sin desbordamiento horizontal en la página de Planes.
- Sin errores de JavaScript observados en el recorrido automatizado.

También se revisaron los enlaces internos estáticos, los enlaces locales de la documentación y las capturas de Inicio, Panel y Planes móvil, sin solapamientos ni textos cortados observados.

## Evidencia

- [Video subtitulado](demo.mp4), actualizado por el workflow.
- [Informe de CI](PRUEBAS-CI.md).
- [Inicio](capturas/inicio.png), [Panel](capturas/panel.png) y [Planes móvil](capturas/movil.png).

## Pendiente antes de la presentación

El video es un recorrido automatizado de la aplicación con datos ficticios, subtítulos y sin narración. Muestra recepción SMTP en Mailpit; **no se comprobó una casilla externa**.

Configurar el proveedor siguiendo [CORREO.md](CORREO.md), enviar el formulario, abrir el correo recibido en `CONTACT_TO` y agregar esa comprobación a la demostración final. `mail:verify` comprueba conexión y autenticación; no envía mensajes ni confirma recepción externa.

No se incluyeron credenciales personales en el repositorio. La fecha del examen figura como 20/02/2026 en el PDF de consignas; confirmar la fecha vigente con la cursada.
