---
title: Activity log
description: Who changed what, who opened each patient's record or files, and who signed in to QuiroFlow -- a log nobody can edit or delete.
collection: security-privacy
order: 2
---

The **Activity log** keeps every change to patients, clinical notes, payments, the team and clinic settings, with who made it; every time someone opens a patient's record or files, or exports data; and every sign-in. It answers «who deleted this appointment?», «who has looked at this patient's record?» or «where did this person sign in from?», and helps with data protection compliance. Nothing that appears in it can be edited or deleted.

Only owners can see it. It is in **Settings › Data & security › Activity log**.

## How it is organised

Entries are grouped by day, newest first: the time, who and what they did («Lucía Pérez moved an appointment from …»). Three tabs separate what you see: **Changes**, **Patient access** and **Sign-ins**. The filters at the top change with the tab. **Show older**, at the end of the list, goes further back.

## Who changed something

::help-video{clip="security--activity-log" caption="See who moved an appointment, the before and after, and who signed in"}
::

1. Open the **Changes** tab.
2. Filter by **Everyone** (choose a person) and by **Area**: **Clinical notes & files**, **Patients**, **Appointments**, **Payments**, **Team & access**, **Clinic settings** or **Imports**. You can also search by **Patient**.
3. Click a row's arrow (**See before and after**) and a panel opens on the right with the **Before and after** of each field that changed. Anything deleted appears **As it was when deleted**, and anything created **As it was created**.

Besides team members, you will see changes made by **Patient (app)**, **QuiroFlow (automatic)** (reminders, automations and other processes) or **Former team member**, for someone who is no longer there.

## Who opened a patient's record

The **Patient access** tab lists, with the time and the person: **opened the record**, **viewed a file**, **downloaded a file**, **downloaded a receipt or factura**, **downloaded the statement** and **exported** (the patient list, the recalls list, a clinical history, a report… with how many rows).

## Who signed in

The **Sign-ins** tab lists **signed in**, **entered the two-factor code**, **turned on** or **removed two-factor login**, **changed their password**, **asked for a password reset** and **changed their email**, with the device and browser («Chrome · Mac»).

> **Good to know:** failed password attempts do not appear here, because they never create a session.

## Export and older entries

- **Export** (top right) downloads the log as a file. The export is itself noted in the log.
- Entries older than a year, and the one each import left for every record it brought in, are kept in files instead of in the log. If there are any, a menu next to **Export** opens the **Archive of older entries**, where you download each file (one entry per line, in JSON).

> **Good to know:** data that looks like passwords or keys is hidden in the log. If a patient is anonymised, the log keeps who did what, but no longer what their record said. See [Data retention and GDPR](/articles/security-privacy/data-retention).
