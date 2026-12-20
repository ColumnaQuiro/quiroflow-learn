---
title: Confirmaciones y recordatorios de cita
description: Los mensajes que QuiroFlow envía solo en torno a cada cita, por qué canal salen, con cuánta antelación y cómo ves de un vistazo si están listos.
collection: communications
order: 3
---

Cada vez que se reserva una cita, QuiroFlow puede mandar al paciente una **confirmación**, y antes de la visita, un **recordatorio**. Los dos se configuran en **Ajustes › Comunicación › Mensajes** y salen solos: no hay que acordarse de enviar nada. Así el paciente tiene la cita por escrito y menos pacientes se olvidan de venir.

Necesitas los permisos **Entrar en Ajustes** y **Comunicación y Growth**.

## La lista «Lo que QuiroFlow envía solo»

**Mensajes** abre con una fila por cada mensaje automático, agrupados en **A los pacientes · citas**, **A los pacientes · cobros y depósitos** y **Al equipo**. Cada fila te dice, de izquierda a derecha:

- el nombre del mensaje y **cuándo** sale (por ejemplo, «El día antes, a las 10:00»);
- por qué canal va: **WhatsApp**, **Correo**, **App**, o **Apagado**;
- si su plantilla de WhatsApp está lista (**Lista**, **Sin crear: no sale**, **En revisión en Meta**…);
- un interruptor, en **Confirmación de cita** y **Recordatorio de cita**, para encenderlo o apagarlo.

Arriba ves cuántos tienen ya su plantilla de WhatsApp lista («3 de 9 con su plantilla de WhatsApp lista»). Pulsa una fila para abrir su panel lateral. Todo se guarda solo, con un discreto «Guardado» abajo a la derecha.

Las plantillas de WhatsApp tienen su propio artículo: [Conectar WhatsApp y elegir las plantillas](/es/articles/communications/connecting-whatsapp). Los avisos al equipo, más abajo en esta página.

## Cambiar la antelación y los canales del recordatorio

::help-video{clip="comms--reminder-settings" caption="Recordatorio dos días antes, por WhatsApp y por correo"}
::

1. Ve a **Ajustes › Comunicación › Mensajes** y pulsa la fila **Recordatorio de cita**. Se abre su panel.
2. En **Cuándo**, elige con cuántos días de antelación sale: de **El día antes** a **7 días antes**. Sale siempre a las 10:00, hora de la clínica, y los recordatorios de un día salen todos juntos.
3. En **Enviar por**, marca los canales: **WhatsApp**, **Correo** y/o **App del paciente**.
4. Si marcas **Correo**, rellena el **Asunto** y el **Mensaje**. El botón **{ } Campo** inserta datos como el nombre, la fecha de la cita, el tipo de cita, el profesional o la dirección de la clínica.
5. Debajo del panel ves cómo le llega al paciente: **Lo que recibe Lucía por WhatsApp** y **Lo que recibe Lucía por correo**.

No hay botón de guardar: cada cambio se guarda al momento (el cuerpo del correo, unos instantes después de dejar de escribir). El interruptor de arriba a la derecha del panel enciende o apaga el mensaje para toda la clínica.

La **Confirmación de cita** se configura igual, en su propia fila: sale justo después de reservar, se haya reservado en recepción, online, en la app o por la API; su **Cuándo** no se cambia.

> **Ten en cuenta:** la **App del paciente** solo llega a quien la tiene instalada, así que se suma a WhatsApp y al correo en lugar de sustituirlos.

> **Ten en cuenta:** para que salga por WhatsApp, tu número tiene que estar conectado en **Ajustes › Conexiones › Integraciones** y el mensaje necesita una plantilla aprobada por Meta. Un mensaje sin plantilla («Sin crear: no sale») no se envía por WhatsApp. Si solo estaba marcado WhatsApp, no se envía a nadie.

> **Ten en cuenta:** si marcas **Correo**, el asunto y el mensaje son obligatorios. Si los dejas vacíos, el panel te avisa («Sin asunto y mensaje, el correo no se envía») y no sale ningún correo.

## Avisos al equipo cuando pasa algo

En el grupo **Al equipo** hay dos filas: **Nueva reserva online** y **Nuevo lead**. No son para los pacientes: avisan a una persona de la clínica cuando alguien reserva por tu página de reservas o cuando llega un lead.

::help-video{clip="settings--team-alerts" caption="Elegir a quién se avisa cuando entra una reserva online"}
::

1. Pulsa la fila **Nueva reserva online** (o **Nuevo lead**).
2. En **Quién lo recibe**, escribe un **Correo** y/o un número de **WhatsApp**. Deja un campo vacío para no avisar por esa vía.
3. Pulsa fuera del campo o pasa al siguiente: se guarda solo, y la fila pasa a decir «A recepcion@… y +34…».

El aviso por WhatsApp necesita su plantilla (`aviso_reserva` y `aviso_lead`), como cualquier otro mensaje de WhatsApp. En el panel, **Revisar borrador** te enseña el texto que propone QuiroFlow.

> **Ten en cuenta:** el aviso de lead también se ve resumido en **Ajustes › Captación › Leads**, en **Aviso al equipo**, con un enlace que abre este mismo panel.

## Excepciones por paciente

En la ficha de un paciente puedes cambiar sus propios mensajes: el **Tipo de confirmación**, el **Tipo de recordatorio** y la **Antelación del recordatorio** (por ejemplo, alguien que prefiere el aviso con más días). Si un paciente tiene marcado **No contactar**, no recibe ninguno.

## Cuando el paciente contesta

Si el paciente responde al recordatorio por WhatsApp (por ejemplo, «SÍ» para confirmar, o pidiendo cambiar la hora), la respuesta llega a la [Bandeja de entrada](/es/articles/communications/the-shared-inbox) y QuiroFlow marca la cita según lo que haya contestado. Lo que significa cada estado está en [Estados de las citas](/es/articles/calendar-appointments/appointment-statuses-explained).

## Más avisos antes de la cita

Estos ajustes envían un único recordatorio. Si quieres un segundo aviso (por ejemplo, uno a 3 días y otro a 24 horas), crea una automatización con el disparador **Horas antes de la cita**. Consulta [Automatizaciones](/es/articles/communications/automations).

## Otros datos que usan los mensajes

- **El prefijo de los teléfonos** (el **País por defecto** que se pone a un número escrito sin él) está en **Ajustes › Ficha del paciente › Campos**.
- **El enlace de reseñas de Google** que usan las solicitudes de reseña está en **Ajustes › Captación › Reseñas**. Consulta [Reputación y reseñas de Google](/es/articles/growth/reputation).
