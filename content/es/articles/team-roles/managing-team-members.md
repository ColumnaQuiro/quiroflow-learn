---
title: Gestionar a las personas del equipo
description: La ficha de cada persona del equipo -- su perfil, su rol, si es propietaria, si atiende pacientes, sus sedes, su seguridad -- y cómo desactivar a quien se va.
collection: team-roles
order: 2
---

En **Ajustes › Clínica › Equipo** ves a todo el equipo. Cada fila muestra el nombre, **Propietario** si lo es, su rol, si **atiende pacientes** o **no atiende pacientes**, si tiene **reserva online**, si sigue el **horario por sede** o tiene **horario propio**, y un punto de aviso **Sin verificación en dos pasos** si le falta. Pulsa en una persona para abrir su ficha.

Necesitas el permiso **Equipo**. Algunas cosas solo las puede hacer una persona propietaria; se indica en cada caso.

> **Ten en cuenta:** la ficha **se guarda sola**. No hay botón de guardar: cada cambio se guarda al momento y verás **Guardado** junto al campo.

## Buscar y filtrar la lista

Arriba de la lista puedes **Buscar por nombre** y filtrar por **Todos**, **Atienden pacientes** o **Sin verificación en dos pasos**. Si tu plan tiene un límite, la barra **Plazas usadas** te dice cuántas plazas de profesional usas (el personal que no atiende pacientes no ocupa plaza) y te ofrece **Añadir plazas**. Para invitar a alguien nuevo, mira [Invitar a tu equipo](/es/articles/team-roles/inviting-your-team).

## La ficha: dos pestañas

La ficha tiene dos pestañas, **Perfil y acceso** y **Agenda**. En la cabecera, una persona propietaria ve también **Ficha en Personal**, y el menú **⋯** (**Más acciones**) reúne **Poner en ausencia**, **Enviar correo para cambiar la contraseña** y **Desactivar**.

## Perfil y acceso

::help-video{clip="team--change-role" caption="Cambiar el rol de una persona desde su ficha"}
::

**Perfil**: la **Foto**, el **Nombre** (se ve en el calendario, al reservar online y en los mensajes de las citas) y el **Color en el calendario** (pulsa **Cambiar**). El **Correo** se ve pero no se cambia aquí: solo esa persona puede cambiarlo, desde su cuenta.

**Acceso**:

- **Rol**: elígelo en la lista. La flecha **Ver sus permisos** te lleva al rol. No puedes cambiar tu propio rol: tiene que hacerlo otra persona con el permiso **Equipo**. Consulta [Roles y permisos](/es/articles/team-roles/roles-and-permissions).
- **Propietario**: ver más abajo.
- **Verificación en dos pasos**: **Configurada** o **Sin configurar**. Si ha perdido el móvil, pulsa **Restablecer** y confirma.
- **Último acceso**.

## Hacer propietaria a una persona

Las personas propietarias pueden hacerlo todo sea cual sea su rol: también gestionan la suscripción y nombran a otras propietarias. Puede haber varias, y siempre hay al menos una. Solo una persona propietaria puede cambiar esto.

::help-video{clip="team--make-owner" caption="Hacer propietaria a una compañera"}
::

1. En **Acceso**, activa **Propietario**.
2. Confirma con **Hacer propietario**. Esa persona podrá hacerlo todo, incluida la suscripción, la facturación y quitarte a ti como propietaria.

Para quitarlo, desactiva **Propietario** y confirma con **Quitar**: mantiene su rol y sus permisos, pero deja de gestionar la suscripción y las personas propietarias.

## Agenda: si atiende pacientes

La pestaña **Agenda** (también se abre con `#agenda` al final del enlace de la ficha) tiene cuatro bloques:

- **En la agenda**: **Atiende pacientes** (aparece en el calendario y ocupa una plaza de profesional; recepción y administración, no), **Se puede reservar online** (los pacientes pueden elegirle en tu página de reservas), **Sedes** (en cuáles trabaja, al menos una) y **Primera visita al final de otra cita** (**Nunca**, o los **Últimos 5, 10, 15, 20 o 30 min** de otra cita, para encajar primeras visitas).
- **Su horario**: **El de la sede** o **Propio**. Consulta [Horario de un profesional](/es/articles/team-roles/practitioner-working-hours). Para alguien que no atiende pacientes, en lugar del horario verás **Su turno** (**Sin turno** / **Poner su turno**): el horario previsto que compara su fichaje en [Registro de jornada](/es/articles/team-roles/working-time-log).
- **Días con horario especial**: un día suelto con otro horario (**Añadir un día**).
- **Sus duraciones y precios propios**: si algún tipo de cita dura o cuesta distinto con esta persona; se editan en cada tipo, en **Por profesional** (**Editar en Tipos de cita**). Consulta [Tipos de cita y servicios](/es/articles/settings/appointment-types-and-services).

Si al activar **Atiende pacientes** no quedan plazas, te lo dice y puedes **Añadir una plaza**.

## Ausencias

Una baja, unas vacaciones o una formación se registran con **Poner en ausencia**, en el menú **⋯** de la ficha. Lo explica [Ausencias del equipo](/es/articles/team-roles/absences).

## Contraseña olvidada

En el menú **⋯**, **Enviar correo para cambiar la contraseña** le manda un correo para crear una nueva; su contraseña actual sigue funcionando hasta entonces. Para tu propia contraseña, ve a [Tu cuenta](/es/articles/getting-started/account-settings).

> **Ten en cuenta:** solo una persona propietaria puede restablecer la verificación en dos pasos de otra propietaria.

## Desactivar a quien se va

::help-video{clip="team--deactivate" caption="Desactivar a una profesional y pasar sus citas a un compañero"}
::

Cuando alguien deja de trabajar en la clínica, desactívale. No podrá entrar, deja el calendario y libera su plaza; todo lo que hizo (citas, notas, cobros) se conserva a su nombre.

1. En el menú **⋯** de su ficha, elige **Desactivar**.
2. Si tiene citas futuras, el diálogo te dice cuántas. En **Pasar sus citas a**, elige quién las atenderá, o **Nadie: las moveré yo** para moverlas una a una.
3. Pulsa **Desactivar**. Su sesión se cierra al momento.

En **Ajustes › Clínica › Equipo** aparece en **Desactivados**, con la fecha. Para que vuelva, pulsa **Reactivar**.

> **Ten en cuenta:** reactivar a un profesional necesita una plaza libre en tu plan. Mientras está desactivado, no se le puede reservar online.

> **Ten en cuenta:** no puedes desactivarte a ti misma. Solo una persona propietaria puede desactivar a otra propietaria. Si alguien quiere quitar su propio acceso, puede hacerlo desde su cuenta (**Eliminar mi acceso**).

## Exigir la verificación en dos pasos a todo el equipo

Al final de la página **Equipo**, en **Seguridad**, el interruptor **Exigir verificación en dos pasos** la hace obligatoria para todos. Consulta [Verificación en dos pasos](/es/articles/security-privacy/two-factor-login).
