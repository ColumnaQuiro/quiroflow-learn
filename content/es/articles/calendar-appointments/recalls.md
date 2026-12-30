---
title: "Recordatorios: recuperar pacientes sin próxima cita"
description: "La lista de pacientes que han dejado de venir y no tienen cita, y cómo trabajarla: escribirles, registrar llamadas, posponer, descartar y asignar."
collection: calendar-appointments
order: 11
---

**Recordatorios** es la lista de pacientes que no tienen ninguna cita futura y cuya última visita (a la que vinieron) queda más atrás de lo normal. Se rellena sola a partir de la agenda: no hay que apuntar a nadie. Recepción la trabaja escribiendo o llamando a cada paciente, y anotando qué pasó. Está en el menú lateral, en **Pacientes** › **Recordatorios**, con un número que indica cuántos hay por contactar.

## Lo que ves en la lista

- **Pestañas:** **Por contactar**, **Pospuestos** (vuelven solos a la lista en la fecha indicada) y **Descartados** (los que sacaste de la lista).
- **Filtros:** **Buscar paciente**, el retraso ("Retraso: 3+ semanas" por defecto; puedes elegir 1, 2, 3, 4, 6, 8 o 12 semanas), **Asignado a** (**Asignados a mí**, **Sin asignar**, **De todo el equipo** o una persona), **Profesional** y **Sin contactar**. En **Más filtros** tienes el **Saldo** (**Debe** o **A favor**), la **Etiqueta** y "Última visita desde" una fecha en vez de semanas. **Borrar** los quita.
- **Cada fila:** el paciente, su **Última visita** (y "No vino el …" si faltó después), el retraso ("5 semanas de retraso"), el **Saldo**, el **Último contacto** ("Aún sin contacto" si nadie le ha escrito), un enlace a su plan de cuidados y quién hace el seguimiento.

Arriba van los marcados como prioridad y, después, los de más retraso. Si tienes recordatorios asignados, la lista se abre mostrando los tuyos. **Exportar CSV** descarga la lista.

## Trabajar la lista

::help-video{clip="calendar--recalls-work" caption="Enviar el recordatorio por WhatsApp y registrar una llamada sin respuesta"}
::

1. Ajusta el retraso, por ejemplo **Retraso: 4+ semanas**.
2. Para escribir a un paciente, pulsa el botón de WhatsApp de su fila (**Enviar el recordatorio por WhatsApp**) y envía el mensaje. Si no tiene teléfono, el botón dice "Sin teléfono: añádelo en su ficha".
3. Si le llamas, pulsa **Registrar** y elige **Sin respuesta**, **Dejé un mensaje** o **Reservó cita**.
4. Después de **Sin respuesta** o **Dejé un mensaje**, QuiroFlow pregunta "¿Lo volvemos a intentar más adelante?": elige **En 2 días**, **En 1 semana** o **Dejarlo en la lista**.

Tras **Reservó cita** verás "Registrado como reservado. Si aún no está en el calendario, resérvala allí." En cuanto el paciente tiene una cita futura, sale de la lista solo.

En el menú **⋯** de cada fila tienes **Marcar prioridad**, **Posponer…** y **Descartar…**.

## Posponer y descartar

::help-video{clip="calendar--recalls-snooze" caption="Posponer a un paciente un mes y restaurar a uno descartado"}
::

- **Posponer…** saca al paciente de la lista hasta una fecha: **1 semana**, **2 semanas**, **1 mes**, **3 meses** u **O una fecha** (**Hasta cuándo**). Ese día vuelve solo si sigue sin cita. Lo verás en la pestaña **Pospuestos**, con **Reactivar ya** para traerlo antes.
- **Descartar…** lo saca de la lista sin fecha: "Deja de aparecer en recordatorios: no se le escribe ni se le llama desde aquí." Puedes elegir un motivo (por ejemplo, "Se ha mudado"). Si más adelante vuelve a una cita y otra vez pasa el plazo, reaparece solo. En **Descartados** puedes **Restaurar**lo o **Añadir motivo**.

## Varios a la vez

Marca las casillas de varias filas (o **Seleccionar todos**) y aparece una barra con:

- **WhatsApp a N**: envía el recordatorio a todos los seleccionados que tienen teléfono (los que no lo tienen se saltan);
- **Asignar a…** y **Asignar profesional**;
- **Posponer…** y **Descartar…**;
- **Quitar selección**.

## Quién hace el seguimiento

Cada paciente de la lista puede tener asignada una persona que se encarga de él. Se cambia en la propia fila. Para los que entran nuevos, el ajuste está en **Ajustes › Captación › Recuperaciones** (la página tiene el mismo nombre que el menú lateral, **Recuperaciones**).

::help-video{clip="settings--recalls" caption="Asignar los nuevos a una persona y añadir un motivo de baja"}
::

En **Quién sigue a los nuevos**, elige:

- **Su profesional**: el habitual del paciente; los que no tienen quedan sin asignar;
- **Nadie**: esperan sin asignar y quien coge uno se lo asigna;
- **Una persona**: todos los nuevos van a la misma persona, por ejemplo recepción. Aparece **Persona** para elegirla.

Se guarda solo. Asignar a mano en la lista siempre manda sobre este ajuste.

## Motivos de baja

En la misma página, **Motivos de baja** es la lista de motivos que se ofrecen al descartar a alguien en Recuperaciones o en su ficha (por ejemplo, «Se mudó»). **Informes › Retención** los cuenta. Regístralos solo cuando el paciente te lo haya dicho.

- **Nuevo motivo** añade uno al final de la lista (por ejemplo, «Embarazo»); pulsa Intro o la marca para guardarlo.
- **Arrastra** el asa de cada fila para cambiar el orden: es el orden en que se ofrecen.
- El lápiz **renombra** un motivo y la papelera lo **elimina**. Los pacientes que ya se registraron con él siguen en los informes, como «Sin motivo», y deja de ofrecerse a partir de ese momento.

## Ten en cuenta

> **Ten en cuenta:** el retraso cuenta desde la última visita a la que el paciente **vino**. Una cita a la que faltó no reinicia el plazo.

> **Ten en cuenta:** la lista no muestra un total exacto, sino cuántos se están mostrando ("N mostrados").

> **Ten en cuenta:** Recordatorios aparece a quien tiene el permiso **Recordatorios, lista de espera y alertas de plan**. Los ajustes de Recuperaciones (Ajustes › Captación) necesitan el permiso de configuración de comunicaciones.

Los pacientes con un plan de cuidados que se ha retrasado tienen su propia lista, **Alertas de plan**: consulta [Planes de cuidados](/es/articles/clinical/care-plans). Los recordatorios de cita (el mensaje que se envía antes de cada visita) son otra cosa: consulta [Confirmaciones y recordatorios](/es/articles/communications/confirmations-and-reminders).
