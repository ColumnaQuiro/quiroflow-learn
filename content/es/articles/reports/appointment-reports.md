---
title: "Informes de la agenda: Próximas visitas, Flujo de pacientes y Distribución de citas"
description: Cómo se reparte la agenda del mes, cuánto esperan los pacientes y cuánto duran las consultas, y qué turnos y horas rinden mejor.
collection: reports
order: 10
---

Tres informes de **Informes › Operaciones** sobre la agenda. **Próximas visitas** enseña cómo se llena el mes, día a día. **Flujo de pacientes** mide esperas, retrasos y duración de las consultas. **Distribución de citas** compara mañanas, tardes y últimas horas por volumen y asistencia.

## Próximas visitas

::help-video{clip="reports--upcoming-visits" caption="Próximas visitas: este mes y el siguiente"}
::

1. Abre **Informes › Próximas visitas**. Se abre en el mes actual.
2. Usa las flechas **Mes anterior** y **Mes siguiente** para moverte; **Hoy** te devuelve al mes actual.
3. Lee las tres cifras y las dos gráficas.

**Qué cuenta.**
- **Total este mes**: todas las citas del mes, en cualquier estado (reservadas, completadas, canceladas, no presentadas).
- **vs. mes anterior**: cuánto sube o baja ese total respecto al mes anterior.
- **Media diaria**: el total entre todos los días del mes, también los fines de semana y los días cerrados.
- **Por día del mes**: una barra por día, con las **Mantenidas** (reservadas o completadas) y las **Canceladas / No presentado** encima.
- **Por día de la semana**: cuántas citas caen en cada día, para ver qué días se llenan antes.

Úsalo para ver con tiempo una semana floja y moverte (recordatorios, lista de espera, publicidad) antes de que llegue. Este informe no tiene filtro de profesional ni de clínica; con **Solo sus propios datos** cuenta solo tus citas.

## Flujo de pacientes

::help-video{clip="reports--patient-flow" caption="Esperas, retrasos y duración de las consultas"}
::

**Flujo de pacientes** sale de las marcas que recepción pone en el calendario cuando el paciente llega, pasa a consulta y sale (ver [Calendario y citas](/es/articles/calendar-appointments)). Si no se marcan, el informe dice «No hay visitas con llegada marcada en este periodo.».

1. Abre **Informes › Flujo de pacientes**, elige el periodo y, si quieres, un profesional o una clínica.
2. Lee las tarjetas de arriba:
   - **Visitas registradas**: visitas con la llegada marcada, y qué porcentaje son de las visitas completadas. Si el porcentaje es bajo, las medias dicen poco.
   - **Espera media**: de la llegada a pasar con el profesional (con la mediana debajo).
   - **Atendidos a su hora**: el porcentaje de visitas en que el paciente pasó con el profesional menos de 5 minutos después de la hora de la cita.
   - **Consulta media**: de pasar con el profesional a la salida.
   - **Los pacientes llegan**: la mediana de cuánto antes o después de su hora llegan («puntuales», «N min antes», «N min tarde»).
3. En **La visita, etapa por etapa**, mira **Espera** (llegada → con el profesional), **Retraso** (hora de la cita → con el profesional) y **En consulta** (con el profesional → salida). El color es verde por debajo de 10 minutos, ámbar por debajo de 20 y rojo por encima.
4. **Cuánto y con qué frecuencia** reparte las visitas por tramos de minutos, y **Por profesional** da la espera, el retraso y la consulta media de cada uno.

## Distribución de citas

::help-video{clip="reports--appointment-distribution" caption="Qué turno rinde mejor y a qué horas hay más citas"}
::

1. Abre **Informes › Distribución de citas**, elige el periodo y, si quieres, un profesional o una clínica.
2. Arriba hay una tarjeta por turno: **Mañana (antes de las 12h)**, **Tarde (12–16h)** y **Noche (a partir de las 16h)**, con sus citas y su tasa de asistencia.
3. **Por turno, por resultado** apila en cada turno las **Completadas**, **No presentado**, **Canceladas** y **Reservadas (próximas)**.
4. **Por hora del día** cuenta las citas de cada hora entre las 8:00 y las 20:00.

**La tasa de asistencia** es completadas entre completadas más no presentadas. Las canceladas no cuentan en ella (el paciente avisó) y las reservadas tampoco (aún no han pasado). Un turno con pocas no presentadas tiene una tasa alta aunque tenga muchas cancelaciones.

> **Ten en cuenta:** las horas de **Por hora del día** aparecen en formato inglés de 12 horas (*8am*, *1pm*…). *1pm* es la una de la tarde, *4pm* las cuatro.
