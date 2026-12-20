---
title: Integrations
description: Every connection between QuiroFlow and other services on one page -- WhatsApp, Instagram and Messenger, Stripe, Meta's forms and ad spend, and Google -- with its status and what to do if something fails.
collection: settings
order: 2
---

**Settings › Connections › Integrations** gathers the services QuiroFlow connects to into one list. Each connection is made and managed here. You'll see the rows your clinic can use: the others don't appear.

You need the **Billing** permission (for payments) or **Communication and Growth** (for messaging and lead capture); each row is shown only to people who have the permission it needs.

::help-video{clip="settings--integrations" caption="The Integrations page: each connection with its status"}
::

## How to read a row

Each row has the service's logo, its name and a line: what it does or, once connected, the connected account. On the right:

- **Connect** if it isn't connected yet.
- A **status** if it is: a dot with **Connected** or **Check**, or a label such as **Incomplete**, **Receiving only**, **Expires soon** or **Verification needed**.
- A button to fix it when something fails: **Reconnect**, **Finish**, **See why**, **Choose listing**, **Verify** or **Open**.
- The **⋯** menu with the rest of that connection's actions.

## Messaging

- **WhatsApp**: confirmations, reminders and conversations in the Inbox. **Connect** opens the **Connect WhatsApp** panel: choose **I use this number in the WhatsApp Business app** or **A number for QuiroFlow only** and click **Connect with Meta**. The **⋯** menu has **Reconnect**, **Set up by hand**, **Messages and templates** (takes you to [Communication › Messages](/articles/communications/confirmations-and-reminders)) and **Disconnect**. The whole process is in [Connecting WhatsApp](/articles/communications/connecting-whatsapp).
- **Instagram & Messenger**: Instagram and Facebook Page messages, answered from the Inbox. **⋯**: **Reconnect** and **Disconnect**. If it says **Receiving only**, messages arrive but can't be answered from QuiroFlow: **Reconnect**. See [Instagram, Messenger and website chat](/articles/communications/instagram-messenger-web-chat).

## Payments

- **Stripe**: card payments (online booking, deposits, payment links). The **⋯** menu has **Test connection**, **Use own API keys** and **Disconnect**. See [Connecting Stripe](/articles/settings/connecting-stripe).
- **GoCardless**: direct debits. Only shown if your installation offers it. **⋯**: **Test connection**, **Use own API keys**, **Match direct debits** (if you're coming from another program) and **Disconnect**.

## Leads and reviews

- **Meta forms**: every form filled in on your ads arrives as a lead. **⋯**: **Pages and forms**. See [Lead settings and Facebook ads](/articles/growth/lead-settings).
- **Meta Ads**: what your campaigns spend, each day in Growth. **Connect** opens a panel that says it plainly: read only, nothing here can create ads or spend money. **⋯**: **Ad account** (to choose this clinic's).
- **Meta Conversions API**: tells Meta which leads became patients. **⋯**: **Pixel and token**.
- **Google Business Profile**: your listing's reviews. Only shown with the Growth add-on and when it's set up. **⋯**: **Reviews, in Reputation**. See [Reputation](/articles/growth/reputation).

> **Good to know:** a connection isn't the same as its settings. Here you only connect, check and disconnect; what each service does afterwards (which messages go out, which templates, how you charge) is decided on its own Settings page. The [Settings map](/articles/settings/settings-overview) tells you where.

> **Good to know:** disconnecting a service stops whatever depended on it (for example WhatsApp reminders or online-booking card payments) until you connect it again.
