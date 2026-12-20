---
title: Setting up VeriFactu
description: Choose when your facturas are sent to the AEAT, who sends them and with which certificate.
collection: invoices-verifactu
order: 3
---

VeriFactu is the AEAT's system under which every factura is recorded, chained to the one before it and sent to the Spanish tax agency. In QuiroFlow, every factura your clinic issues is already recorded and chained from day one. In **Settings › Payments & invoices › VeriFactu** you decide three things: whether those records go to the AEAT (to its test service or the real one), **who sends them** (QuiroFlow on your behalf, or you with your own certificate) and, if you send them yourself, with which certificate.

Only the account's owner sees this page. **VeriFactu is included in your subscription at no extra cost.**

## Before you start

- Fill in your clinic's legal name and NIF under **Settings › Payments & invoices › Invoicing › Fiscal data**. Without an NIF nothing is sent: the page says so with "the clinic has no NIF in Invoicing › Fiscal data". See [Invoicing settings](/articles/settings/billing-configuration). The **Company** row on this page shows the legal name and NIF and takes you to that data.
- Check with your accountant (gestoría) from which date you need to move to the real service.

## Reading the status

At the top there's a box with the current status: **VeriFactu is off**, **Nothing is being sent yet** (with the reason), **Document in review**, **Sending to the AEAT’s test service** or **Sending to the AEAT**. When something is missing that only you can do, the box carries a button, for example **Sign the document**.

Below it the activity is summarised: how many records are waiting (with a link to **See in Reports › Facturas**), how many were refused 10 or more times, and the **Last answer from the AEAT** (**Accepted**, **Accepted with warnings**, **Refused**, **AEAT internal error** or **Not reached**).

## Choosing the sending mode

::help-video{clip="invoices--verifactu-mode" caption="Switching VeriFactu to Test only"}
::

1. Go to **Settings › Payments & invoices › VeriFactu**.
2. Under **Sending to the AEAT**, choose the **Sending mode**:
   - **Off**: nothing is sent. Facturas are still recorded and chained, so switching on later sends the whole history.
   - **Test only**: the AEAT's test service. Nothing counts fiscally; use it to check the set-up works.
   - **Live from a date**: test until that day, then the real service. From midnight (Madrid time) that day, the first factura starts the real chain.
3. If you choose live, set the date under **Live from**.
4. Click **Save** (the button appears when you change something). Going live asks you to confirm ("Go live on …?"), because once the first real factura has gone **the date cannot change and VeriFactu cannot be switched off**: the page reminds you with "Live since …, the date is fixed and VeriFactu stays on".

## Choosing who sends

::help-video{clip="invoices--verifactu-who-sends" caption="Choosing that QuiroFlow sends for you and signing the representation document"}
::

Records always name your company as the issuer. **Who sends** only decides whose certificate sends them to the AEAT. A badge tells you whether it is **Waiting for authorisation** or **Authorised**. The options:

- **QuiroFlow sends for you** (Recommended): you sign a document once and need no certificate.
- **QuiroFlow sends for you, with an AEAT authorisation**: the authorisation you gave QuiroFlow in the AEAT's online office (apoderamiento **IZ860**). This option **is only offered to clinics that already have it**.
- **Your own certificate**: you upload it here and the clinic sends. You renew it when it expires.

Pick one and click **Save**.

### If you choose "QuiroFlow sends for you"

The **Representation document** row appears: it is the AEAT's official model (Anexo I, BOE-A-2024-27600), filled in for you to sign. Its text can't be changed. Click **Sign the document** and, in the window:

1. **Check the details**: they come from Fiscal data. If something is wrong, change it there. You see the clinic, the fiscal address, on behalf of whom and **Who signs (legal representative)** with **Their NIF**.
2. **Sign it**: click **Download PDF** and sign it with your certificate, for example with AutoFirma, or print it and sign by hand. Signed with the company's certificate it needs no stamp.
3. **Upload it**: attach the **Signed document (PDF)** and the **ID card of the person who signs**, both sides (PDF or photo).
4. Click **Send**. You'll see "Sent for review".

QuiroFlow reviews it within one working day. Meanwhile your facturas are still recorded and everything pending is sent once it is confirmed. If QuiroFlow sends it back, the window tells you why. With **Replace** you upload another document, but it then goes back for review and nothing is sent for you until it is confirmed again.

> **Good to know:** nothing is sent for your clinic until QuiroFlow has confirmed your authorisation. Until then the status says "QuiroFlow has not confirmed your authorisation yet". "I agree" on screen is not a signature: the document must really be signed.

### If you already have the IZ860 apoderamiento

The page shows a **What to do at the AEAT** box with the exact details. In short:

1. Your company's legal representative, with their certificate, opens the AEAT's online office → **Registro de Apoderamientos** → "Apoderamiento para un trámite concreto".
2. As the **Authorised party (apoderado)**, enter the company and NIF shown in that box.
3. As the procedure, choose **IZ860** — "Remisión y consulta de registros de facturación por servicio web" (listed under IVA). **Not IZ862 or IZ863**: they look alike, but the AEAT refuses the records.
4. QuiroFlow then accepts it at the AEAT and confirms it here. Until then you'll see **Waiting for authorisation**; once confirmed, **Authorised**, and records start going at that moment.

## Using your own certificate

::help-video{clip="settings--verifactu-certificate" caption="Choosing the certificate type and getting ready to upload"}
::

If you send yourself, the **Certificate** section appears, with its status (**Valid** or **Needs attention**). To upload one, expand **Upload a certificate**:

1. Under **Type**, choose **Representative (FNMT “AC Representación”)** or **Company seal**.
2. Under **File (.p12 or .pfx)**, pick the certificate file.
3. Enter the **Certificate password**. It is checked against the file before it is stored, then kept encrypted; it is never shown again.
4. Click **Upload certificate**. You'll see "Certificate saved".

You then see the certificate on file with its **expiry** date and a few checks: that it belongs to your company, that it is still valid, that the stored password opens it, and whether the AEAT has already accepted records sent with it. When it expires, upload the renewed one with **Replace the certificate**.

If QuiroFlow sends for you, the section says "Your records are sent with QuiroFlow’s certificate, so you do not need one of your own here."

### If you see error 4112

The AEAT answers **4112** when the certificate isn't authorised to send for your company's NIF. It does not mean the certificate is broken:

- With **your own certificate**: check that it belongs to your company, or that its holder is authorised to represent it.
- If **QuiroFlow sends**: check that the apoderamiento was granted for procedure **IZ860** (not IZ862 or IZ863) to the NIF the page shows, or that your representation document is confirmed. QuiroFlow is alerted as well.

> **Good to know:** QuiroFlow meets VeriFactu as an invoicing system, but your clinic's tax obligations (which IVA you apply, from when you are required to send) are yours. If in doubt, ask your accountant (gestoría).
