---
title: Ajustes de leads y anuncios de Facebook
description: Cómo avanzan los contactos por el embudo, cuánto vale cada uno, a quién se avisa cuando llega uno y dónde se conectan los anuncios de Facebook e Instagram.
collection: growth
order: 3
---

En **Ajustes › Captación › Leads** decides cómo avanzan las solicitudes en Crecimiento › Contactos, cuánto vale cada una y ves de un vistazo de dónde llegan. La página se guarda sola: cada cambio queda guardado al momento, con un discreto «Guardado» abajo a la derecha.

Necesitas Growth y los permisos **Entrar en Ajustes** y **Comunicación y Growth**.

## De dónde llegan

Arriba, **De dónde llegan** lista las tres conexiones con Meta que traen leads o miden los anuncios, con su estado: **Conectado**, **Revisar** (algo ha dejado de funcionar) o **Sin conectar**.

- **Formularios de Meta**: cada formulario de tus anuncios de Facebook e Instagram llega a QuiroFlow en segundos y pone en marcha tus automatizaciones de nuevos leads.
- **Gasto en Meta Ads**: Crecimiento lee lo que gastas en anuncios cada mes, para que el coste por lead y por paciente nuevo se rellenen solos. Es solo lectura: no crea anuncios ni gasta dinero.
- **API de conversiones**: le dice a Meta qué leads reservaron, vinieron y se hicieron pacientes, para que tus anuncios busquen más personas como ellas. Se envía cada 15 minutos, con el correo y el teléfono cifrados.

Aquí solo ves si están. **Se conectan en Ajustes › Conexiones › Integraciones**: el icono de la derecha de cada fila (**Conectar en Integraciones** o **Abrir en Integraciones**) te lleva directo a su panel.

### Conectar los formularios de anuncios

1. En **Leads**, pulsa el icono de la fila **Formularios de Meta**; se abre **Integraciones** con su panel.
2. Pulsa **Conectar**, inicia sesión con Meta y elige la página de Facebook en la que publicas tus anuncios.
3. La página aparece con su **Último lead** (o «Aún no ha llegado ningún lead desde que se conectó»).

Cada formulario enviado llega a **Contactos** y pone en marcha tus automatizaciones de **Lead nuevo** (por ejemplo, la plantilla **Lead de anuncio**, que le contesta en minutos). Si tienes varias páginas, usa **Conectar otra página**.

- **Buscar leads perdidos** revisa en Facebook si falta algún formulario (por ejemplo, de cuando la conexión estuvo caída) y añade los que falten.
- **Desconectar** deja de recibir formularios de esa página.

> **Ten en cuenta:** la casilla **Enviar el formulario es consentimiento comercial** hace que enviar el formulario cuente como consentimiento para mensajes comerciales, en los formularios que no tienen su propia casilla. Actívala solo si el texto de privacidad de tu formulario lo dice.

## El embudo

::help-video{clip="growth--lead-settings" caption="Convertir automáticamente tras dos visitas, poner un valor por defecto y llegar al aviso al equipo"}
::

**El embudo** muestra las etapas numeradas y si cada una avanza sola (**Automático**) o **A mano**:

1. **Nuevo**: cuando llega la solicitud. Automático.
2. **Contactado**: alguien ha hablado con él. A mano.
3. **Cualificado**: merece una primera visita. A mano.
4. **Reservado**: se le reserva una cita, como sea. Se enlaza por correo o teléfono. Automático.
5. **Asistió**: check-in hecho, o la visita completada. Automático.
6. **Convertido**: a mano, salvo que actives **Convertir automáticamente**.

El pequeño «i» de cada etapa lo explica. Los leads solo avanzan, nunca salen de **Perdido**, y solo cuentan las citas del día en que llegó o posteriores. **Perdido** se marca a mano, desde cualquier paso.

Para que pasen solos a **Convertido**:

1. Activa el interruptor de la fila **Convertido** (**Convertir automáticamente**).
2. Escribe tras cuántas visitas («Tras 2 visitas de…», entre 1 y 50) y elige de qué tipo de cita, o «cualquier tipo de cita».

Se guarda solo.

## Valor por defecto

El **Valor por defecto** (en euros, o vacío) se usa para los contactos que no tienen valor propio: suma en el total del tablero y en los ingresos atribuidos del Resumen. Los que llegan de un formulario de Meta nunca traen valor propio. El valor que pongas a un lead concreto siempre prevalece.

## Aviso al equipo

La fila **Aviso al equipo** te dice a quién se avisa cuando llega un lead («Cuando llega un lead · por correo a… y por WhatsApp a…», o «Todavía no se avisa a nadie»). Quién recibe el aviso no se cambia aquí, sino en **Ajustes › Comunicación › Mensajes**, junto al aviso de una reserva online: el icono de la derecha abre directamente el panel **Nuevo lead**. Consulta [Confirmaciones y recordatorios](/es/articles/communications/confirmations-and-reminders). La respuesta inmediata al lead la dan las automatizaciones; este aviso es para el equipo.

> **Ten en cuenta:** si ese número no ha escrito a la clínica en las últimas 24 horas, WhatsApp solo entrega la plantilla `aviso_lead`, que se elige en el mismo panel.
