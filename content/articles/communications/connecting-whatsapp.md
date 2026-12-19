---
title: Connect WhatsApp and choose the templates
description: Connect your clinic's WhatsApp Business number from Integrations and choose which Meta-approved template each automatic message uses from Messages.
collection: communications
order: 1
---

QuiroFlow sends and receives WhatsApp messages from your clinic's own number. You connect it once in **Settings › Connections › Integrations** and from then on confirmations, reminders, automations and the replies in the **Inbox** go out from that number. Which Meta-approved template each automatic message uses is chosen in **Settings › Communication › Messages**.

You need the **Access Settings** and **Communication & Growth** permissions.

## Connect your number

The connection (WhatsApp, and also Instagram and Messenger) lives in **Integrations**, which groups everything that connects to an outside service. For the rest of that page, see [Integrations](/articles/settings/integrations).

1. Go to **Settings › Connections › Integrations** and click **Connect** on the **WhatsApp** row.
2. Choose **Which number will you connect?**:
   - **I use this number in the WhatsApp Business app**: you keep using the app on your phone; QuiroFlow sends reminders and replies with the same number, and what you write from the phone shows up in the Inbox.
   - **A number only for QuiroFlow**: a new number, or one you will stop using in the app. It will stop working in the WhatsApp app.
3. Click **Connect with Meta**. A Meta window opens: sign in, choose your business and the WhatsApp Business number you want to use.
4. When you come back you will see «WhatsApp connected.» and the row shows your number as **Connected**.

There is nothing to copy: no Meta app, no tokens. If Meta ever withdraws access, open the **⋯** menu on the row and click **Reconnect**: you choose the same number and nothing is lost (conversations, templates and settings stay).

> **Good to know:** if you share the number with the WhatsApp Business app on your phone, open the app at least every two weeks: otherwise Meta disconnects the number.

> **Good to know:** if your clinic already has its own Meta app, the **⋯** menu on the row has **Set up by hand**: fill in **Phone number ID**, **WhatsApp Business account ID**, **Access token** and **Meta app secret**. On that route the secret is required: without it, patient replies and delivery status are ignored. The row shows **Incomplete** if anything is missing.

From **Messages** (in the header, next to «WhatsApp connected · +34…») and from the row's **⋯** menu, **Messages and templates** takes you from one page to the other.

## Choose which template each message uses

WhatsApp only lets a business start a conversation with a template Meta has approved. That is why each automatic message has its own. In **Settings › Communication › Messages**, the **What QuiroFlow sends on its own** list shows on each row how its template is doing:

- **Ready**: approved by Meta and chosen. It goes out.
- **Not created: not sent**: it does not exist yet in your Meta account.
- **In Meta, not chosen: not sent**: one with QuiroFlow's name exists, but the message does not use it.
- **In review at Meta**: Meta is reviewing it; usually takes minutes.
- **Rejected by Meta**: you can fix it and resubmit.
- **Does not go by WhatsApp**: that message does not have WhatsApp ticked.

### Create QuiroFlow's templates

QuiroFlow proposes a text for each message. When some are missing, the **Send N to Meta** button (or **Send 1 to Meta**) appears at the top: it sends them all for review at once. They start being used as soon as Meta approves them, normally within minutes. To check the text first, open the row and click **Review draft**.

### Use another template

::help-video{clip="comms--whatsapp-templates" caption="Choose which Meta template the review message uses"}
::

1. Click the message row (for example, **Review**). In the panel, **WhatsApp template** says how it is doing and which one it uses.
2. Click **Use another** and choose from the templates you already have approved under **Template**. Below you see **What Lucía receives by WhatsApp**.
3. It saves itself. **Edit** (or **Review and resubmit**, if Meta rejected it) opens the template so you can correct it; Meta reviews it again.

On **Appointment confirmation** and **Appointment reminder**, the panel also lets you decide **what goes in each blank** of the template (name, date, practitioner…), and choose another template **for patients of another language**.

> **Good to know:** if you have the same template approved in several languages, each patient receives it in theirs (the preferred language on their record).

## Your own templates

Below the list, **Your WhatsApp templates** gathers the ones used by automations, campaigns and the messages you send from a conversation.

::help-video{clip="comms--own-templates" caption="Search for a template and filter the ones not in use"}
::

- The search box (**Search by name or text**) and the **All**, **Need something** and **Unused** tabs help you find one.
- Each row shows its category (**Marketing**, **Service** or **Authentication**), where it is used («used in 2 automations») and its status: **Approved**, **In review at Meta**, **Paused by Meta** or **Rejected by Meta**.
- **New template** creates one and sends it to Meta; each row's menu lets you **Edit** and **Delete**. A template still used by a message cannot be deleted: choose another one there first.

> **Good to know:** Meta reviews each template (from a few minutes to a day) and, after you delete one, may not let you reuse the same name for up to 30 days.

## The 24-hour rule

When a patient writes to you, you have 24 hours to answer with free text from the Inbox. After that, WhatsApp only lets you send an approved template. The Inbox warns you and offers **Send template**; it is explained in [The shared inbox](/articles/communications/the-shared-inbox).

## More connections with Meta

Instagram, Facebook Messenger, Meta Ads spend and ad forms are also connected in **Integrations**: see [Instagram, Messenger and your website chat](/articles/communications/instagram-messenger-web-chat) and [Lead settings](/articles/growth/lead-settings).
