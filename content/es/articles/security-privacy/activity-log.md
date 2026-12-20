---
title: Registro de actividad
description: Quién cambió qué, quién abrió la ficha o los archivos de cada paciente, y quién entró en QuiroFlow -- un registro que nadie puede editar ni borrar.
collection: security-privacy
order: 2
---

El **Registro de actividad** guarda cada cambio en pacientes, notas clínicas, cobros, el equipo y los ajustes de la clínica, con quién lo hizo; cada vez que alguien abre la ficha o los archivos de un paciente, o exporta datos; y cada inicio de sesión. Sirve para responder «¿quién borró esta cita?», «¿quién ha mirado la ficha de este paciente?» o «¿desde dónde entró esta persona?», y para cumplir con la protección de datos. Nada de lo que aparece se puede editar ni borrar.

Solo las personas propietarias pueden verlo. Está en **Ajustes › Datos y seguridad › Registro de actividad**.

## Cómo está organizado

Las entradas van agrupadas por día, de la más reciente a la más antigua: la hora, quién y qué hizo («Lucía Pérez movió una cita de …»). Tres pestañas separan lo que se ve: **Cambios**, **Acceso a pacientes** e **Inicios de sesión**. Los filtros de arriba cambian según la pestaña. **Ver anteriores**, al final de la lista, va más atrás.

## Quién cambió algo

::help-video{clip="security--activity-log" caption="Ver quién movió una cita, el antes y el después, y quién entró"}
::

1. Abre la pestaña **Cambios**.
2. Filtra por **Todas las personas** (elige una persona) y por **Área**: **Notas clínicas y archivos**, **Pacientes**, **Citas**, **Cobros**, **Equipo y accesos**, **Ajustes de la clínica** o **Importaciones**. También puedes buscar por **Paciente**.
3. Pulsa la flecha de una fila (**Ver el antes y el después**) y se abre un panel a la derecha con **Antes y después** de cada campo que cambió. Lo eliminado aparece **Tal como estaba al eliminarse**, y lo creado **Tal como se creó**.

Además de las personas del equipo, verás cambios hechos por **Paciente (app)**, **QuiroFlow (automático)** (recordatorios, automatizaciones y otros procesos) o **Antiguo miembro del equipo**, para quien ya no está.

## Quién abrió la ficha de un paciente

La pestaña **Acceso a pacientes** lista, con la hora y la persona: **abrió la ficha**, **vio un archivo**, **descargó un archivo**, **descargó un recibo o factura**, **descargó el extracto** y **exportó** (la lista de pacientes, la de recuperaciones, un historial clínico, un informe… con cuántas filas).

## Quién entró

La pestaña **Inicios de sesión** lista **inició sesión**, **introdujo el código de verificación**, **activó** o **quitó la verificación en dos pasos**, **cambió su contraseña**, **pidió restablecer la contraseña** y **cambió su correo**, con el dispositivo y el navegador («Chrome · Mac»).

> **Ten en cuenta:** los intentos fallidos de contraseña no aparecen aquí, porque nunca llegan a crear una sesión.

## Exportar y entradas antiguas

- **Exportar** (arriba a la derecha) descarga el registro en un archivo. La exportación queda anotada en el propio registro.
- Las entradas con más de un año, y la que dejó cada importación por cada registro que trajo, se guardan en ficheros en lugar de en el registro. Si los hay, un menú junto a **Exportar** abre el **Archivo de entradas antiguas**, donde descargas cada fichero (una entrada por línea, en JSON).

> **Ten en cuenta:** los datos que parecen contraseñas o claves se ocultan en el registro. Si un paciente se anonimiza, el registro conserva quién hizo qué, pero ya no lo que decía su historia. Consulta [Conservación de datos y RGPD](/es/articles/security-privacy/data-retention).
