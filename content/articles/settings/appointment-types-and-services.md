---
title: Appointment types
description: Create what gets booked -- duration, price, colour, which visit it is, online booking, deposit and per-practitioner prices.
collection: settings
order: 6
---

An **appointment type** is what gets booked in your calendar: "First visit", "Adjustment", "Review", "Physiotherapy"… Each has its duration, its price, its colour in the calendar and its own rules for online booking. You manage them in **Settings › Scheduling › Appointment Types**.

You need the **Clinic and diary** permission.

> **Good to know:** **services** (what you charge besides appointments: a report, an insole, a bandage) are no longer here but in **Settings › What you sell › Services**. See [Services](/articles/billing-payments/services).

## The list

The list shows each type with its **Name**, **Duration**, **Price** and whether it's **Online**. You can **search**, and drag a type to change its order: that's the order in the calendar and on online booking, and the first one is what's suggested when creating an appointment. Archived types are under **Archived**, with **Reactivate**.

## Creating an appointment type

::help-video{clip="settings--new-type" caption="Creating an appointment type and choosing its colour"}
::

1. Click **New type**. **New appointment type** opens.
2. Type the **Name**, the **Duration (min)** and the **Price (€)**.
3. If you want to offer it on your booking page right away, switch on **Bookable online from now**.
4. Click **Create and complete**. The type's page opens.

## Each type's page

It has three tabs: **The type**, **Online booking** and **Per practitioner**. Unlike most of Settings, this page **doesn't save itself**: when you change something, an **Unsaved changes** bar appears at the bottom with **Save changes** (and **Discard**). In the header, the **⋯** menu (**Archive or delete**) has **Archive** and **Delete**.

### The type

- **Name**, **Duration** (between 5 and 480 minutes) and **Price** (what's charged when the appointment is closed; 0 if it isn't charged).
- **Concept on the factura**: what the invoice line says. Empty: the name. Applies to new invoices.
- **Colour in the calendar**: a palette (or **Custom**) with a preview of how the appointment looks.
- **Which visit it is**: **Not set**, **First visit**, **First visit (offer)**, **Report / exam findings**, **Revision / check-up**, **Maintenance**, **Adjustment** or **Other**. That's how Statistics, the AI receptionist and automations know which is the first visit, the report or an adjustment.
- **Where it happens**: **At the clinic** or **Online (video call)**: the patient gets a link and joins the video call from their phone or computer; **Waiting room opens** a few minutes before the visit.
- **Patients at a time**: how many patients fit with the same practitioner at the same time (between 1 and 50; empty: one).
- **Group session**: set a number of places (between 2 and 200) to turn the type into a class or a talk. See [Group classes](/articles/calendar-appointments/group-classes).
- **Only for patients under 18** and **Only for patients referred by a patient**: these are for the AI receptionist, which only offers these types in those cases. The booking page asks neither the age nor who referred them, so don't switch them on for online booking.

### Online booking

::help-video{clip="settings--type-online" caption="Opening a type to online booking for new patients only"}
::

1. Switch on **Can be booked online**: the type appears on your booking page and in the patient app. Below you see its **Booking link** to copy (and **More options: where it goes, practitioner, language**).
2. Write a **Description for patients** if you want to help them choose; it shows under the name. **In English and French** translates it for you (**See translations**).
3. Under **Who can book it**, choose **Everyone**, **New patients only** or **Current patients only**. "New" are people who've never had an appointment; it's checked by email and phone when booking.
4. Switch on **The patient does not choose a practitioner** if you'd rather the first free one is assigned (useful for first visits).
5. Under **How far ahead**, set a maximum number of days, or leave empty to use the clinic's (**Settings › For your patients › Online Booking**).
6. Under **When it is offered**, leave **At any free time** or choose **Only at set times** and add the ranges; the team can still book it at any time. With times set, you can give one practitioner different ones.
7. **Times shown per day**: set a number (between 1 and 24) to show only that many slots, spread out; empty shows them all.
8. **Payment when booking** charges by card when booking; under **Deposit** you set how much (if left empty, the full price is charged). It needs Stripe connected: see [Connecting Stripe](/articles/settings/connecting-stripe). You can **Release the time if it is not paid** after some hours, with a WhatsApp reminder first.
9. Click **Save changes**.

> **Good to know:** the deposit can't be more than the price. The rest is charged at the clinic.

### Per practitioner

::help-video{clip="settings--type-per-practitioner" caption="Giving a practitioner their own duration and price"}
::

A table with **Practitioner**, **Duration**, **Price**, **At a time** and **Does it**:

- **Does it**: tick who does this type. Patients are only offered times with those people, on the booking page, in the app, through the API and by the AI receptionist. Someone has to do it.
- If someone takes longer or charges differently, fill in their **Duration of…** and **Price of…** in the table. Empty: it uses the duration and price above. The calendar, online booking, the patient app and the API use them.

> **Good to know:** **Does it** doesn't limit you in the diary: from the calendar you can still book this type with anyone.

## Archiving or deleting a type

In the header's **⋯** menu:

- **Archive**: it stops being offered in the calendar, online booking and pickers, but stays on its appointments, in reports and in billing. You reactivate it from **Archived** in the list.
- **Delete**: only for a type no appointment has used. It's removed entirely with its per-practitioner prices.

> **Good to know:** two active types can't share a name. If you want to reactivate an archived one and another active type has its name, rename one of them first.
