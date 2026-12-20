---
title: "Bonos: venderlos, cobrarlos y usarlos"
description: Crea tus bonos de sesiones, véndelos aunque se paguen a plazos, descuenta sesiones y compártelos con la familia.
collection: billing-payments
order: 4
---

Un bono es un paquete de sesiones que el paciente paga por adelantado a un precio cerrado, como un «Bono 10 sesiones». Primero creas los bonos que ofreces en **Ajustes › Lo que vendes › Bonos**; después los vendes desde la pestaña **Dinero** del paciente. Se puede pagar entero, en parte o nada el día de la venta: todas las sesiones se pueden usar desde el primer momento, y lo que falte por pagar queda pendiente en el propio bono.

Para vender, cobrar, compartir o eliminar bonos necesitas el permiso **Vender y editar bonos y membresías** (o el permiso **Facturación** de Ajustes). Para crear y editar los bonos en Ajustes, **Entrar en Ajustes** y **Facturación**.

## Crear un bono

::help-video{clip="billing--bono-create" caption="Crear un bono de 10 sesiones con pago en dos plazos"}
::

1. Ve a **Ajustes › Lo que vendes › Bonos** y pulsa **Nuevo bono**.
2. En el panel, escribe el **Nombre**, el número de **Sesiones** y el **Precio**. Verás lo que sale cada sesión, por ejemplo «40,00 € por sesión».
3. Si quieres que la línea de la factura diga otra cosa que el nombre, rellena **Concepto en la factura** (la «i» te lo explica). Vacío, se usa el nombre.
4. Pulsa **Crear bono**.

El bono queda creado con el panel abierto y, desde ahí, **se guarda solo**: cada campo se guarda al salir de él («Guardado», abajo del panel). En la lista cada fila muestra sus sesiones y su precio, lo que sale cada sesión y, si los tiene, sus plazos y su caducidad.

Para ver cuántos has vendido y cuántos tienen sesiones pendientes, usa **Informes › Bonos**: la página de Ajustes no muestra cifras de ventas.

### Caducidad

::help-video{clip="settings--bono-expiry" caption="Hacer que un bono caduque a los 12 meses de la primera sesión"}
::

En el panel, en **Caducidad**, elige **No caduca** (se puede usar hasta gastar las sesiones) o **Caduca**. Si caduca, indica **a los** cuántos **días**, **semanas**, **meses** o **años**, **contados desde** la compra o **la primera sesión**. Debajo verás un ejemplo con la fecha que saldría para un bono vendido hoy.

### Pago en plazos

En el panel, en **Pago en plazos** (opcional), pulsa **Añadir opción**: indica el número de plazos y el importe de cada uno (por ejemplo, «2 plazos de 210 €»). Con **Un importe distinto en cada uno** puedes poner un importe por plazo. Cada opción tiene su propio precio, que puede sumar más que pagar de una vez, y se ve con su total («… en total»). Sin opciones, el bono es «Solo pago de una vez». Con el lápiz editas una opción y con **✕** la quitas.

Cómo se cobran los plazos de un paciente lo explica [Tarjeta guardada, pago automático y pago online](/es/articles/billing-payments/adding-a-patients-card).

### Ordenar los bonos

::help-video{clip="settings--bonos-order" caption="Cambiar el orden en que se ofrecen los bonos"}
::

Con varios bonos, el botón **Orden:** de arriba decide en qué orden se ofrecen al vender un bono, para todo el equipo: **Personalizado** (arrastras las filas por su asa, o con ↑ y ↓ cuando el asa está seleccionada), **Más vendidos** (últimos 90 días, se reordena solo), **Nombre (A–Z)**, **Precio, de menor a mayor**, **Precio, de mayor a menor** y **Sesiones, de menos a más**.

### Eliminar un bono

Abre el bono, pulsa **⋯** y elige **Eliminar bono**.

> **Ten en cuenta:** cambiar o eliminar un bono solo afecta a las ventas futuras. Los bonos ya vendidos conservan sus sesiones, su precio, sus plazos y su fecha de caducidad.

## Vender un bono

::help-video{clip="billing--sell-bono" caption="Vender un bono pagando la mitad hoy y cobrar más tarde otra parte"}
::

1. En la pestaña **Dinero** del paciente, en **Bonos**, abre **Vender un bono…** y elige el bono.
2. En **Pagado ahora (€)**, escribe lo que paga hoy: el precio entero, una parte, o 0.
3. Si paga algo, elige el **Método**.
4. Pulsa **Vender**.

El bono aparece con sus sesiones restantes y, si no está pagado del todo, con la etiqueta **pendiente** y lo que falta («200,00 € pagado de 400,00 €»).

Para cobrar el resto más adelante, pulsa **Cobrar** en el bono, escribe el **Importe**, elige el **Método** y pulsa **Registrar pago**. También puedes programar cobros automáticos con la tarjeta del paciente: lo explica [Tarjeta guardada, pago automático y pago online](/es/articles/billing-payments/adding-a-patients-card).

> **Ten en cuenta:** vender un bono **no crea un recibo**. Lo que se debe queda en el propio bono, y aparece en **Informes › Deudores**, no en la página **Facturación**. Cada pago del bono, también los parciales, emite una factura completa que dice qué parte del bono se ha pagado (por ejemplo, la mitad de un bono de 10 sesiones son 5 sesiones).

## Descontar una sesión

Lo normal es descontarla al cobrar la visita en el calendario: en la pestaña **Cobro** de la cita, pulsa **Usar** junto al bono ([Cobrar una visita y registrar pagos](/es/articles/billing-payments/taking-a-payment)).

Si se te pasó, puedes registrarla después desde la ficha:

::help-video{clip="billing--bono-log-session" caption="Registrar una sesión de bono para la visita de hoy"}
::

1. En el bono, pulsa **Registrar sesión**.
2. En «¿A qué visita corresponde esta sesión?», elige la visita (la de hoy viene marcada como **Hoy**). Si la visita tenía un recibo sin pagar, pasa a cobrarse a precio de bono; si ya estaba pagada, ese dinero pasa a pagar el bono.
3. Si la visita no está en el calendario, elige **Una visita que no está en el calendario** e indica el día.
4. Pulsa **Registrar sesión**.

El bono muestra una sesión menos. Cada cita solo puede gastar una sesión, aunque se pulse dos veces. Si hay visitas sin sesión ni pago, el bono te avisa («1 visita no tiene sesión ni pago: …») con un enlace **Registrarla**.

## Compartir un bono con la familia

::help-video{clip="billing--bono-share" caption="Compartir un bono con otro miembro de la familia"}
::

1. En el bono, pulsa **Compartir**.
2. Busca al familiar en **Buscar un paciente con quien compartir…** y púlsalo.

El familiar ve el bono en su ficha con la etiqueta **Compartido por** y el nombre de quien lo compró, y puede gastar sesiones de él. El dinero, los pagos y el botón para eliminarlo solo están en la ficha de quien lo compró. Una visita del familiar pagada con ese bono no se le cobra a él. Para dejar de compartir, pulsa **✕** junto a su nombre.

## Vincular un pago que ya existe

Si un pago del bono se registró en otro sitio (por ejemplo, contra un recibo equivocado), pulsa **Vincular pago** en el bono, elige el pago en **-- Selecciona un pago --** y pulsa **Vincular**.

## Eliminar un bono vendido

Pulsa el icono de eliminar en el bono y confirma. Si ya se han usado sesiones, el aviso te lo recuerda. Esta acción no se puede deshacer.
