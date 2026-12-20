---
title: Changes and cancellations
description: The fees for rescheduling, cancelling or missing a visit, and the reasons chosen when moving an appointment.
collection: settings
order: 7
---

**Settings › Scheduling › Changes & cancellations** decides what a patient can be charged when a visit changes and which reasons the team gives when moving one. You set it once and rarely touch it again. You need the clinic-configuration permission.

## Fees for changes and cancellations

::help-video{clip="calendar--policies-fees" caption="Turning on the reschedule fee and adding a reason"}
::

The **Fees** section has three fees. Each has a switch and an amount; switched off it reads **Not offered**.

- **Reschedule**: offered when moving an appointment by dragging it or with **Move…**, in the **Change appointment date** dialog.
- **Cancellation**: offered when cancelling, to add it to the patient's balance or charge it to their saved card.
- **Missed appointment**: offered when marking an appointment as **No show**.

Turn on the fee you want and type the amount in euros. It saves itself (**Saved**).

Fees are "offered, never charged automatically": each time, whoever moves, cancels or marks the appointment decides whether to apply it. How it looks when you do is in [Moving and cancelling appointments](/articles/calendar-appointments/moving-and-cancelling).

**Ask for a card at online booking** makes the patient save a card on Stripe's page right after booking online (nothing is charged), so these fees can be charged to them. The booking page warns them before they book. It needs online payments set up in **Settings › Payments & invoices › Payments**: see [Connecting Stripe](/articles/settings/connecting-stripe).

> **Good to know:** the reschedule fee is only offered when dragging or using **Move…**. If you change the time with **Change** in the appointment's panel, it isn't offered.

## Reschedule reasons

On the same page, **Reschedule reasons** is the list of reasons chosen when moving an appointment (for example "Patient request" or "Practitioner off sick").

1. Type the reason in "Add a reason, e.g. Practitioner off sick" and click **Add reason**.
2. Each reason shows how many times it's been used. You can rename or delete it (**Delete reason**).

When you delete a reason, appointments already moved with it keep the change; they simply end up with no reason.

## Other settings that shape the calendar

- Opening hours, time zone, calendar slot and public holidays are set per clinic: see [Managing clinics](/articles/settings/managing-clinics) and [Holidays and closures](/articles/settings/holidays-and-closures).
- Rooms, the calendar's columns: [Rooms](/articles/settings/rooms).
- Each practitioner's hours: [Practitioner working hours](/articles/team-roles/practitioner-working-hours).
- Appointment types, their lengths, prices and group classes: [Appointment types](/articles/settings/appointment-types-and-services).
- When a slot is offered to the waitlist: [The waitlist](/articles/calendar-appointments/waitlist).
