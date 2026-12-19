---
title: Conectar WhatsApp y elegir las plantillas
description: Conecta el número de WhatsApp Business de tu clínica desde Integraciones y elige qué plantilla aprobada por Meta usa cada mensaje automático desde Mensajes.
collection: communications
order: 1
---

QuiroFlow envía y recibe los WhatsApp desde el número de tu propia clínica. Lo conectas una vez en **Ajustes › Conexiones › Integraciones** y, a partir de ahí, las confirmaciones, los recordatorios, las automatizaciones y las respuestas de la **Bandeja de entrada** salen desde ese número. Qué plantilla aprobada por Meta usa cada mensaje automático se elige en **Ajustes › Comunicación › Mensajes**.

Necesitas los permisos **Entrar en Ajustes** y **Comunicación y Growth**.

## Conectar tu número

La conexión (WhatsApp, y también Instagram y Messenger) está en **Integraciones**, que agrupa todo lo que se conecta con un servicio de fuera. Para el resto de esa página, consulta [Integraciones](/es/articles/settings/integrations).

1. Ve a **Ajustes › Conexiones › Integraciones** y pulsa **Conectar** en la fila de **WhatsApp**.
2. Elige **¿Qué número vas a conectar?**:
   - **Uso este número en la app WhatsApp Business**: sigues usando la app en el móvil; QuiroFlow envía recordatorios y responde con el mismo número, y lo que escribas desde el móvil aparece en la Bandeja.
   - **Un número solo para QuiroFlow**: un número nuevo, o uno que dejarás de usar en la app. Dejará de funcionar en la app de WhatsApp.
3. Pulsa **Conectar con Meta**. Se abre una ventana de Meta: inicia sesión, elige tu empresa y el número de WhatsApp Business que quieres usar.
4. Al volver verás «WhatsApp conectado.» y la fila muestra tu número con **Conectado**.

No hay nada que copiar: ni app de Meta, ni tokens. Si algún día Meta retira el acceso, abre el menú **⋯** de la fila y pulsa **Volver a conectar**: se elige el mismo número y no se pierde nada (conversaciones, plantillas y ajustes se quedan).

> **Ten en cuenta:** si compartes el número con la app WhatsApp Business del móvil, ábrela al menos cada dos semanas: si no, Meta desconecta el número.

> **Ten en cuenta:** si tu clínica ya tiene su propia app de Meta, en el menú **⋯** de la fila tienes **Configurar a mano**: rellena **ID del número de teléfono**, **ID de la cuenta de WhatsApp Business**, **Token de acceso** y **Secreto de la app de Meta**. Por ese camino el secreto es necesario: sin él se ignoran las respuestas de los pacientes y el estado de entrega. La fila pasa a **A medias** si falta algún dato.

Desde **Mensajes** (en la cabecera, junto a «WhatsApp conectado · +34…») y desde el menú **⋯** de la fila, **Mensajes y plantillas** te lleva de una página a la otra.

## Elegir qué plantilla usa cada mensaje

WhatsApp solo deja a una empresa empezar una conversación con una plantilla que Meta haya aprobado. Por eso cada mensaje automático tiene la suya. En **Ajustes › Comunicación › Mensajes**, la lista **Lo que QuiroFlow envía solo** dice en cada fila cómo está su plantilla:

- **Lista**: aprobada por Meta y elegida. Sale.
- **Sin crear: no sale**: todavía no existe en tu cuenta de Meta.
- **En Meta, sin elegir: no sale**: hay una con el nombre de QuiroFlow, pero el mensaje no la usa.
- **En revisión en Meta**: Meta la está revisando; suele tardar minutos.
- **Rechazada por Meta**: puedes corregirla y reenviarla.
- **No va por WhatsApp**: ese mensaje no tiene WhatsApp marcado.

### Crear las plantillas de QuiroFlow

QuiroFlow propone un texto para cada mensaje. Si faltan, arriba aparece el botón **Enviar las N a Meta** (o **Enviar 1 a Meta**): las envía todas a revisión de una vez. Se usan en cuanto Meta las aprueba, normalmente en minutos. Para revisar el texto antes, abre la fila y pulsa **Revisar borrador**.

### Usar otra plantilla

::help-video{clip="comms--whatsapp-templates" caption="Elegir qué plantilla de Meta usa el mensaje de revisión"}
::

1. Pulsa la fila del mensaje (por ejemplo, **Revisión**). En el panel, **Plantilla de WhatsApp** dice cómo está y cuál usa.
2. Pulsa **Usar otra** y elige en **Plantilla** cualquiera de las que ya tienes aprobadas. Debajo ves **Lo que recibe Lucía por WhatsApp**.
3. Se guarda solo. **Editar** (o **Revisar y reenviar**, si Meta la rechazó) abre la plantilla para corregirla; Meta la vuelve a revisar.

En **Confirmación de cita** y **Recordatorio de cita**, el panel también te deja decidir **qué va en cada hueco** de la plantilla (nombre, fecha, profesional…), y elegir otra plantilla **para los pacientes de otro idioma**.

> **Ten en cuenta:** si tienes la misma plantilla aprobada en varios idiomas, cada paciente la recibe en el suyo (el idioma preferido de su ficha).

## Tus propias plantillas

Debajo de la lista, **Tus plantillas de WhatsApp** reúne las que usan las automatizaciones, las campañas y los mensajes que envías desde una conversación.

::help-video{clip="comms--own-templates" caption="Buscar una plantilla y filtrar las que no se usan"}
::

- El buscador (**Buscar por nombre o texto**) y las pestañas **Todas**, **Necesitan algo** y **Sin usar** ayudan a encontrar una.
- Cada fila dice su categoría (**Marketing**, **Servicio** o **Autenticación**), dónde se usa («usada en 2 automatizaciones») y su estado: **Aprobada**, **En revisión en Meta**, **Pausada por Meta** o **Rechazada por Meta**.
- **Nueva plantilla** crea una y la envía a Meta; el menú de cada fila permite **Editar** y **Eliminar**. Una plantilla que todavía se usa en un mensaje no se deja eliminar: elige antes otra ahí.

> **Ten en cuenta:** Meta revisa cada plantilla (de unos minutos a un día) y, tras eliminar una, puede no dejar usar el mismo nombre hasta 30 días.

## La regla de las 24 horas

Cuando un paciente te escribe, tienes 24 horas para contestarle con texto libre desde la Bandeja. Pasado ese plazo, WhatsApp solo deja enviar una plantilla aprobada. La Bandeja te avisa y te ofrece **Enviar plantilla**; lo explicamos en [La bandeja de entrada](/es/articles/communications/the-shared-inbox).

## Más conexiones con Meta

Instagram, Facebook Messenger, el gasto en Meta Ads y los formularios de anuncios se conectan también en **Integraciones**: consulta [Instagram, Messenger y el chat de tu web](/es/articles/communications/instagram-messenger-web-chat) y [Ajustes de leads](/es/articles/growth/lead-settings).
