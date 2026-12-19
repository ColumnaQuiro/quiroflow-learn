---
title: Plantillas de plan de cuidados
description: Prepara tus planes tipo, con fases y revisiones, y decide qué se ofrece cuando un plan termina.
collection: clinical
order: 3
---

Si repites los mismos planes con muchos pacientes («fase inicial de 12 visitas, luego mantenimiento»), no hace falta montarlos de cero cada vez: guárdalos como **plantilla**. Al crear el plan de un paciente eliges una plantilla y ya viene con su ritmo y sus revisiones. Cómo se crea y se sigue el plan de cada paciente está en [Planes de cuidados](/es/articles/clinical/care-plans).

Las plantillas están en **Ajustes › Contenido clínico › Planes de cuidados** (en clínicas que no son quiroprácticas, esa página se llama **Planes de tratamiento**; consulta [Tipo de clínica](/es/articles/settings/clinic-type)). Necesitas el permiso **Clínica y agenda**. La página tiene dos bloques, **Plantillas** y **Al terminar un plan**, y todo se guarda solo.

## Crear una plantilla

::help-video{clip="settings--care-plan-template" caption="Crear una plantilla de plan con dos fases"}
::

En **Plantillas**, pulsa **Nueva plantilla** (o **Crear la primera plantilla** si aún no hay ninguna). Se abre un panel lateral:

1. **Nombre**, por ejemplo «Fase inicial».
2. **Ritmo**: cada fila es una **fase**. Indica cuántas **visitas** hay **cada** cuántas **semanas** o **meses**, y el **total** de visitas de la fase. Verás cómo se lee: «3 veces por semana», «cada 2 semanas»… Cuando termina una fase, empieza la siguiente sola.
3. **Añadir fase** añade otra fila. Con **La última sigue sin fin** la última fase no tiene número de visitas: sirve para un mantenimiento sin fecha de fin.
4. **Revisiones**: **Añadir revisión** marca en qué **Número de visita** toca revisión, si se repite **Cada cuántas visitas** y **Se reserva como** qué tipo de cita (o **Cualquier tipo**, que solo la destaca). Las visitas se cuentan desde el inicio del plan, incluidas las reservadas; las revisiones se cuentan dentro de cada fase. Con un tipo elegido, el calendario avisa si esa visita se reserva como otra cosa.
5. Pulsa **Crear plantilla**.

Una plantilla que ya existe no tiene botón de guardar: se guarda cada campo al salir de él. Arrastra las filas de **Plantillas, en orden** para ordenarlas: es el orden en que salen al crear un plan nuevo. En cada fila puedes **Editar** o **Eliminar**.

## Al terminar un plan

El bloque **Al terminar un plan** decide qué se le ofrece al paciente cuando le queda poco del suyo (consulta «Cuando el plan termina» en [Planes de cuidados](/es/articles/clinical/care-plans)). Se guarda al elegir:

- **Plan de mantenimiento**: elige cualquiera de tus plantillas o **Ninguno**. Solo hay uno por clínica. Si eliminas la plantilla elegida, vuelve a **Ninguno**.
- **Ofrecer la membresía**: una membresía que se ofrece junto al plan de mantenimiento al terminar un plan. Si el paciente la acepta, se le da de alta en ella.
- **Al dar el alta, volver a Recuperaciones**: **A los N meses**. Un paciente dado de alta sale de **Recuperaciones** hasta entonces, y vuelve solo.
