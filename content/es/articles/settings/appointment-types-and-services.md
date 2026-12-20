---
title: Tipos de cita
description: Crea lo que se reserva -- duración, precio, color, qué visita es, reserva online, señal y precios por profesional.
collection: settings
order: 6
---

Un **tipo de cita** es lo que se reserva en tu agenda: "Primera visita", "Ajuste", "Revisión", "Fisioterapia"… Cada uno tiene su duración, su precio, su color en el calendario y sus propias reglas para la reserva online. Los gestionas en **Ajustes › Agenda › Tipos de cita**.

Necesitas el permiso **Clínica y agenda**.

> **Ten en cuenta:** los **servicios** (lo que cobras aparte de las citas: un informe, una plantilla, un vendaje) ya no están aquí, sino en **Ajustes › Lo que vendes › Servicios**. Consulta [Servicios](/es/articles/billing-payments/services).

## La lista

En la lista ves cada tipo con su **Nombre**, **Duración**, **Precio** y si está **Online**. Puedes **buscar**, y arrastrar un tipo para cambiar su orden: es el orden del calendario y de la reserva online, y el primero es el que se propone al crear una cita. Los tipos archivados están en **Archivados**, con **Reactivar**.

## Crear un tipo de cita

::help-video{clip="settings--new-type" caption="Crear un tipo de cita y elegir su color"}
::

1. Pulsa **Nuevo tipo**. Se abre **Nuevo tipo de cita**.
2. Escribe el **Nombre**, la **Duración (min)** y el **Precio (€)**.
3. Si ya quieres ofrecerlo en tu página de reservas, activa **Reservable online desde ya**.
4. Pulsa **Crear y completar**. Se abre la página del tipo.

## La página de cada tipo

Tiene tres pestañas: **El tipo**, **Reserva online** y **Por profesional**. A diferencia de casi todo Ajustes, esta página **no se guarda sola**: cuando cambias algo aparece abajo la barra **Cambios sin guardar** con **Guardar cambios** (y **Descartar**). En la cabecera, el menú **⋯** (**Archivar o eliminar**) tiene **Archivar** y **Eliminar**.

### El tipo

- **Nombre**, **Duración** (entre 5 y 480 minutos) y **Precio** (lo que se cobra al cerrar la cita; 0 si no se cobra).
- **Concepto en la factura**: lo que pone la línea de la factura. Vacío: el nombre. Vale para las facturas nuevas.
- **Color en el calendario**: una paleta (o **Personalizado**) con una vista previa de cómo se ve la cita.
- **Qué visita es**: **Sin indicar**, **Primera visita**, **Primera visita con oferta**, **Informe**, **Revisión**, **Mantenimiento**, **Ajuste** u **Otro**. Así saben las Estadísticas, la recepcionista IA y las automatizaciones cuál es la primera visita, el informe o un ajuste.
- **Dónde se hace**: **En la clínica** u **Online (videoconsulta)**: el paciente recibe un enlace y entra a la videollamada desde el móvil o el ordenador; **La sala de espera se abre** unos minutos antes de la cita.
- **Pacientes a la vez**: cuántos pacientes caben con el mismo profesional a la misma hora (entre 1 y 50; vacío: uno).
- **Sesión en grupo**: pon un número de plazas (entre 2 y 200) para convertir el tipo en una clase o una charla. Consulta [Clases en grupo](/es/articles/calendar-appointments/group-classes).
- **Solo para menores de 18** y **Solo para referidos de un paciente**: son para la recepcionista IA, que solo ofrece estos tipos en esos casos. La página de reservas no pregunta ni la edad ni quién te recomienda, así que no los actives para la reserva online.

### Reserva online

::help-video{clip="settings--type-online" caption="Abrir un tipo a la reserva online solo para pacientes nuevos"}
::

1. Activa **Se puede reservar online**: el tipo aparece en tu página de reservas y en la app de pacientes. Debajo ves su **Enlace de reserva** para copiarlo (y **Más opciones: dónde va, profesional, idioma**).
2. Escribe una **Descripción para pacientes** si quieres ayudarles a elegir; aparece bajo el nombre. **En inglés y francés** la traduce por ti (**Ver traducciones**).
3. En **Quién puede reservarlo**, elige **Todos**, **Solo pacientes nuevos** o **Solo pacientes actuales**. "Nuevos" son quienes nunca han tenido una cita; se comprueba por email y teléfono al reservar.
4. Activa **El paciente no elige profesional** si prefieres que se le asigne el primero libre (útil para primeras visitas).
5. En **Con cuánta antelación**, pon un máximo de días, o déjalo vacío para usar el de la clínica (**Ajustes › Para tus pacientes › Reserva online**).
6. En **Cuándo se ofrece**, déjalo en **En cualquier hueco** o elige **Solo a unas horas** y añade las franjas; el equipo puede seguir reservándolo a cualquier hora. Si pones horas, puedes dar otras distintas a un profesional.
7. **Huecos que se muestran por día**: pon un número (entre 1 y 24) para enseñar solo esos huecos, repartidos; vacío los muestra todos.
8. **Pago al reservar** cobra con tarjeta al reservar; en **Señal** pones cuánto (si lo dejas vacío, se cobra el precio completo). Necesita tener Stripe conectado: consulta [Conectar Stripe](/es/articles/settings/connecting-stripe). Puedes **Liberar la hora si no se paga** pasadas unas horas, con un recordatorio antes por WhatsApp.
9. Pulsa **Guardar cambios**.

> **Ten en cuenta:** la señal no puede ser mayor que el precio. El resto se cobra en la clínica.

### Por profesional

::help-video{clip="settings--type-per-practitioner" caption="Dar a un profesional su propia duración y precio"}
::

Una tabla con **Profesional**, **Duración**, **Precio**, **A la vez** y **Lo hace**:

- **Lo hace**: marca quién hace este tipo. A los pacientes solo se les ofrecen horas con esas personas, en la página de reservas, en la app, por la API y con la recepcionista IA. Alguien tiene que hacerlo.
- Si alguien tarda o cobra distinto, rellena su **Duración de…** y su **Precio de…** en la tabla. Vacío: usa la duración y el precio de arriba. Lo usan el calendario, la reserva online, la app de pacientes y la API.

> **Ten en cuenta:** **Lo hace** no te limita a ti en la agenda: desde el calendario puedes seguir reservando este tipo con cualquiera.

## Archivar o eliminar un tipo

En el menú **⋯** de la cabecera:

- **Archivar**: deja de ofrecerse en el calendario, la reserva online y los selectores, pero sigue en sus citas, en los informes y en los cobros. Lo reactivas desde **Archivados** en la lista.
- **Eliminar**: solo para un tipo que ninguna cita haya usado. Se elimina del todo con sus precios por profesional.

> **Ten en cuenta:** dos tipos activos no pueden llamarse igual. Si quieres reactivar uno archivado y ya hay otro activo con su nombre, cambia antes el nombre de uno de los dos.
