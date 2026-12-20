---
title: Managing your clinics
description: Add locations and complete each one -- address and contact, opening hours, time zone, fiscal data, logo -- and archive them when they close.
collection: settings
order: 4
---

In QuiroFlow, each place you work from is a **location** (a clinic). Your account starts with the one you created when you signed up and you can add more. Each location has its own hours, closures and holidays, contact details, time zone, rooms and check-in portal. It's all managed in **Settings › Clinic › Clinics**.

You need the **Clinic and diary** permission.

## The list of clinics

Each row shows the location's initials, its name and a line with the address, phone, today's hours (**Closed today**, **No opening hours set**…) and time zone. On the right, a dot says whether **Online booking** is open or closed. Click a row to open its page.

Below you see how many locations you use of those your plan includes (**N of M locations included in your plan**, with **See plans**). During the free trial there is no limit. If your account is a single taxpayer, a note reminds you that invoices carry the first location's details; they're changed in **Invoicing**.

Who works at each location isn't set here but on each person's page, in **Settings › Clinic › Team** (**Schedule** tab, **Clinics**).

## Adding a location

::help-video{clip="settings--add-clinic" caption="Adding a second location and completing its address"}
::

1. Click **Add location**.
2. Type the **Name** (your team sees it in the clinic switcher and patients on online booking) and choose the **Time zone**.
3. Confirm with **Add location**. Its page opens.
4. Complete the **Address**, **Phone** and **Email** (they save themselves).
5. Don't forget the **Hours** (below): a location without hours offers no slots to online booking.

If your plan includes no more locations, you'll see **Your plan has no more locations** with **Go to Subscription**. See [Your subscription](/articles/settings/subscription).

## Each location's page

The page **saves itself**: every change is saved as you make it and you'll see **Saved**. It has two tabs: **The location** and **Hours and calendar**.

### The «The location» tab

- **Name**, **Address**, **Phone**, **Email** and **Country**. The address shows on your invoices and receipts and on online booking. The phone and email are shown to patients when they book and at the foot of confirmation and reminder emails; your templates can use them as **Clinic phone** and **Clinic address**. Leave them empty if you don't want to show them.
- **Invoices and front desk**:
  - **Fiscal details**: legal name and NIF. The whole account is a single taxpayer: every invoice carries the legal name and NIF of the first location you created, whichever location issues it; what changes per location is the address, the footer and the logo. They're edited in **Invoicing**, not here. See [Receipts, invoices and rectifications](/articles/invoices-verifactu/receipts-and-invoices).
  - **Logo**: the clinic's brand logo, or **Use one of its own** for this location. It shows on the location's invoices and receipts.
  - **Check-in portal**: a tablet at the front desk where patients say they've arrived. You switch it on here, per location; with it on, the tablet link appears (**Copy** or **Open**). How it works is in [Checking in](/articles/calendar-appointments/check-in).

### The «Hours and calendar» tab

It also opens with `#horario` at the end of the address. It has three blocks.

::help-video{clip="settings--clinic-hours" caption="Setting the clinic's opening hours"}
::

**Opening hours**

1. Switch on each day you open (for example **Open on Monday**) and set the opening and closing time.
2. To close at midday, add a second range with the add-range button and set the afternoon one.

These are the default hours: used by the calendar, by online booking when the patient picks "any practitioner", by the API and by every practitioner without their own hours. Below, QuiroFlow tells you how many practitioners at that location have their own hours (with **See in Team**); theirs apply, not these. See [A practitioner's working hours](/articles/team-roles/practitioner-working-hours).

**Holidays and closures**

The whole days when the location is closed (holidays, the clinic's own breaks) are explained in [Holidays and closures](/articles/settings/holidays-and-closures).

**Calendar**

- **Time zone**: decides the times online booking offers and the time shown in confirmation and reminder emails. Changing it doesn't move any appointment: each keeps its exact moment.
- **Calendar slot**: how often the grid is divided (5, 10, 15, 20, 30 or 60 minutes). With 15 min you'll see 9:00, 9:15, 9:30… It doesn't change how long an appointment lasts: appointment types decide that.

## Archiving or deleting a location

In the location's header, the **⋯** menu (**More actions: archive or delete**) has two options:

- **Archive**: for a location you no longer use. It leaves the clinic switcher, the calendar and online booking, but its appointments, patients and invoices are kept, and you can reactivate it whenever you like: in the list, **Archived (N)** shows them with **Reactivate**.
- **Delete**: only for a location with no appointments at all, such as one made by mistake. You're asked to type the location's name to confirm. It's removed entirely with its rooms and closures; its patients stay, with no location assigned.

> **Good to know:** if the location has appointments from today on, move them to another location or cancel them before archiving, so no patient is left with an appointment at a closed location. You can't archive your only active location, nor delete the location whose fiscal details are on the invoices.
