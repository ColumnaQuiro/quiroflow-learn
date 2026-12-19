---
title: Appointment confirmations and reminders
description: The messages QuiroFlow sends on its own around every appointment, which channel they go out on, how far ahead, and how to see at a glance whether they are ready.
collection: communications
order: 3
---

Whenever an appointment is booked, QuiroFlow can send the patient a **confirmation**, and before the visit, a **reminder**. Both are set up in **Settings › Communication › Messages** and go out on their own: nobody has to remember to send anything. The patient has the appointment in writing and fewer people forget to come.

You need the **Access Settings** and **Communication & Growth** permissions.

## The «What QuiroFlow sends on its own» list

**Messages** opens with one row for every automatic message, grouped as **To patients · appointments**, **To patients · payments and deposits** and **To the team**. Each row tells you, left to right:

- the message name and **when** it goes out (for example, «The day before, at 10:00»);
- which channel it uses: **WhatsApp**, **Email**, **App**, or **Off**;
- whether its WhatsApp template is ready (**Ready**, **Not created: not sent**, **In review at Meta**…);
- a switch, on **Appointment confirmation** and **Appointment reminder**, to turn it on or off.

At the top you see how many have their WhatsApp template ready («3 of 9 with their WhatsApp template ready»). Click a row to open its side panel. Everything saves itself, with a small «Saved» at the bottom right.

WhatsApp templates have their own article: [Connect WhatsApp and choose the templates](/articles/communications/connecting-whatsapp). Team alerts are further down this page.

## Change the reminder's lead time and channels

::help-video{clip="comms--reminder-settings" caption="Reminder two days before, by WhatsApp and by email"}
::

1. Go to **Settings › Communication › Messages** and click the **Appointment reminder** row. Its panel opens.
2. Under **When**, choose how many days ahead it goes out, from **The day before** to **7 days before**. It always goes at 10:00, clinic time, and all of a day's reminders go together.
3. Under **Send by**, tick the channels: **WhatsApp**, **Email** and/or **Patient app**.
4. If you tick **Email**, fill in the **Subject** and the **Message**. The **{ } Field** button inserts details such as the name, the appointment date, the appointment type, the practitioner or the clinic address.
5. Below the panel you see how it reaches the patient: **What Lucía receives by WhatsApp** and **What Lucía receives by email**.

There is no save button: every change is saved straight away (the email body a moment after you stop typing). The switch at the top right of the panel turns the message on or off for the whole clinic.

The **Appointment confirmation** is set up the same way, in its own row: it goes out right after booking, whether the appointment was booked at the desk, online, in the app or through the API; its **When** cannot be changed.

> **Good to know:** the **Patient app** only reaches people who have it installed, so it adds to WhatsApp and email rather than replacing them.

> **Good to know:** to go out by WhatsApp, your number must be connected in **Settings › Connections › Integrations** and the message needs a template approved by Meta. A message without a template («Not created: not sent») does not go out by WhatsApp. If WhatsApp was the only channel ticked, nobody gets it.

> **Good to know:** if you tick **Email**, the subject and message are required. If you leave them empty, the panel warns you and no email is sent.

## Team alerts when something happens

In the **To the team** group there are two rows: **New online booking** and **New lead**. They are not for patients: they tell someone at the clinic when a person books through your booking page or when a lead arrives.

::help-video{clip="settings--team-alerts" caption="Choose who is told when an online booking comes in"}
::

1. Click the **New online booking** row (or **New lead**).
2. Under **Who receives it**, type an **Email** and/or a **WhatsApp** number. Leave a field empty to skip that route.
3. Click outside the field or move to the next one: it saves itself, and the row now reads «To recepcion@… and +34…».

The WhatsApp alert needs its template (`aviso_reserva` and `aviso_lead`), like any other WhatsApp message. In the panel, **Review draft** shows the text QuiroFlow proposes.

> **Good to know:** the lead alert also appears as a summary in **Settings › Acquisition › Leads**, under **Team alert**, with a link that opens this same panel.

## Exceptions per patient

On a patient's record you can change their own messages: the **Confirmation type**, the **Reminder type** and the **Reminder timing** (for example, someone who prefers more notice). A patient marked **Do not contact** receives none of them.

## When the patient replies

If the patient answers the reminder on WhatsApp (for example, «YES» to confirm, or asking to change the time), the reply lands in the [shared inbox](/articles/communications/the-shared-inbox) and QuiroFlow marks the appointment according to the answer. What each status means is in [Appointment statuses explained](/articles/calendar-appointments/appointment-statuses-explained).

## More notices before the appointment

These settings send a single reminder. If you want a second one (for example, one 3 days ahead and another 24 hours ahead), create an automation with the **Hours before the appointment** trigger. See [Automations](/articles/communications/automations).

## Other details the messages use

- **The phone prefix** (the **Default country** applied to a number typed without one) is in **Settings › Patient record › Fields**.
- **The Google review link** used by review requests is in **Settings › Acquisition › Reviews**. See [Reputation and Google reviews](/articles/growth/reputation).
