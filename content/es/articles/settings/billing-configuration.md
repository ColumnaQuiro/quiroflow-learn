---
title: Ajustes de facturación
description: Los datos fiscales de tus facturas, el IVA, la numeración de facturas y rectificativas, y lo que muestran y dicen tus recibos.
collection: settings
order: 7
---

En **Ajustes › Cobros y facturas** hay dos páginas que deciden lo que dicen tus documentos: **Facturación** (facturas: datos fiscales, IVA y numeración) y **Recibos** (el justificante que se da al cobrar y el correo que lo envía). Conviene dejarlas listas antes de cobrar tu primera visita de verdad, porque una factura ya emitida conserva los datos con los que se emitió.

Necesitas los permisos **Entrar en Ajustes** y **Facturación** (en el apartado de Ajustes del rol). **Todo se guarda solo**: no hay botón de guardar. Los datos de texto se guardan al salir del campo y verás «Guardado» abajo a la derecha.

> **Ten en cuenta:** en clínicas de Estados Unidos no existen **Facturación** ni **VeriFactu**; el grupo se llama **Cobros y superbills**. Esta guía describe una clínica en España.

## Facturación

### ¿Lista para emitir facturas?

Arriba de **Ajustes › Cobros y facturas › Facturación** hay una línea de estado: «Lista para emitir facturas» o «<clínica>: falta razón social, NIF o dirección», y el estado de VeriFactu («VeriFactu desactivado», «en pruebas» o «en producción desde …»). Solo el propietario configura VeriFactu: consulta [Configurar VeriFactu](/es/articles/invoices-verifactu/setting-up-verifactu).

### Datos fiscales

::help-video{clip="invoices--fiscal-data" caption="Completar la razón social y el NIF de la clínica"}
::

La razón social, el NIF y la dirección con los que se emiten tus facturas y recibos. Son obligatorios para que una factura sea válida.

1. En **Datos fiscales**, pulsa la fila de la clínica para desplegarla.
2. Rellena la **Razón social** y el **NIF / CIF**. Sin NIF no se puede emitir ninguna factura.
3. Si quieres, escribe un **Pie de factura**: se imprime al pie de facturas y recibos.
4. Al salir de cada campo se guarda solo. La dirección se edita en la propia sede: pulsa **Editarla en la sede**. El **logotipo** también se sube allí, en **Ajustes › Clínica › Clínicas**.

> **Ten en cuenta:** la cuenta es un único contribuyente. Las facturas de todas tus clínicas se emiten con la razón social y el NIF de la sede marcada **Emite las facturas** (la primera que creaste), y solo esa los edita. Lo que cambia por sede es la dirección, el pie y el logotipo. Solo puede cambiar esto quien puede cambiar las clínicas.

### IVA

::help-video{clip="settings--invoicing" caption="Pasar las facturas a Con IVA, ver la numeración y volver a Exentas"}
::

Cómo tratan el IVA tus facturas. Elige en **Las facturas van**:

- **Exentas** (por defecto): la asistencia de un profesional sanitario colegiado está exenta (art. 20.Uno.3 de la Ley 37/1992). La factura muestra el total como base y cita la exención. En **Motivo de la exención** eliges la causa.
- **Con IVA**: los precios ya lo incluyen. La factura separa lo pagado en base y cuota, y su total sigue coincidiendo con el cobro. Indica el **Tipo de IVA (%)**, un porcentaje entre 0 y 30.

El cambio vale para las facturas que se emitan a partir de ahora; las ya emitidas conservan el tratamiento con el que se emitieron. Los productos llevan siempre su propio IVA, elijas lo que elijas. Los [servicios](/es/articles/billing-payments/services) no tienen IVA propio: siguen esta regla.

> **Ten en cuenta:** qué opción te corresponde es una decisión fiscal de tu clínica. Si no estás seguro, pregunta a tu gestoría antes de emitir facturas.

### Numeración

Las facturas se numeran PREFIJO-AÑO-NÚMERO (por ejemplo **F-2026-0001**) y vuelven a 1 cada año. Hay dos series, cada una con su **Prefijo**, el **Próximo (año)** número y cómo **Así sale**:

- **Facturas**: elige el **Prefijo de facturas** y, si continúas la serie de tu programa anterior, el próximo número.
- **Rectificativas**: su propio prefijo, que debe ser distinto del de las facturas.

Un número puede avanzar (por ejemplo, para seguir donde lo dejaste en otro programa) pero **nunca retroceder**: los anteriores ya están usados. Un prefijo tiene de 1 a 10 letras o números. La numeración de los recibos está en **Recibos**.

### Concepto en la factura

Al pie de la página, **Concepto en la factura** te lleva a los **Tipos de cita** y a los **Bonos**, con cuántos tienen un concepto propio: es lo que pone cada línea de la factura.

Al final de la página ves el sistema informático de facturación (QuiroFlow y su versión) con el enlace a su **declaración responsable**.

## Recibos

**Ajustes › Cobros y facturas › Recibos** es el justificante que se da al cobrar una visita. **No es una factura: no va a VeriFactu.**

### Numeración de los recibos

Una sola serie, «INV-» y el número. En **Numeración › Próximo recibo** eliges el siguiente: puede avanzar, nunca retroceder.

### Qué muestran los recibos

::help-video{clip="invoices--receipt-content" caption="Elegir qué aparece en el PDF del recibo"}
::

Lo que aparece en el PDF que el paciente descarga o recibe por correo. Activa o desactiva cada dato y comprueba el resultado en la **Vista previa**:

- **Paciente**: **Fecha de nacimiento**, **DNI/NIE / número de la seguridad social**.
- **Importes**: **Impuestos (IVA, o la exención)**, **Pagos realizados**, **Pendiente de este recibo**, **Saldo de la cuenta**.
- **Otros**: **Profesional**, **«Tu próxima visita»**, **Logotipo**.

Las facturas llevan siempre lo que exige la ley, sea cual sea esta configuración.

### Correo del recibo

::help-video{clip="settings--receipts" caption="Cambiar el asunto y el mensaje del correo del recibo"}
::

- **Enviar el recibo por correo al cobrar**: con lo que empiezan los pacientes nuevos. Se puede cambiar en cada paciente.
- El **Asunto** y el **Mensaje** del correo. Si dejas el asunto vacío, se usa «Recibo» y su número. En el mensaje puedes incluir el nombre de la clínica y del paciente con las variables `{{clinic_name}}` y `{{patient_name}}`.
