---
title: Import your data
description: Bring your patients, appointments, payments, bonos, notes and files into QuiroFlow from PracticeHub, Quirocitas, QuiroHiro or Mindbody, or your patients from a CSV file from any other system.
collection: settings
order: 8
---

If your clinic is coming from another system, you do not have to start from scratch. In **Settings › Data & security › Import** you choose the system you are coming from and QuiroFlow shows its steps as rows: **Patients**, **Appointments**, **Bonos**... Each step first shows a preview of what it is going to write: nothing is written until you confirm.

You need the **Data** permission.

## How the page works

1. Under **Import from**, choose the system: **PracticeHub**, **Quirocitas**, **QuiroHiro**, **Mindbody** or **Another system** (a file with your patients).
2. If the system needs a connection (an **API key** or a **Web sign-in**), it appears as a **Connection** row with a **Connect** button. Click, fill in the details in the right-hand panel and the row becomes **Connected**. Its **⋯** menu has **Change the key** (or **Change the login**) and **Disconnect**; disconnecting changes nothing already imported.
3. At the top you see progress: «2 of 16 steps done» and the **Last sync**.
4. **Next** suggests the step to do. **See what is imported** opens that step in a right-hand panel, with its preview.
5. Finished steps appear under **Done**, showing what is in the old system against what is in QuiroFlow, and a note if they do not match («12 not imported»). The ones left are under **To do**, each with its **Import** button.

Click the name of a finished step, or the open icon on its row, to see it again or import it again. If needed, the button at the top, **Sync everything** (PracticeHub) or **Import everything**, does it all in one go.

> **Good to know:** you can repeat any step safely: records are recognised by their reference in the old system (and patients, failing that, by email), and are not duplicated.

## Import patients from a CSV

::help-video{clip="settings--import-csv" caption="Import patients from a CSV file"}
::

It works for any system that can export its patients to a CSV or Excel (.xlsx) file.

1. Export your patients from your current system.
2. In **Settings › Data & security › Import**, under **Import from**, choose **Another system**.
3. Click **See what is imported** on the **Patients** step. In the panel, drag the file onto the upload area or click **browse for a file**. QuiroFlow tells you how many rows it found.
4. Match each **QuiroFlow field** with the **Column in your file**. QuiroFlow proposes the ones it recognises; correct any that are missing. At least the **Name** is needed.
5. If you want, choose under **Import into clinic** the location they belong to, or a list to add everyone to; and tick **Marketing consent** only if those people agreed to receive marketing from the clinic. Click **Continue**.
6. Check the summary: **Total rows**, **Will import**, **Will be updated** and the ones with no changes or no name, with a sample of the changes to patients that already exist.
7. Click **Import N, update N** (the button says how many are imported and how many updated). When done, a notice tells you how many new patients were imported and how many updated, and the panel offers **View patients** or **Import another file**.

> **Good to know:** if your file has its own identifier for each patient, match it to **Record ID** (optional: it lets you reimport without duplicating). That way you can import the same file again later and QuiroFlow updates patients instead of duplicating them. Without that identifier, it recognises them by email.

## Import from PracticeHub

For clinics coming from PracticeHub, QuiroFlow connects to its API and brings in much more than patients.

### 1. Connect

1. Choose **PracticeHub** under **Import from**. You will see two connections:
   - **API key**: used by almost every step and by **Sync everything**. It is stored once. In PracticeHub, you create it under **Developers → API Keys**.
   - **Web sign-in**: your PracticeHub username and password. Only **Invoice originals** and **Signed forms** need it, because PracticeHub's API does not provide them.
2. Click **Connect** on the key's row, fill in the details and save. If your clinic is already on PracticeHub 2.0, also add the key that starts with phk_.

### 2. The steps

- **Patients** (goes first: everything else is matched to its patient), **Appointment types** and **Appointments**.
- **Bonos** and **Ledger** (the invoices and payments as PracticeHub has them), **Invoice originals**, **Products** and **Direct debits**. Payments first, so each bono knows what is still owed.
- **Treatment notes**, **Care plans**, **Patient logs**, **Sticky notes**, **Form responses** (also creates a document template per form), **Signed forms**, **Exercises** and **Files** (scans, photos and PDFs).
- In the **⋯** menu at the top: **Check the migration** (what arrived and what did not) and **PracticeHub 2.0 care plans (read-only)**.

In each step, open the panel, check the preview and confirm with the import button.

> **Good to know:** if you keep using PracticeHub for a few days while you start with QuiroFlow, run the steps again to bring in what is new.

> **Good to know:** imported appointments carry the PracticeHub practitioner's name. If that name is not yet anyone on your team, link it in **Settings › Clinic › Team**. See [Invite your team](/articles/team-roles/inviting-your-team).

## Quirocitas, QuiroHiro and Mindbody

They work the same way: you choose the system, connect it (Quirocitas and Mindbody with a **Web sign-in**; QuiroHiro with a read-only **API key**) and go through its steps.

- **Quirocitas**: **Read Quirocitas** first makes a copy of every record on the server (it writes nothing) and then **Patients**, **Appointments**, **Clinical history and calls**, **Files and photos**, **Bonos** and **Payments and invoices**. **Import everything** runs them in a row.
- **QuiroHiro**: **Patients**, **Appointments**, **Records and notes** and, only if the clinic charges with QuiroHiro, **Payments and bonos**.
- **Mindbody**: **Patients**, **Appointments**, **Bonos** and **Payments**.

In QuiroHiro and Mindbody, opening a step tells you it «comes with Import everything»: there are no separate steps, everything is brought in a single run.

## Files that arrived without their content

The **Files** page in Settings no longer exists. With PracticeHub, the **Files** step says how many files arrived without content («124 without content»; they show on the record with their name and date but cannot be opened) and its row has the **Fetch N** button to download them, if PracticeHub still has them.

PDFs and images are compressed by themselves, in the background, when an import finishes: there is nothing to do.

## Try before you import

If you have not chosen a system yet, **Try before importing** lets you get to know QuiroFlow with invented patients.

1. Click **Load sample data**. Test patients are created with their appointments, payments and notes; they are marked «Sample», never receive messages and generate no invoices.
2. Whenever you like, click **Delete sample data** and confirm. Whatever you created yourself stays as it is.

Also, the first time you import anything, QuiroFlow deletes the sample data first («The sample data will be deleted first»), so nothing imported is matched to it.
