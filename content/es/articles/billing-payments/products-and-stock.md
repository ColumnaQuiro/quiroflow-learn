---
title: Vender productos y llevar el stock
description: Da de alta lo que vendes en el mostrador, recibe mercancía y véndelo desde la ficha del paciente con su IVA.
collection: billing-payments
order: 7
---

Si vendes cosas en el mostrador (almohadas, cremas, plantillas…), créalas en **Ajustes › Lo que vendes › Productos y stock**. Allí ves el precio, el stock, lo vendido este mes y el margen de cada producto. Se venden desde la pestaña **Dinero** del paciente: la venta descuenta el stock, registra el pago y emite la factura con el IVA del producto. Los productos llevan IVA aunque tus servicios estén exentos.

Para crear productos y mover el stock necesitas los permisos **Entrar en Ajustes** y **Facturación** (de Ajustes); para venderlos, **Registrar pagos y llevar la caja**.

## La lista de productos

Cada fila es un producto, con su **Precio**, su **Stock**, lo **Vendidos en** el mes y el **Margen**. Si algún producto está por debajo de su mínimo, arriba verás «N con stock bajo» y su stock sale marcado con «bajo» o «agotado». Pulsa una fila para abrir el producto en un panel lateral.

## Crear un producto

::help-video{clip="billing--product-create" caption="Crear un producto y recibir mercancía"}
::

1. Ve a **Ajustes › Lo que vendes › Productos y stock** y pulsa **Nuevo producto**.
2. En el panel, escribe el **Nombre** y el **Precio con IVA**, y elige el **IVA** (21 %, 10 % o 4 %). Si quieres, indica el **Coste por unidad**: con él se calcula el margen.
3. **Contar stock** viene activado. Pon un **Mínimo** para que la lista avise cuando quede poco. Si prefieres no llevar unidades (lo pides cuando alguien lo compra), apaga **Contar stock**.
4. Pulsa **Crear**.

El producto queda creado con el panel abierto y, desde ahí, **se guarda solo**: cada campo se guarda al salir de él, y abajo verás «Guardado».

## Recibir mercancía y ajustar el stock

El stock no se escribe a mano: cambia con movimientos, para que siempre sepas por qué. En el panel del producto, en **Stock**, ves cuántas unidades **Quedan** y tienes dos botones:

- **Recibir**: indica las **Unidades** que han llegado y, si quieres, el **Coste** por unidad (el producto actualiza su margen) y el **Proveedor**. Pulsa el **✓** (**Sumar al stock**).
- **Ajustar**: para algo caducado, roto o un recuento. Escribe las **Unidades (+/−)** (por ejemplo, −2) y un **Motivo**, y pulsa el **✓** (**Ajustar stock**).

Para registrar una entrega con **varios productos a la vez**, pulsa **Recibir mercancía**, arriba en la página: eliges el producto, las unidades y el coste de cada línea, con **Añadir otro producto** para más líneas, y el **Proveedor** de toda la entrega. Termina con **Sumar al stock**.

Para ver cada **Entrada**, **Venta**, **Ajuste** y **Devolución**, abre el producto, pulsa **⋯** y elige **Ver sus movimientos de stock**: te lleva a **Informes › Stock**, ya filtrado por ese producto.

> **Ten en cuenta:** para dejar de contar el stock de un producto, primero ajústalo a cero: mientras queden unidades, QuiroFlow te dice «Ajusta el stock a cero antes de dejar de contarlo».

## Vender un producto

::help-video{clip="billing--sell-product" caption="Vender un producto desde la ficha del paciente"}
::

1. En la pestaña **Dinero** del paciente, en **Debe ahora**, pulsa **Vender producto**.
2. Busca el producto en **Buscar producto** y pulsa **Añadir**. Con **−** y **+** cambias la cantidad.
3. A la derecha, en **Cobrar**, revisa el **Total** y elige la **Forma de pago**.
4. Pulsa **Cobrar y entregar**.

Verás «Vendido y cobrado. Factura …» con el número de la factura. El stock baja solo.

> **Ten en cuenta:** si devuelves un producto, al registrar el reembolso puedes indicar cuántas unidades vuelven al stock ([Reembolsos, rectificativas y anulaciones](/es/articles/invoices-verifactu/refunds-and-corrections)).

> **Ten en cuenta:** los servicios (un informe, una prueba) no son productos: se crean en **Ajustes › Lo que vendes › Servicios** y no llevan stock ([Servicios](/es/articles/billing-payments/services)).
