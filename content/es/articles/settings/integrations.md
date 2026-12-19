---
title: Integraciones
description: Todas las conexiones de QuiroFlow con otros servicios en una sola página -- WhatsApp, Instagram y Messenger, Stripe, los formularios y el gasto de Meta, y Google -- con su estado y lo que hacer si algo falla.
collection: settings
order: 2
---

**Ajustes › Conexiones › Integraciones** reúne en una sola lista los servicios con los que se conecta QuiroFlow. Cada conexión se hace y se gestiona aquí. Verás las filas que tu clínica puede usar: las demás no aparecen.

Necesitas el permiso de **Facturación** (para los cobros) o de **Comunicación y Growth** (para la mensajería y la captación); cada fila se muestra solo a quien tiene el permiso que le corresponde.

::help-video{clip="settings--integrations" caption="La página Integraciones: cada conexión, con su estado"}
::

## Cómo se lee cada fila

Cada fila tiene el logo del servicio, su nombre y una línea: lo que hace, o, si ya está conectado, la cuenta conectada. A la derecha:

- **Conectar** si todavía no está conectada.
- Un **estado** si lo está: un punto con **Conectado** o **Revisar**, o una etiqueta como **A medias**, **Solo recibe**, **Caduca pronto** o **Falta verificar**.
- Un botón para arreglarlo cuando algo falla: **Volver a conectar**, **Terminar**, **Ver por qué**, **Elegir ficha**, **Verificar** o **Abrir**.
- El menú **⋯** con el resto de acciones de esa conexión.

## Mensajería

- **WhatsApp**: confirmaciones, recordatorios y conversaciones en la Bandeja. **Conectar** abre el panel **Conectar WhatsApp**: elige **Uso este número en la app WhatsApp Business** o **Un número solo para QuiroFlow** y pulsa **Conectar con Meta**. El menú **⋯** tiene **Volver a conectar**, **Configurar a mano**, **Mensajes y plantillas** (te lleva a [Comunicación › Mensajes](/es/articles/communications/confirmations-and-reminders)) y **Desconectar**. Todo el proceso está en [Conectar WhatsApp](/es/articles/communications/connecting-whatsapp).
- **Instagram y Messenger**: los mensajes de Instagram y de tu página de Facebook, respondidos desde la Bandeja. **⋯**: **Volver a conectar** y **Desconectar**. Si aparece **Solo recibe**, los mensajes llegan pero no se pueden responder desde QuiroFlow: **Volver a conectar**. Consulta [Instagram, Messenger y el chat en tu web](/es/articles/communications/instagram-messenger-web-chat).

## Cobros

- **Stripe**: los cobros con tarjeta (reserva online, señal, enlaces de pago). El menú **⋯** tiene **Probar conexión**, **Usar claves propias** y **Desconectar**. Consulta [Conectar Stripe](/es/articles/settings/connecting-stripe).
- **GoCardless**: las domiciliaciones. Solo aparece si tu instalación lo ofrece. **⋯**: **Probar conexión**, **Usar claves propias**, **Emparejar domiciliaciones** (si vienes de otro programa) y **Desconectar**.

## Captación y reseñas

- **Formularios de Meta**: cada formulario de tus anuncios llega como lead. **⋯**: **Páginas y formularios**. Consulta [Ajustes de leads y anuncios de Facebook](/es/articles/growth/lead-settings).
- **Meta Ads**: el gasto de tus campañas, cada día en Crecimiento. **Conectar** abre un panel que lo dice claro: **Solo lectura: nada aquí puede crear anuncios ni gastar dinero**. **⋯**: **Cuenta publicitaria** (para elegir cuál es la de esta clínica).
- **API de conversiones de Meta**: avisa a Meta de qué leads se hicieron pacientes. **⋯**: **Píxel y token**.
- **Google Business Profile**: las reseñas de tu ficha. Solo aparece con el complemento Growth y si está configurado. **⋯**: **Reseñas, en Reputación**. Consulta [Reputación](/es/articles/growth/reputation).

> **Ten en cuenta:** una conexión no es lo mismo que sus ajustes. Aquí solo conectas, compruebas y desconectas; lo que cada servicio hace después (qué mensajes se envían, qué plantillas, cómo se cobra) se decide en su propia página de Ajustes. El [Mapa de Ajustes](/es/articles/settings/settings-overview) te dice dónde.

> **Ten en cuenta:** desconectar un servicio detiene lo que dependía de él (por ejemplo, los recordatorios de WhatsApp o los cobros con tarjeta de la reserva online) hasta que lo vuelvas a conectar.
