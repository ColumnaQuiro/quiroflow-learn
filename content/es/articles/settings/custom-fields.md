---
title: Tus propios campos
description: Añade tus propios campos a la ficha del paciente, clínicos o administrativos, y úsalos en tus plantillas.
collection: settings
order: 7
---

Si necesitas guardar algo de tus pacientes que QuiroFlow no trae de serie (el deporte que practica, si es diestro o zurdo, su mutua, cómo prefiere que le llamen), créalo como campo propio. Hay dos secciones:

- **Clínico**: en la pestaña **Clínico** de la ficha. Solo lo ven los roles con acceso clínico, como las notas de visita.
- **Administrativo**: en **Datos del paciente**, para todos los que ven al paciente.

Cada campo sirve también como variable en tus plantillas de mensajes y de documentos.

Es el bloque **Los tuyos** de **Ajustes › Ficha del paciente › Campos**, la misma página donde eliges qué se pide al añadir un paciente (consulta [Campos del paciente](/es/articles/settings/patient-intake-fields)). Necesitas el permiso **Clínica y agenda**. Todo se guarda solo.

## Crear un campo

::help-video{clip="settings--custom-field" caption="Crear un campo de selección y pedirlo al añadir un paciente"}
::

1. En **Los tuyos**, pulsa **Nuevo campo**. Se abre un panel lateral con el mismo nombre.
2. Escribe el **Nombre** (por ejemplo, «Deporte que practica»).
3. Elige la **Sección**: **Clínico** o **Administrativo**.
4. Elige el **Tipo**: **Texto corto**, **Texto largo**, **Número**, **Fecha**, **Sí / no** o **Selección única**. Para una selección única, escribe las **Opciones** (al menos dos) con **Añadir opción**; las puedes arrastrar para cambiar el orden.
5. En **Al dar de alta**, elige si recepción lo ve al añadir un paciente: **Oculto**, **Opcional** u **Obligatorio**.
6. Pulsa **Crear campo**.

Con el campo ya creado, la fila te da **En mensajes**: la variable para usarlo en plantillas de mensajes y de documentos, con **Copiar la variable**.

## Ordenar, cambiar y archivar

- Arrastra una fila para cambiar el orden en que aparecen los campos en la ficha.
- Pulsa una fila (o el lápiz **Editar**) para abrir su panel y cambiar el nombre o las opciones. Cambiar una opción no modifica las respuestas ya dadas.
- En el menú ⋯ de la fila, **Archivar campo** lo retira de la ficha, y **Eliminar campo** lo borra del todo, pero solo si ningún paciente lo ha respondido (así no se pierde nada).
- Los archivados están en **Archivados · N**, al final de **Los tuyos**: **Restaurar** lo devuelve a la ficha, y **Eliminar** aparece solo si nadie lo respondió.

> **Ten en cuenta:** cuando un campo ya tiene respuestas, su tipo no se puede cambiar y solo se puede archivar, no eliminar.

Para usarlo en un consentimiento o un informe, consulta [Formularios, consentimientos e informes](/es/articles/patients/patient-documents).
