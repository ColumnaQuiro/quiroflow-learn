---
title: Configurar VeriFactu
description: Elige cuándo se envían tus facturas a la AEAT, quién las envía y con qué certificado.
collection: invoices-verifactu
order: 3
---

VeriFactu es el sistema de la AEAT por el que cada factura se registra, se encadena con la anterior y se envía a la Agencia Tributaria. En QuiroFlow, cada factura que emite tu clínica ya se registra y se encadena desde el primer día. En **Ajustes › Cobros y facturas › VeriFactu** decides tres cosas: si esos registros van a la AEAT (a su servicio de pruebas o al real), **quién los envía** (QuiroFlow en tu nombre o tú con tu certificado) y, si los envías tú, con qué certificado.

Solo el propietario de la cuenta ve esta página. **VeriFactu va incluido en tu suscripción, sin coste añadido.**

## Antes de empezar

- Rellena la razón social y el NIF de tu clínica en **Ajustes › Cobros y facturas › Facturación › Datos fiscales**. Sin NIF no se envía nada: la página lo dice con «la clínica no tiene NIF en Facturación › Datos fiscales». Mira [Ajustes de facturación](/es/articles/settings/billing-configuration). La fila **Empresa** de esta página muestra la razón social y el NIF y te lleva a esos datos.
- Comprueba con tu gestoría desde qué fecha te corresponde pasar al servicio real.

## Leer el estado

Arriba hay un recuadro con el estado actual: **VeriFactu está desactivado**, **Todavía no se envía nada** (con el motivo), **Documento en revisión**, **Enviando al servicio de pruebas de la AEAT** o **Enviando a la AEAT**. Cuando falta algo que solo tú puedes hacer, el recuadro trae un botón, por ejemplo **Firmar el documento**.

Debajo se resume la actividad: cuántos registros están esperando (con un enlace a **Ver en Informes › Facturas**), cuántos se han rechazado 10 veces o más, y la **Última respuesta de la AEAT** (**Aceptado**, **Aceptado con avisos**, **Rechazado**, **Error interno de la AEAT** o **Sin conexión**).

## Elegir el modo de envío

::help-video{clip="invoices--verifactu-mode" caption="Pasar VeriFactu a Solo pruebas"}
::

1. Ve a **Ajustes › Cobros y facturas › VeriFactu**.
2. En **Envío a la AEAT**, elige el **Modo de envío**:
   - **Desactivado**: no se envía nada. Las facturas se siguen registrando y encadenando, así que al activarlo se envía todo el historial.
   - **Solo pruebas**: el servicio de pruebas de la AEAT. Nada tiene efecto fiscal; sirve para comprobar que la configuración funciona.
   - **En producción desde una fecha**: pruebas hasta ese día y después el servicio real. Desde la medianoche (Madrid) de ese día, la primera factura inicia la cadena real.
3. Si eliges producción, pon la fecha en **En producción desde**.
4. Pulsa **Guardar** (el botón aparece al cambiar algo). Pasar a producción pide confirmación («¿Pasar a producción el …?»), porque una vez enviada la primera factura real **la fecha no se puede cambiar y VeriFactu no se puede desactivar**: la página lo recuerda con «En producción desde el …, la fecha es fija y VeriFactu permanece activo».

## Elegir quién envía

::help-video{clip="invoices--verifactu-who-sends" caption="Elegir que QuiroFlow envíe por ti y firmar el documento de representación"}
::

Los registros siempre nombran a tu empresa como emisora. **Quién envía** solo decide con qué certificado se mandan a la AEAT. Un indicador te dice si está **Pendiente de autorización** o **Autorizado**. Las opciones:

- **QuiroFlow envía por ti** (Recomendado): firmas un documento una vez y no necesitas certificado.
- **QuiroFlow envía por ti, con autorización de la AEAT**: la autorización que diste a QuiroFlow en la sede electrónica de la AEAT (apoderamiento **IZ860**). Esta opción **solo se ofrece a las clínicas que ya la tienen**.
- **Tu propio certificado**: lo subes tú aquí y envía la clínica. Lo renuevas cuando caduca.

Elige una y pulsa **Guardar**.

### Si eliges «QuiroFlow envía por ti»

Aparece la fila **Documento de representación**: es el modelo oficial de la AEAT (Anexo I, BOE-A-2024-27600), rellenado para que lo firmes. Su texto no se puede cambiar. Pulsa **Firmar el documento** y, en la ventana:

1. **Revisa los datos**: salen de Datos fiscales. Si algo no está bien, cámbialo allí. Ves la clínica, el domicilio fiscal, a favor de quién y **Quién firma (representante legal)** con **Su NIF**.
2. **Fírmalo**: pulsa **Descargar PDF** y fírmalo con tu certificado, por ejemplo con AutoFirma, o imprímelo y fírmalo a mano. Con el certificado de la empresa no necesita sello.
3. **Súbelo**: adjunta el **Documento firmado (PDF)** y el **DNI de quien firma**, por las dos caras (PDF o foto).
4. Pulsa **Enviar**. Verás «Enviado a revisión».

QuiroFlow lo revisa en un día laborable. Mientras, tus facturas se siguen registrando y, al confirmarlo, se envía todo lo pendiente. Si QuiroFlow lo devuelve, la ventana te dice el motivo. Con **Sustituir** subes otro documento, pero entonces vuelve a revisarse y no se envía nada por ti hasta que se confirme de nuevo.

> **Ten en cuenta:** nada se envía por tu clínica hasta que QuiroFlow ha confirmado tu autorización. Mientras, el estado dice «QuiroFlow aún no ha confirmado tu autorización». Una firma «de pantalla» no vale: el documento debe estar realmente firmado.

### Si ya tienes el apoderamiento IZ860

La página muestra un recuadro **Qué hacer en la AEAT** con los datos exactos. En resumen:

1. El representante legal de tu empresa, con su certificado, entra en la sede electrónica de la AEAT → **Registro de Apoderamientos** → «Apoderamiento para un trámite concreto».
2. Como **Apoderado**, pon la empresa y el NIF que indica el recuadro.
3. Como trámite, elige **IZ860** — «Remisión y consulta de registros de facturación por servicio web» (en IVA). **No IZ862 ni IZ863**: se parecen y la AEAT rechaza los registros.
4. Después QuiroFlow lo acepta en la AEAT y lo confirma aquí. Hasta entonces verás **Pendiente de autorización**; al confirmarlo, **Autorizado**, y los registros empiezan a enviarse en ese momento.

## Usar tu propio certificado

::help-video{clip="settings--verifactu-certificate" caption="Elegir el tipo de certificado y preparar la subida"}
::

Si envías tú, aparece la sección **Certificado**, con su estado (**Válido** o **Requiere atención**). Para subir uno, despliega **Subir un certificado**:

1. En **Tipo**, elige **Representante (FNMT «AC Representación»)** o **Sello de empresa**.
2. En **Archivo (.p12 o .pfx)**, elige el archivo del certificado.
3. Escribe la **Contraseña del certificado**. Se comprueba con el archivo antes de guardarlo y se conserva cifrada; no se vuelve a mostrar.
4. Pulsa **Subir certificado**. Verás «Certificado guardado».

Después ves el certificado guardado con su fecha de **caducidad** y unas comprobaciones: que es de tu empresa, que no ha caducado, que la contraseña guardada lo abre y si la AEAT ya ha aceptado registros enviados con él. Cuando caduque, sube el renovado con **Sustituir el certificado**.

Si QuiroFlow envía por ti, la sección dice «Tus registros se envían con el certificado de QuiroFlow, así que aquí no necesitas uno propio.»

### Si ves el error 4112

La AEAT responde **4112** cuando el certificado no está autorizado para enviar por el NIF de tu empresa. No significa que el certificado esté roto:

- Con **tu propio certificado**: comprueba que es de tu empresa o que su titular está autorizado para representarla.
- Si **envía QuiroFlow**: comprueba que el apoderamiento se dio para el trámite **IZ860** (no IZ862 ni IZ863) al NIF que muestra la página, o que tu documento de representación está confirmado. QuiroFlow también recibe el aviso.

> **Ten en cuenta:** QuiroFlow cumple VeriFactu como sistema de facturación, pero las obligaciones fiscales de tu clínica (qué IVA aplicas, desde cuándo debes enviar) son tuyas. Si tienes dudas, consulta a tu gestoría.
