---
title: Invoicing settings
description: The fiscal details on your facturas, IVA, the numbering of facturas and rectificativas, and what your receipts show and say.
collection: settings
order: 7
---

**Settings › Payments & invoices** has two pages that decide what your documents say: **Invoicing** (facturas: fiscal data, IVA and numbering) and **Receipts** (the proof handed over when you take payment, and the email that sends it). It's worth getting them ready before you charge your first real visit, because a factura already issued keeps the details it was issued with.

You need the **Open Settings** and Settings **Billing** permissions (in the role's Settings section). **Everything saves itself**: there is no save button. Text is saved when you leave the field and you see "Saved" at the bottom right.

> **Good to know:** US clinics have no **Invoicing** or **VeriFactu** pages; their group is called **Payments & superbills**. This guide describes a clinic in Spain.

## Invoicing

### Ready to issue facturas?

At the top of **Settings › Payments & invoices › Invoicing** there is a status line: "Ready to issue facturas" or "<clinic>: missing legal name, NIF or address", and the state of VeriFactu ("VeriFactu off", "in test" or "in production since …"). Only the owner sets up VeriFactu: see [Setting up VeriFactu](/articles/invoices-verifactu/setting-up-verifactu).

### Fiscal data

::help-video{clip="invoices--fiscal-data" caption="Completing the clinic's legal name and NIF"}
::

The legal name, NIF and address your facturas and receipts are issued with. They're required for a factura to be valid.

1. Under **Fiscal data**, click the clinic's row to expand it.
2. Fill in the **Legal name** and **Tax ID**. Without an NIF no factura can be issued.
3. Optionally, write an **Invoice footer**: it is printed at the foot of facturas and receipts.
4. Each field saves itself when you leave it. The address is edited in the location itself: click **Edit it in the location**. The **logo** is also uploaded there, in **Settings › Clinic › Clinics**.

> **Good to know:** the account is a single taxpayer. Facturas for all your clinics are issued with the legal name and NIF of the clinic marked **Issues the facturas** (the first one you created), and only that one edits them. What changes per clinic is the address, the footer and the logo. Only someone who can change the clinics can change this.

### IVA

::help-video{clip="settings--invoicing" caption="Switching facturas to With IVA, seeing the numbering and going back to Exempt"}
::

How your facturas treat IVA. Choose under **Facturas are**:

- **Exempt** (the default): health care by a registered professional is exempt (art. 20.Uno.3 of Ley 37/1992). The factura shows the total as the base and cites the exemption. Under **Reason for the exemption** you pick the ground.
- **With IVA**: prices already include it. The factura splits what was paid into base and cuota, and its total still matches the payment. Set the **IVA rate (%)**, a percentage between 0 and 30.

The change applies to facturas issued from now on; facturas already issued keep the treatment they were issued with. Products always carry their own IVA, whichever you choose. [Services](/articles/billing-payments/services) have no IVA of their own: they follow this rule.

> **Good to know:** which option applies to you is a tax decision for your clinic. If you're not sure, ask your accountant (gestoría) before issuing facturas.

### Numbering

Facturas are numbered PREFIX-YEAR-NUMBER (for example **F-2026-0001**) and start again at 1 every year. There are two series, each with its **Prefix**, its **Next (year)** number and how it **Comes out as**:

- **Facturas**: choose the **Factura prefix** and, if you're continuing your previous system's series, the next number.
- **Rectificativas**: their own prefix, which must differ from the facturas'.

A number can move forward (for example, to carry on where you left off in another program) but **never back**: the earlier numbers are already used. A prefix is 1 to 10 letters or digits. Receipt numbering is on **Receipts**.

### Concept on the factura

At the foot of the page, **Concept on the factura** takes you to **Appointment types** and **Bonos**, with how many have a concept of their own: it is what each factura line says.

At the very end you see the invoicing system (QuiroFlow and its version) with a link to its **responsible declaration**.

## Receipts

**Settings › Payments & invoices › Receipts** is the proof handed over when a visit is paid. **It is not a factura: it does not go to VeriFactu.**

### Receipt numbering

A single series, "INV-" and the number. Under **Numbering › Next receipt** you choose the next one: it can move forward, never back.

### What receipts show

::help-video{clip="invoices--receipt-content" caption="Choosing what appears on the receipt PDF"}
::

What appears on the PDF patients download or are emailed. Switch each item on or off and check the result in the **Preview**:

- **Patient**: **Date of birth**, **National ID / social security number**.
- **Amounts**: **Taxes (IVA, or the exemption)**, **Payments made**, **Outstanding on this receipt**, **Account balance**.
- **Other**: **Practitioner**, **"Your next visit"**, **Logo**.

Facturas always carry what the law requires, whatever this is set to.

### Receipt email

::help-video{clip="settings--receipts" caption="Changing the subject and message of the receipt email"}
::

- **Email the receipt when the visit is paid**: what new patients start with. It can still be changed on each patient.
- The email's **Subject** and **Message**. If you leave the subject empty, "Recibo" and its number are used. In the message you can include the clinic's and the patient's name with the variables `{{clinic_name}}` and `{{patient_name}}`.
