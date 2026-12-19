---
title: Bonos regalo
description: Vende bonos regalo en tu página pública, con pago con tarjeta, y canjéalos en la clínica o al reservar online.
collection: billing-payments
order: 8
---

Con los bonos regalo, cualquiera puede comprar desde tu página pública un importe, un servicio o un bono para regalárselo a otra persona. Se pagan con tarjeta a través de tu Stripe y llegan por correo con un código. Quien lo recibe lo canjea al reservar online o en la clínica, desde su pestaña **Dinero**.

Para venderlos online necesitas Stripe conectado: se conecta en **Ajustes › Conexiones › Integraciones** y **Ajustes › Cobros y facturas › Pagos** muestra su estado ([Métodos de pago y Stripe](/es/articles/settings/connecting-stripe)). Si no está conectado, la página de bonos regalo te lo dice («Conecta Stripe para venderlos online: se pagan con tarjeta.») con un botón **Conectar Stripe**.

## Configurar los bonos regalo

::help-video{clip="billing--gift-settings" caption="Abrir la venta online de bonos regalo y elegir qué se vende"}
::

La página **Ajustes › Lo que vendes › Bonos regalo** tiene dos pestañas, **Ajustes** y **Vendidos**. Arriba ves el enlace de tu página de regalos, con botones para **Copiar el enlace** y **Abrir la página de regalos**. Cada cambio de **Ajustes** se guarda solo: abajo verás «Guardado».

1. En **Ajustes**, el recuadro de estado dice **Venta online cerrada** o **Venta online abierta**. Pulsa **Habilitar** para abrirla (y **Cerrar** para cerrarla). Con Stripe sin conectar, en lugar de **Habilitar** verás **Conectar Stripe**.
2. En **Importes**, añade los importes que se pueden regalar: escribe uno junto a **Añadir importe** y pulsa **Añadir**; con ✕ quitas uno. Con **Otro importe** activado, el comprador puede elegir uno libre, de 20 a 300 €.
3. En **Servicios y bonos**, activa los tipos de cita y los bonos que se pueden regalar. Se ven seis; pulsa **Ver los N** para ver todos. Un tipo de cita sin precio no se puede regalar.
4. En **Validez**, elige en **Caduca a los** cuántos meses dura (6, 12, 18 o 24).

Al canjearlo, un importe o un servicio se convierte en saldo a favor del paciente (un servicio, por su precio), y un bono, en ese bono.

> **Ten en cuenta:** la factura se emite **al canjear** el bono regalo, no al comprarlo: como saldo a cuenta, o como el bono en que se convierte. Confirma con tu gestoría que encaja con un bono de un servicio concreto.

## Lo que ve quien compra

En tu página de regalos, el comprador:

1. Elige **Un importe** o **Un servicio o bono**.
2. Escribe **Para**, **De parte de** y, si quiere, un **Mensaje**.
3. En **Cómo llega**, elige **Por correo a quien lo recibe** (con su correo y, si quiere, una fecha de envío) o **A mí, para darlo yo**.
4. Escribe su correo para el recibo y pulsa **Pagar con tarjeta**.

Al terminar ve «¡Bono regalo pagado!», y el bono se envía en la fecha elegida.

## Ver los bonos vendidos

::help-video{clip="settings--gift-sold" caption="La pestaña Vendidos de los bonos regalo"}
::

En la pestaña **Vendidos** (con el número entre paréntesis) tienes cada bono con su **Código**, qué **Regalo** es (un importe o el servicio o bono), **Para**, **De** y su **Estado**: **Canjeado el …**, **Caducado**, **Se envía el …** (o **No enviado todavía**) y **Sin canjear · caduca …**. Esta pestaña solo la ven quienes pueden ver los cobros. Si alguien no lo recibió, pulsa el icono de **Reenviar**; si aún estaba programado, **Enviar ya** lo manda sin esperar a la fecha.

## Canjear un bono regalo en la clínica

::help-video{clip="billing--gift-redeem" caption="Canjear un bono regalo desde la ficha del paciente"}
::

1. En la pestaña **Dinero** del paciente, en **En cuenta**, pulsa **Canjear bono regalo**.
2. Escribe el código en **Código del bono regalo** (empieza por REGALO-).
3. Pulsa **Canjear**.

Verás «Canjeado: … añadido como saldo» o «Canjeado: …, añadido a sus bonos». En ese momento se emite la factura.

> **Ten en cuenta:** también se puede canjear al reservar online, en tu página de reservas ([Reserva online](/es/articles/online-booking/setting-up-online-booking)).
