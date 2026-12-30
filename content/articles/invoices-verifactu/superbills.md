---
title: Superbills (US clinics)
description: "For clinics in the United States: what to set up in Settings so each visit can be handed over as a superbill and the patient can claim from their insurance."
collection: invoices-verifactu
order: 5
---

> **This applies to clinics in the United States only.** The **Superbills** page only appears on accounts for US clinics. If your clinic is in Spain you won't see it; you have **Invoicing** and **VeriFactu** instead ([Invoicing settings](/articles/settings/billing-configuration) and [Setting up VeriFactu](/articles/invoices-verifactu/setting-up-verifactu)).

A **superbill** is the itemized statement a patient sends to their insurance to be reimbursed. Each visit is listed with its CPT code, the diagnosis codes and the practitioner's NPI. In a US clinic the Settings group is called **Payments & superbills** and contains **Payments**, **Receipts**, **Superbills** and **Third parties** (there is no **Invoicing** or **VeriFactu**).

You need the **Open Settings** and Settings **Billing** permissions (in the role's Settings section). On **Settings › Payments & superbills › Superbills** everything **saves itself**: each field when you leave it.

## What you set up

::help-video{clip="settings--superbills" caption="Adding a practitioner's credentials and NPI, and the adult diagnosis codes"}
::

- **Clinic**: for each clinic, the **Name on the statement**, the **Tax ID (EIN)**, the **Group NPI** (optional: leave it empty if you bill under each practitioner's own NPI) and the **Place of service**, the code insurers use for where visits happen: **11 · Office**, **02 · Telehealth**, **10 · Telehealth at home** or **12 · Home**. The address comes from the clinic: if it is missing, add it in **Settings › Clinic › Clinics**.
- **Practitioners**: a superbill names the practitioner who saw the patient. For each one, their **Credentials** and **NPI (individual)**, ten digits. If there are none, mark someone as a practitioner in **Settings › Clinic › Team**.
- **Codes by appointment type**: for each appointment type, the **CPT code** (five characters, like 98941), the **Units** and the **Price**. They are printed on each line of the superbill. Leave the code empty for anything insurance doesn't reimburse: it is left off.
- **Diagnosis codes (ICD-10)**: what a superbill starts with when the patient has none of their own, for **Adults** and for **Children (under 18)**. They can be changed on each superbill and saved for the patient.
- **After each visit**: the **Attach the visit's superbill to the receipt email** switch sends it with the receipt when the visit is paid, to patients who get their receipts by email (**Settings › Payments & superbills › Receipts**).

> **Good to know:** this page only stores the details superbills are filled in with. It doesn't store any superbill or its amounts.
