---
title: Métodos de pago y Stripe
description: Elige con qué métodos se registran los pagos, mira el estado de Stripe y GoCardless y conecta Stripe para guardar tarjetas, cobrar a plazos y vender online.
collection: settings
order: 8
---

**Ajustes › Cobros y facturas › Pagos** reúne cómo entra el dinero en tu clínica: los **métodos de pago** que elige el personal al registrar un pago (efectivo, tarjeta, Bizum…) y el estado de los **cobros automáticos** (Stripe para tarjetas, GoCardless para domiciliación SEPA).

La página **muestra** esas conexiones, pero **no se conectan aquí**: Stripe y GoCardless se conectan en **Ajustes › Conexiones › Integraciones** ([Integraciones](/es/articles/settings/integrations)).

Necesitas los permisos **Entrar en Ajustes** y **Facturación** (en el apartado de Ajustes del rol).

## Métodos de pago

::help-video{clip="billing--payment-methods" caption="Añadir un método de pago y dejar de ofrecer otro"}
::

Vienen creados **Efectivo**, **Tarjeta**, **Transferencia bancaria**, **Bizum** y **Otro**. Junto a cada uno ves cuántas veces se ha usado («79 pagos» o «Sin usar»).

- **Añadir uno**: pulsa **Añadir método**, escribe el nombre (por ejemplo, «Cheque») y pulsa **Añadir**.
- **Cambiar el nombre**: con el lápiz de su fila.
- **Dejar de ofrecerlo**: apaga su interruptor **Ofrecer …**. Desaparece de los formularios de pago y los pagos ya registrados lo conservan.
- **Eliminarlo**: solo si nunca se ha usado («Sin usar»). Si tiene pagos, apágalo en su lugar.

El **saldo a favor** y la **baja contable** (condonar) van ligados al saldo real del paciente, así que no aparecen en esta lista.

> **Ten en cuenta:** registrar un pago con **Tarjeta** solo apunta que cobraste con tu datáfono. Para que QuiroFlow cobre tarjetas por ti necesitas Stripe.

## Cobros automáticos: el estado de Stripe y GoCardless

::help-video{clip="settings--payments-status" caption="El estado de Stripe en Pagos y el interruptor de pago desde la app"}
::

Bajo **Cobros automáticos** tienes una fila por conexión:

- **Stripe** (tarjeta): su estado es **Conectado**, **Con claves de API** (si usas tus propias claves) o **Sin conectar**. Cuando está conectado, una línea dice «Tarjeta · cuenta … · modo real» o «modo de prueba».
- **GoCardless** (domiciliación SEPA de las membresías): **Conectado**, **Pendiente de verificar**, **Falta verificar** o **No disponible**.

El icono ↗ de cada fila te lleva a **Abrir en Integraciones**, donde se conecta o se cambia.

Con Stripe conectado, la página también muestra:

- **Suscripciones que ya tenías en Stripe**, con el botón **Emparejar**, para ligar a un paciente de QuiroFlow una suscripción que ya cobrabas desde Stripe.
- El interruptor **Los pacientes pagan sus visitas desde la app**, que deja a los pacientes pagar sus visitas desde la app. Solo se ofrece cuando Stripe está listo, y no se ofrece a quien tiene un bono. Se guarda solo.

## Qué te da Stripe

Con Stripe conectado puedes usar:

- **Tarjetas guardadas**: el paciente añade una tarjeta una vez, desde un enlace.
- **Bonos a plazos**: divide un bono en cobros programados.
- **Renovación de membresías**: se cobra cada periodo que marca el plan.
- Que los pacientes paguen sus recibos online y vender [bonos regalo](/es/articles/billing-payments/gift-vouchers).

Cómo se usa en cada paciente lo explica [Tarjeta guardada, pago automático y pago online](/es/articles/billing-payments/adding-a-patients-card).

## Conectar Stripe

Se hace en **Ajustes › Conexiones › Integraciones**:

1. En la tarjeta de **Stripe** («Tarjeta en recepción, al reservar online y en la app»), pulsa **Conectar**.
2. Sigue los pasos de Stripe: crea tu cuenta o entra en la que ya tienes.
3. Al volver a QuiroFlow, **Ajustes › Cobros y facturas › Pagos** te enseña «Cuenta de Stripe conectada.» y la fila de Stripe en **Conectado**.

No hay claves de API que copiar ni webhook que configurar.

## Comprobar, usar tus claves o desconectar

En la tarjeta de Stripe de **Integraciones**, el menú **⋯** ofrece:

- **Probar conexión**: comprueba que funciona.
- **Usar claves propias**: si prefieres no usar la conexión de un clic, pega la **Clave publicable**, la **Clave secreta** y el **Secreto de firma del webhook**. En este caso tienes que registrar en tu panel de Stripe la dirección de webhook que muestra la página, con los eventos que indica. Siempre que puedas, usa **Conectar**.
- **Desconectar**: los calendarios de cobro que ya están en marcha siguen en Stripe, pero QuiroFlow no puede cobrar tarjetas nuevas hasta que vuelvas a conectar. Tus recibos, pagos y facturas no cambian.
