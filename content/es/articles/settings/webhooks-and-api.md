---
title: API y webhooks
description: Conecta QuiroFlow con otros programas -- tokens de API con permisos limitados, y webhooks que avisan a otro sistema cuando algo cambia.
collection: settings
order: 9
---

Si usas otras herramientas (un widget de reservas en tu web, un formulario de anuncios, n8n o Zapier, tus propios scripts), puedes conectarlas con QuiroFlow de dos formas:

- **API y tokens**: otro programa **pregunta** a QuiroFlow (lee pacientes, reserva citas…) con un token que solo puede hacer lo que tú le permites.
- **Webhooks**: QuiroFlow **avisa** a otro programa en cuanto pasa algo (un paciente nuevo, una cita creada, un recibo pagado).

Las dos páginas están en **Ajustes › Desarrolladores** (pestañas **API y tokens** y **Webhooks**) y necesitan el permiso **API para desarrolladores**. La documentación técnica completa (en inglés) se abre con el botón **Documentación** de **API y tokens**.

> **Ten en cuenta:** durante la prueba gratuita la API no está disponible: el botón **Nuevo token** aparece desactivado hasta que te suscribes.

## Crear un token de API

::help-video{clip="settings--api-token" caption="Crear un token de API con permisos limitados"}
::

1. Ve a **Ajustes › Desarrolladores › API y tokens** y pulsa **Nuevo token**. Se abre un panel a la derecha.
2. Ponle un **Nombre** que diga para qué es (por ejemplo, «Widget de reservas»).
3. Elige cuándo **Caduca**: **Nunca**, **En 30 días**, **En 90 días** o **En un año**.
4. En **Qué puede hacer**, marca solo lo que necesite la integración (un token que no puede leer recibos no puede filtrarlos):
   - **Leer pacientes y sus datos de contacto**
   - **Crear y actualizar pacientes**
   - **Leer citas y disponibilidad**
   - **Reservar, reprogramar y cancelar citas**
   - **Leer clínicas, profesionales, tipos de cita y servicios**
   - **Leer recibos y pagos**
   - **Crear leads desde un formulario o plataforma de anuncios externa**
   - **Enviar mensajes de WhatsApp en nombre de la clínica**
   - **Reenviar webhooks entrantes de WhatsApp a esta clínica**
5. Si quieres, rellena **Quién lo ha hecho (opcional)**: el **Nombre de la integración** y el **Contacto del desarrollador**.
6. Pulsa **Crear token**. Hace falta marcar al menos una cosa: un token sin permisos no puede llamar a nada.
7. Aparece **Copia el token ahora; no se vuelve a mostrar.** Pulsa el icono de **Copiar**, pégalo en la otra herramienta y pulsa **Hecho**.

> **Ten en cuenta:** trata el token como una contraseña: quien lo tenga puede leer y escribir los datos que le hayas permitido, sin iniciar sesión. Crea uno por integración, para poder revocar cada uno por separado.

En la lista **Tokens** ves, de cada uno, su **Nombre** (con el inicio del token y quién lo hizo), qué **Puede** hacer, su **Último uso** y cuándo **Caduca** (o **Caducado**).

## Rotar o revocar un token

El menú **⋯** de cada fila (**Rotar o revocar**) tiene dos acciones:

- **Rotar**: crea un token nuevo con el mismo nombre y permisos, y te lo muestra una sola vez. Pulsa **Crear el token nuevo**. Antes eliges qué pasa con **El token antiguo**: **Desactivar el antiguo ya**, o **Mantener el antiguo** 1 hora, 24 horas o 7 días, para que te dé tiempo a poner el nuevo en la integración sin cortar nada.
- **Revocar**: pulsa **Revocar token** y confirma. Todo lo que lo use deja de funcionar al momento, y no se puede reactivar: habría que crear uno nuevo.

## Ver la actividad de la API

**Solicitudes recientes** muestra las llamadas hechas con los tokens de tu clínica, de la más reciente a la más antigua: cuándo, la solicitud, el resultado (un código; los de error van marcados) y el token. Pulsa una fila para ver el detalle: el mensaje de error, el tiempo que tardó y el **Id de la solicitud** (dalo si preguntas por una).

- Filtra por **Token** o marca **Solo errores**.
- El icono de **Actualizar** trae lo último; **Ver solicitudes anteriores** va más atrás; **Exportar CSV** descarga la lista.

Es lo primero que hay que mirar cuando una integración «no funciona».

## Añadir un webhook

::help-video{clip="settings--webhook" caption="Añadir un webhook que avisa cuando se crea una cita"}
::

1. Ve a **Ajustes › Desarrolladores › Webhooks** y pulsa **Añadir endpoint**. Se abre un panel a la derecha.
2. En **Dirección**, pega la dirección completa que te dio la otra herramienta (tiene que empezar por https://).
3. En **Enviar cuando**, marca los eventos que le interesan:
   - **Pacientes**: **creado**, **cambiado**, **eliminado**
   - **Citas**: **creada**, **cambiada**, **eliminada**, **llegó** (check-in)
   - **Recibos**: **pagado**
4. Pulsa **Añadir endpoint**.

Desde ese momento, QuiroFlow envía un aviso (un POST) a esa dirección cada vez que pasa uno de esos eventos. El endpoint aparece en la lista. Ábrelo (pulsa la fila) para ver su **Secreto de firma**.

## Gestionar un webhook

Cada endpoint es una fila con su dirección, los eventos que envía y cuándo fue su **Último envío**.

- El interruptor de la fila pausa o reanuda los avisos sin borrar nada.
- Pulsa la fila (o **⋯ › Abrir**) para abrir su panel: ahí cambias la **Dirección** y los eventos de **Enviar cuando**.
- **Secreto de firma**: **Mostrar**, **Ocultar** o **Copiar**. Quien programe la integración lo necesita para comprobar que los avisos vienen de verdad de QuiroFlow: cada POST lleva `X-QuiroFlow-Event` y `X-QuiroFlow-Signature`, un HMAC-SHA256 del cuerpo con ese secreto, en hexadecimal.
- **Lo enviado**: el registro de lo que se ha enviado y qué respondió la otra herramienta.
- **Eliminar endpoint** (en el panel o en el menú **⋯** de la fila) lo quita; su registro se elimina con él.
