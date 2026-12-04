# Estado final de verificación

Fecha: 4 de diciembre de 2026.

La [ejecución completa de GitHub Actions](https://github.com/Juanbautistagilcoseglia2003-del/Entrega-Final/actions/runs/47296690037) terminó correctamente.

## Comprobaciones realizadas

- Instalación de todas las dependencias en Node.js 24.
- **28 pruebas aprobadas, ninguna fallida ni omitida**: validación, autenticación, estados de correo, escape HTML con Handlebars, persistencia y exportación SQL.
- **12 pruebas adicionales con HTTP real**, aprobadas.
- Compilación de producción de Next.js correcta.
- Recorrido Chromium por Inicio, Planes, Desarrolladores, Contacto y Mi panel.
- Alta, lectura, edición y eliminación del mismo proyecto desde la interfaz.
- Persistencia después de recargar la página.
- Inicio y cierre de sesión; rutas administrativas protegidas.
- Envío por Nodemailer mediante SMTP y recepción en la bandeja local de Mailpit.
- Visualización del correo HTML producido por Handlebars.
- Exportación SQL desde el panel; importación en una base nueva comprobada por las pruebas.
- Navegación móvil a 390 px de ancho, sin desbordamiento horizontal.
- Sin errores de JavaScript observados durante el recorrido automatizado.
- Revisión visual de las capturas de Inicio, Panel y Planes móvil: sin solapamientos ni textos cortados.

## Evidencia

- [Video subtitulado](demo.mp4).
- [Informe generado por CI](PRUEBAS-CI.md).
- [Inicio](capturas/inicio.png), [Panel](capturas/panel.png), [Planes móvil](capturas/movil.png).

El video muestra una aplicación real en ejecución, con datos ficticios. Es un recorrido automatizado con subtítulos y sin narración. El correo se recibió en Mailpit; **no se comprobó recepción en una casilla externa**. Para usar un destinatario real, configurar SMTP propio según el README y repetir el envío. No se incluyeron credenciales personales en el repositorio.
