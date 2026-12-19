---
title: Lead settings and Facebook ads
description: How contacts move through the funnel, how much each is worth, who is told when one arrives and where your Facebook and Instagram ads are connected.
collection: growth
order: 3
---

In **Settings › Acquisition › Leads** you decide how requests move through Growth › Contacts, how much each is worth, and see at a glance where they come from. The page saves itself: every change is stored straight away, with a small «Saved» at the bottom right.

You need Growth and the **Access Settings** and **Communication & Growth** permissions.

## Where they come from

At the top, **Where they come from** lists the three Meta connections that bring in leads or measure your ads, with their status: **Connected**, **Check** (something stopped working) or **Not connected**.

- **Meta forms**: every form on your Facebook and Instagram ads reaches QuiroFlow in seconds and starts your new-lead automations.
- **Meta Ads spend**: Growth reads what you spend on ads each month, so cost per lead and per new patient fill in by themselves. It is read-only: it creates no ads and spends no money.
- **Conversions API**: tells Meta which leads booked, attended and became patients, so your ads look for more people like them. It is sent every 15 minutes, with email and phone encrypted.

Here you only see whether they are there. **They are connected in Settings › Connections › Integrations**: the icon on the right of each row (**Connect in Integrations** or **Open in Integrations**) takes you straight to its panel.

### Connect the ad forms

1. In **Leads**, click the icon on the **Meta forms** row; **Integrations** opens with its panel.
2. Click **Connect**, sign in with Meta and choose the Facebook page where you publish your ads.
3. The page appears with its **Last lead** (or «No lead has arrived since it was connected»).

Every form submitted lands in **Contacts** and starts your **New lead** automations (for example, the **Ad lead** template, which replies within minutes). If you have several pages, use **Connect another Page**.

- **Fetch missed leads** checks Facebook for any missing form (for example, from when the connection was down) and adds the ones that are missing.
- **Disconnect** stops receiving forms from that page.

> **Good to know:** the **Sending the form is consent to marketing** tick makes submitting the form count as consent for marketing messages, on forms that do not have their own tick. Turn it on only if your form's privacy text says so.

## The funnel

::help-video{clip="growth--lead-settings" caption="Convert automatically after two visits, set a default value and reach the team alert"}
::

**The funnel** shows the numbered stages and whether each moves on its own (**Automatic**) or **By hand**:

1. **New**: when the request arrives. Automatic.
2. **Contacted**: someone has spoken to them. By hand.
3. **Qualified**: worth a first visit. By hand.
4. **Booked**: an appointment is booked for them, however it was made. It is matched by email or phone. Automatic.
5. **Attended**: checked in, or the visit completed. Automatic.
6. **Converted**: by hand, unless you turn on **Convert automatically**.

The small «i» on each stage explains it. Leads only move forward, never out of **Lost**, and only appointments from the day they arrived or later count. **Lost** is set by hand, from any step.

To have them move to **Converted** on their own:

1. Turn on the switch on the **Converted** row (**Convert automatically**).
2. Type after how many visits («After 2 visits of…», between 1 and 50) and choose which appointment type, or «any appointment type».

It saves itself.

## Default value

The **Default value** (in euros, or empty) is used for contacts with no value of their own: it counts in the board total and in the attributed revenue on the Overview. Leads that come from a Meta form never bring a value of their own. A value you set on a specific lead always wins.

## Team alert

The **Team alert** row tells you who is told when a lead arrives («When a lead arrives · by email to… and by WhatsApp to…», or «Nobody is told yet»). Who receives it is not changed here but in **Settings › Communication › Messages**, next to the online-booking alert: the icon on the right opens the **New lead** panel directly. See [Appointment confirmations and reminders](/articles/communications/confirmations-and-reminders). The immediate reply to the lead is sent by automations; this alert is for the team.

> **Good to know:** if that number has not written to the clinic in the last 24 hours, WhatsApp only delivers the `aviso_lead` template, which you choose in the same panel.
