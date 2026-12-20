---
title: Your own fields
description: Add your own fields to the patient record, clinical or admin, and use them in your templates.
collection: settings
order: 7
---

If you need to keep something about your patients that QuiroFlow doesn't come with (the sport they play, whether they're right- or left-handed, their insurer, what they prefer to be called), create it as a field of your own. There are two sections:

- **Clinical**: on the **Clinical** tab of the record. Only roles with clinical access see it, like visit notes.
- **Admin**: in **Patient details**, for everyone who sees the patient.

Each field also works as a variable in your message and document templates.

It's the **Your own** block of **Settings › Patient record › Fields**, the same page where you choose what's asked when adding a patient (see [Patient fields](/articles/settings/patient-intake-fields)). You need the **Clinic and diary** permission. Everything saves itself.

## Creating a field

::help-video{clip="settings--custom-field" caption="Creating a choice field and asking for it when adding a patient"}
::

1. Under **Your own**, click **New field**. A side panel of the same name opens.
2. Type the **Name** (for example "Sport they play").
3. Choose the **Section**: **Clinical** or **Admin**.
4. Choose the **Type**: **Short text**, **Long text**, **Number**, **Date**, **Yes / no** or **Single choice**. For a single choice, type the **Options** (at least two) with **Add option**; you can drag them to reorder.
5. Under **When adding**, choose whether the front desk sees it when adding a patient: **Hidden**, **Optional** or **Required**.
6. Click **Create field**.

Once the field exists, its row gives you **In messages**: the variable to use it in message and document templates, with **Copy the variable**.

## Reordering, changing and archiving

- Drag a row to change the order the fields appear in on the record.
- Click a row (or the pencil **Edit**) to open its panel and change the name or the options. Rewording an option leaves answers already given as they were.
- In the row's ⋯ menu, **Archive field** takes it off the record, and **Delete field** deletes it completely, but only if no patient has answered it (so nothing is lost).
- Archived fields are under **Archived · N**, at the end of **Your own**: **Restore** puts it back on the record, and **Delete** only appears if nobody answered it.

> **Good to know:** once a field has answers, its type can't be changed and it can only be archived, not deleted.

To use it in a consent form or a report, see [Forms, consents and reports](/articles/patients/patient-documents).
