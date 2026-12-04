# Configurar y comprobar el correo

SMTP es la conexión que usa el servidor para entregar mensajes al proveedor de correo. `CONTACT_TO` es la casilla fija que recibe las consultas. El email del formulario permite responder al visitante.

## Ejemplo con Gmail

1. En la cuenta que enviará los correos, activar la [verificación en dos pasos](https://support.google.com/accounts/answer/185839?hl=es).
2. Crear una [contraseña de aplicación](https://myaccount.google.com/apppasswords) para Nexo. Consultar los requisitos en la [ayuda oficial de Google](https://support.google.com/accounts/answer/185833?hl=es). Algunas cuentas administradas o con protección avanzada no ofrecen esta opción.
3. Abrir `.env` y reemplazar los ejemplos por los datos propios:

```dotenv
MAIL_MODE=smtp
CONTACT_TO=tu-casilla-de-recepcion@gmail.com
MAIL_FROM="Nexo <tu-cuenta-que-envia@gmail.com>"
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=tu-cuenta-que-envia@gmail.com
SMTP_PASS=contraseña_de_aplicacion_sin_espacios
```

`SMTP_USER` y la dirección de `MAIL_FROM` deben corresponder a la cuenta que envía. Usar la contraseña de aplicación, no la contraseña habitual de Google. En el puerto 587, Nodemailer negocia STARTTLS; `SMTP_SECURE=false` indica que la conexión no comienza con TLS implícito.

El servidor y puerto figuran en la [documentación de Gmail](https://support.google.com/mail/answer/7104828?hl=es). Para otro proveedor, usar sus valores de host, puerto, remitente autorizado y credenciales.

## Prueba completa

1. Ejecutar `npm run mail:verify`. Debe indicar conexión y autenticación verificadas.
2. Detener la aplicación con `Ctrl+C` y ejecutar `npm run dev` para cargar la configuración.
3. Abrir `/contacto`, completar los campos y un mensaje de al menos 15 caracteres. Enviar.
4. Confirmar el aviso de envío y abrir el mensaje recibido en `CONTACT_TO`. Revisar también spam.
5. En `/panel`, abrir **Consultas**, comprobar **Enviado** y abrir **Ver plantilla del correo** para mostrar Handlebars.
6. Mostrar el formulario y la recepción en el video final, sin exponer la contraseña.

**Enviado** significa que SMTP aceptó el mensaje. Para comprobar la recepción hay que abrir la casilla destinataria; `mail:verify` por sí solo no la demuestra.

## Problemas frecuentes

| Situación | Revisión |
| --- | --- |
| Sigue apareciendo «Modo demostración» | Guardar `MAIL_MODE=smtp` y reiniciar |
| Credenciales rechazadas | Usuario completo y contraseña de aplicación vigente |
| No conecta | Host, puerto, conexión a internet y posible bloqueo de SMTP en la red |
| Consulta guardada pero correo fallido | Revisar configuración; la consulta permanece en el panel |
| SMTP aceptó pero no aparece | Revisar `CONTACT_TO`, spam y restricciones del proveedor |

`.env` queda fuera de Git. No compartir la contraseña en capturas, videos ni archivos de entrega.
