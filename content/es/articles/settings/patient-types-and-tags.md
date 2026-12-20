---
title: Tipos de paciente, origen y etiquetas
description: Las pestañas Tipos de paciente, Origen y Etiquetas de Ajustes › Ficha del paciente, para agrupar a tus pacientes y saber de dónde vienen.
collection: settings
order: 5
---

Tres pestañas de **Ajustes › Ficha del paciente** sirven para ordenar a tus pacientes: **Tipos de paciente** (grupos con un color, como «Mayor de 65» o «Deportista»), **Origen** (de dónde llegó cada paciente) y **Etiquetas** (las marcas libres que se ponen en la ficha). La cuarta, **Campos**, está en [Campos del paciente](/es/articles/settings/patient-intake-fields).

Necesitas el permiso **Clínica y agenda**. Los cambios se guardan solos; si algo falla, la página dice «No se ha guardado.». Los iconos «i» explican cada parte.

## Tipos de paciente

::help-video{clip="settings--patient-types" caption="Crear un tipo de paciente con su color"}
::

Un tipo agrupa a pacientes parecidos. El tipo en sí es solo un nombre y un color: lo que cada tipo trae (por ejemplo, sus ejercicios) se elige en **Ejercicios › Por tipo de paciente**, y las automatizaciones que dependen de él, en **Automatizaciones**.

1. Pulsa **Nuevo tipo**. Aparece una fila en la propia lista.
2. Escribe el **Nombre** (por ejemplo, «Mayor de 65») y elige su **Color** entre los ocho que se ofrecen (índigo, verde, ámbar, rosa, violeta, celeste, naranja o gris).
3. Pulsa **Crear tipo**.

Si ya usabas una etiqueta para esto, **Desde una etiqueta** te evita volver a marcar a nadie: eliges la etiqueta y todos los pacientes que la llevan pasan a tener ese tipo.

En cada fila puedes **Editar** el nombre y el color, **Archivar** el tipo (deja de ofrecerse, pero los pacientes lo conservan) y, una vez archivado, **Recuperar** o **Eliminar** (solo cuando ya no hay pacientes con él). Sin tipos, la lista dice «Aún no hay tipos.».

## Origen

::help-video{clip="settings--referral-sources" caption="Añadir un origen y dejar de ofrecer otro"}
::

**Origen** son las opciones del campo que dice cómo os conoció el paciente («Origen» al añadir un paciente), y lo que usan los informes para agrupar a los pacientes nuevos. En **Opciones activas, en orden** se ven todas:

- **Orden**: arrastra el asa de una fila; es el orden en que salen en el desplegable.
- **Añadir**: **Nueva opción**, escribe el nombre (por ejemplo, «TikTok») y confirma con el visto o con Intro.
- **Renombrar**: cambia el nombre y se mueven a él todos los pacientes que tenían el antiguo.
- **Desactivar**: la opción pasa a **Inactiva**, deja de salir en el campo, pero sigue en los pacientes que la tienen y en los informes. **Activar** la devuelve. No hay botón de eliminar: así los informes siguen cuadrando.

La columna **Estado** muestra **Activa** o **Inactiva**. **Paciente** (recomendado por otro paciente) figura como **Siempre activa**: se puede renombrar, no desactivar, y al elegirla se pregunta qué paciente lo recomendó, para **Informes › Recomendaciones** (consulta [Informe de recomendaciones](/es/articles/reports/referrals)).

## Etiquetas

::help-video{clip="settings--tags" caption="Buscar una etiqueta y cambiarle el nombre"}
::

Las etiquetas se ponen a los pacientes desde su ficha. Esta pestaña no las crea: sirve para **ordenarlas**. Lista cada etiqueta con cuántos pacientes la tienen.

- **Buscar etiquetas** filtra la lista, y **Ordenar por** la ordena por **Más usadas** o por nombre.
- **Renombrar**: escribe el **Nombre nuevo**. El cuadro dice «Se cambia en N pacientes.». Si ya existe una etiqueta con ese nombre, el botón pasa a **Renombrar y unir**: las dos se funden en una.
- **Eliminar**: la quita de todos los pacientes que la tienen (un cuadro te pide confirmación).

> **Ten en cuenta:** renombrar y eliminar necesitan el permiso de quitar etiquetas a los pacientes; sin él, esas dos acciones no están. Si aún ningún paciente tiene etiquetas, la pestaña lo dice.
