# Estado de verificación

Fecha: 4 de diciembre de 2026.

## Comprobaciones ejecutadas

- `npm run build`: compilación de Next.js correcta. Rutas `/`, `/planes`, `/desarrolladores`, `/contacto`, `/panel` y página 404 generadas.
- `npm test`: 28 pruebas; **27 aprobadas, 0 fallidas, 1 omitida** por falta de la dependencia Handlebars en el entorno de ejecución.
- Las pruebas ejecutan los controladores reales, con SQLite real y transporte HTTP sustituido por objetos en memoria. Cubren autenticación, CRUD, errores de validación, conflictos, expiración, origen, límite de solicitudes, estados de contacto y exportación.
- La prueba de correo SMTP usa un transporte inyectado. **No constituye una prueba de envío SMTP real**.
- El SQL exportado se importó en una base SQLite nueva dentro de una prueba; se conservaron los cuatro proyectos y sus relaciones.
- Se verificó que reiniciar la inicialización no repone proyectos eliminados.

## Verificaciones pendientes

El entorno de esta sesión bloquea la apertura de puertos locales y la resolución de los servidores de npm. Next.js y React se recuperaron de la caché existente para compilar. No fue posible descargar Handlebars y Nodemailer, iniciar el sitio para un recorrido completo o grabar su funcionamiento.

Antes de la entrega deben ejecutarse en una terminal con conexión normal:

```bash
npm install
npm test
npm run test:http
npm run build
npm run mail:verify
npm run dev
```

Además, comprobar manualmente navegación, formularios, foco de los diálogos, menú móvil, persistencia al recargar y envío/recepción SMTP. La interfaz usa CSS responsive, pero todavía no se verificó el recorrido interactivo en un navegador.

El repositorio de destino es `Juanbautistagilcoseglia2003-del/Entrega-Final`. Se incluyó un flujo de GitHub Actions que instala todas las dependencias y ejecuta los controles completos en un entorno con puertos disponibles. Si termina bien, agrega `docs/PRUEBAS-CI.md`, capturas y un video de la aplicación en ejecución. Este documento describe solo las comprobaciones locales; consultar la evidencia de CI para saber qué verificaciones adicionales se completaron. La recepción en una casilla externa necesita configuración propia y no queda comprobada por Mailpit.

El primer intento de publicación devolvió `403 Resource not accessible by integration`. El usuario habilitó después el repositorio en la conexión de Codex. La evidencia generada por GitHub Actions solo estará disponible si el flujo termina con éxito; verificar su estado en la pestaña Actions. El ZIP inicial no incluye un video ya grabado.
