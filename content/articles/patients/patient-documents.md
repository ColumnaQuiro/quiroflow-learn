---
title: Forms, consents and reports
description: Send forms for the patient to fill in and sign on their phone, build your templates, and write clinical reports such as a report for their doctor.
collection: patients
order: 8
---

The record's **Attachments** tab has three sections, one below the other: **Documents** (forms the patient fills in and signs: informed consent, data protection, intake history…), **Clinical reports** (what the clinic writes: a report for their doctor, a certificate of treatment) and **Files** (what you upload; see [Patient files and photos](/articles/patients/patient-files)).

Forms are built once as a template and then sent to each patient as a link. The patient fills them in and signs on their own phone, with no account or password.

## Send a form to a patient

::help-video{clip="patients--send-form" caption="Sending a consent form from the record"}
::

1. On the record, open the **Attachments** tab. The forms are at the top (**Forms sent to the patient**).
2. Click **Send a form** and choose **From template** › the template (for example "Consentimiento informado"), or **Blank document**.
3. The form is created with the patient's details already filled in (name, date of birth, email, address, ID number, occupation, emergency contact, clinic name, today's date and any of your own fields the template uses).
4. Go back to the list with **← Docs**. Each form shows the patient's full link.
5. Share it:
   - **Resend** opens WhatsApp Web with the message "Hi! Please complete this document:" and the link (only if the patient has a phone).
   - **Copy link** copies it to paste wherever you like (email, SMS, chat).
   - **Open** opens it in a new tab, for example so they can fill it in on a waiting-room tablet.

Each form shows **Awaiting patient** until they send it, then **Completed**, with the date it was signed.

> **Good to know:** there are no automatic reminders for forms. Unreturned ones appear under **Overview** › **Needs attention**, with a **Resend** button.

> **Good to know:** forms don't appear in the patient portal or app; they reach the patient only through the link (or at the desk, with the staff app's **Sign at reception** mode; see [Signing at reception](/articles/patient-app/reception-signing)).

## What the patient sees

::help-video{clip="patients--form-patient-side" caption="The patient fills in and signs the form"}
::

The link opens a page with the clinic's name and the form in the patient's language. They answer the questions, sign with a finger in the **Signature** box (with **Clear signature** if they slip) and tap **Submit**. They see **Thank you / This document has been completed.**

For privacy, once completed the link no longer shows the answers, even if someone opens it again.

## Read the answers

In **Attachments** › **Documents**, click the form's **title**: it opens inside QuiroFlow with all the answers and the signature.

> **Good to know:** the **View answers** button on a completed form opens the patient's link, which only shows "Thank you". To read the answers, click the title.

From that view you can also fill the form in on the patient's behalf and click **Mark as completed**. Clicking **✓ Completed** on a completed form reopens it, and the link works again.

If a template question is **linked** to a field on the record (for example the ID number or address), the patient's answer updates their record when they submit. The email is only filled in if the record had none; it never replaces an existing one.

Deleting a form needs the **Delete documents** permission.

## Build the templates

Templates live in **Settings › Clinical content › Docs** (you need the **Communication and Growth** permission). The table lists each template with its **Name**, **Category**, when it **Expires** and its **Languages**; on each row you can **Edit**, **Duplicate** or **Delete**. **Create with AI** prepares a draft (it opens unsaved and must be read in full, especially any legal wording, before you save or send it).

::help-video{clip="patients--doc-template" caption="Building a consent template"}
::

1. Click **New template** (the editor opens full page) and give it a **Name**.
2. Choose a **Category**: **None**, **Data protection** or **Consent**. With a category, **Reports** can list the patients still missing that form.
3. If the consent expires, set **Valid for (months)**. Signed copies about to expire are listed in **Settings › Data & security › Privacy**.
4. Add the content with **Add field**: **Heading**, **Text**, **Short answer**, **Long answer**, **Checkbox**, **Options**, **Number scale**, **Rating**, **Date**, **Signature** and **Drawable image** (upload a diagram, such as a body chart, for the patient to mark where it hurts).
5. On each question you can tick **Required** and, with **Link to**, link it to a field on the record. **Insert field** puts patient details into the text (their name, the date…).
6. Click **Save**. On the right, **As the patient sees it** shows the result as you build it.

At the top of the editor, next to **original**, **Add a language** creates a version in another language: each patient is sent the form in the language on their record when it is translated, and in Spanish otherwise. Questions you add reach every language; translate them on its tab.

> **Good to know:** editing a template only changes what is sent from now on; forms already sent keep their questions. Deleting a template doesn't remove forms already sent, but **Reports** stops counting them in their category.

## Clinical reports: reports and certificates

Clinical reports are documents the clinic writes for the patient or for another professional: a report for their doctor, a certificate of treatment.

::help-video{clip="patients--letter" caption="Writing a clinical report from a template"}
::

1. On the record, open **Attachments** and, in the **Clinical reports** section, click **New report**.
2. Choose **From template** › the template, or **Blank report**.
3. Check the **Title** and the text, which already carries the patient's details. Leave **Print the clinic’s logo** ticked if you want the logo.
4. Click **Save report**.
5. Use **Download** (PDF) or **Print**.

The clinic's name, NIF and address head every report, taken from **Settings › Clinic › Clinics**. Templates are created in **Settings › Clinical content › Clinical reports**; see [Clinical report templates](#clinical-report-templates) below.

> **Good to know:** if the template includes the chief complaint or diagnosis and the person writing the report can't see clinical notes, those are left blank and QuiroFlow says so.

Deleting a report removes it from the record; copies already printed or sent aren't affected.

## Clinical report templates

::help-video{clip="settings--clinical-report-template" caption="Creating a clinical report template with a patient detail"}
::

In **Settings › Clinical content › Clinical reports** (**Communication and Growth** permission), the table shows each template with its **Name**, whether it has a **Logo** (Yes or No) and when it was **Edited**. On each row you can **Edit**, **Duplicate** or **Delete**; reports already written with a deleted template stay on each patient's record.

1. Click **New template**. A full-page editor opens.
2. Type the **Name**.
3. **Print the logo** decides whether the report carries the clinic's logo.
4. In **Template text** write the text, with bold, italic, underline and lists. **Insert a detail** puts in patient data (their name, the date…) that fills itself in when the report is written.
5. On the right, **Preview with a sample patient** shows how it comes out, with the clinic's name, NIF and address at the top.
6. Click **Save** (you'll see **Saved**). If you leave with unsaved changes, it asks you.
