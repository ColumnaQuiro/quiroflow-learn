---
title: Gestionar tus clínicas
description: Añade sedes y completa cada una -- dirección y contacto, horario de apertura, zona horaria, datos fiscales, logotipo -- y archívalas cuando cierran.
collection: settings
order: 4
---

En QuiroFlow, cada centro desde el que trabajas es una **sede** (una clínica). Tu cuenta empieza con la que creaste al registrarte y puedes añadir más. Cada sede tiene su propio horario, sus cierres y festivos, su contacto, su zona horaria, sus salas y su portal de llegada. Todo se gestiona en **Ajustes › Clínica › Clínicas**.

Necesitas el permiso **Clínica y agenda**.

## La lista de clínicas

Cada fila enseña las iniciales de la sede, su nombre y una línea con la dirección, el teléfono, el horario de hoy (**Hoy cerrada**, **Sin horario**…) y la zona horaria. A la derecha, un punto dice si la **Reserva online** está abierta o cerrada. Pulsa una fila para abrir su página.

Debajo ves cuántas sedes usas de las que incluye tu plan (**N de M sedes incluidas en tu plan**, con **Ver planes**). Durante la prueba gratuita no hay límite. Si la fiscalidad de tu cuenta es de un solo contribuyente, una nota recuerda que las facturas llevan los datos de la primera sede; se cambian en **Facturación**.

Quién trabaja en cada sede no se decide aquí, sino en la ficha de cada persona, en **Ajustes › Clínica › Equipo** (pestaña **Agenda**, **Sedes**).

## Añadir una sede

::help-video{clip="settings--add-clinic" caption="Añadir una segunda sede y completar su dirección"}
::

1. Pulsa **Añadir sede**.
2. Escribe el **Nombre** (lo ve tu equipo en el selector de clínica y los pacientes en la reserva online) y elige la **Zona horaria**.
3. Confirma con **Añadir sede**. Se abre su página.
4. Completa la **Dirección**, el **Teléfono** y el **Correo** (se guardan solos).
5. No olvides el **Horario** (más abajo): una sede sin horario no ofrece huecos a la reserva online.

Si tu plan ya no incluye más sedes, verás **Tu plan no incluye más sedes** con **Ir a Suscripción**. Consulta [Tu suscripción](/es/articles/settings/subscription).

## La página de cada sede

La página **se guarda sola**: cada cambio se guarda al hacerlo y verás **Guardado**. Tiene dos pestañas: **La sede** y **Horario y calendario**.

### Pestaña «La sede»

- **Nombre**, **Dirección**, **Teléfono**, **Correo** y **País**. La dirección aparece en tus facturas y recibos, y en la reserva online. El teléfono y el correo se muestran al paciente cuando reserva y al pie de los emails de confirmación y recordatorio; tus plantillas pueden usarlos como **Teléfono de la clínica** y **Dirección de la clínica**. Déjalos vacíos si no quieres mostrarlos.
- **Facturas y recepción**:
  - **Datos fiscales**: razón social y NIF. Toda la cuenta es un solo contribuyente: todas las facturas llevan la razón social y el NIF de la primera sede que creaste, sea cual sea la sede que las emite; lo que cambia por sede es la dirección, el pie y el logo. Se editan en **Facturación**, no aquí. Consulta [Recibos, facturas y rectificativas](/es/articles/invoices-verifactu/receipts-and-invoices).
  - **Logo**: el de la marca de la clínica, o **Usar uno propio** para esta sede. Sale en las facturas y recibos de la sede.
  - **Portal de llegada**: una tablet en recepción donde los pacientes avisan de que han llegado. Se activa aquí, por sede; con el interruptor activado aparece el enlace para la tablet (**Copiar** o **Abrir**). Cómo funciona se explica en [Registrar la llegada](/es/articles/calendar-appointments/check-in).

### Pestaña «Horario y calendario»

Se abre también con `#horario` al final de la dirección. Tiene tres bloques.

::help-video{clip="settings--clinic-hours" caption="Poner el horario de apertura de la clínica"}
::

**Horario de apertura**

1. Activa cada día que abrís (por ejemplo **Abierto el lunes**) y pon la hora de apertura y de cierre.
2. Para cerrar a mediodía, añade un segundo tramo con el botón de añadir tramo y pon el de la tarde.

Es el horario por defecto: lo usan el calendario, la reserva online cuando el paciente elige "cualquier profesional", la API y todos los profesionales que no tengan horario propio. Debajo, QuiroFlow te dice cuántos profesionales de esa sede tienen horario propio (con **Ver en Equipo**); para ellos manda el suyo, no este. Consulta [Horario de un profesional](/es/articles/team-roles/practitioner-working-hours).

**Cierres y festivos**

Los días enteros en que la sede cierra (festivos, vacaciones de la clínica) se explican en [Festivos y cierres](/es/articles/settings/holidays-and-closures).

**Calendario**

- **Zona horaria**: decide las horas que ofrece la reserva online y la hora que aparece en los emails de confirmación y recordatorio. Cambiarla no mueve ninguna cita: cada una conserva su momento exacto.
- **Franja del calendario**: cada cuánto se divide la cuadrícula (5, 10, 15, 20, 30 o 60 minutos). Con 15 min verás 9:00, 9:15, 9:30… No cambia lo que dura una cita: eso lo deciden los tipos de cita.

## Archivar o eliminar una sede

En la cabecera de la sede, el menú **⋯** (**Más acciones: archivar o eliminar**) tiene dos opciones:

- **Archivar**: para una sede que ya no usáis. Desaparece del selector de clínica, del calendario y de la reserva online, pero sus citas, pacientes y facturas se conservan, y puedes reactivarla cuando quieras: en la lista, **Archivadas (N)** las muestra con **Reactivar**.
- **Eliminar**: solo para una sede sin ninguna cita, como una creada por error. Se pide escribir el nombre de la sede para confirmar. Se elimina del todo con sus salas y cierres; sus pacientes se quedan, sin sede asignada.

> **Ten en cuenta:** si la sede tiene citas a partir de hoy, muévelas a otra sede o cancélalas antes de archivar, para que ningún paciente se quede con una cita en una sede cerrada. No puedes archivar tu única sede activa, ni eliminar la sede cuyos datos fiscales van en las facturas.
