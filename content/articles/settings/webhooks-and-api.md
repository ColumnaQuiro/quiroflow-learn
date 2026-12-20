---
title: API and webhooks
description: Connect QuiroFlow with other programs -- API tokens with limited permissions, and webhooks that tell another system when something changes.
collection: settings
order: 9
---

If you use other tools (a booking widget on your website, an ad form, n8n or Zapier, your own scripts), you can connect them with QuiroFlow in two ways:

- **API & tokens**: another program **asks** QuiroFlow (reads patients, books appointments…) with a token that can only do what you allow.
- **Webhooks**: QuiroFlow **tells** another program as soon as something happens (a new patient, an appointment created, a receipt paid).

Both pages are in **Settings › Developers** (tabs **API & tokens** and **Webhooks**) and need the **Developer API** permission. The full technical documentation (in English) opens from the **Documentation** button on **API & tokens**.

> **Good to know:** during the free trial the API is not available: the **New token** button appears disabled until you subscribe.

## Create an API token

::help-video{clip="settings--api-token" caption="Create an API token with limited permissions"}
::

1. Go to **Settings › Developers › API & tokens** and click **New token**. A panel opens on the right.
2. Give it a **Name** that says what it is for (for example, «Booking widget»).
3. Choose when it **Expires**: **Never**, **In 30 days**, **In 90 days** or **In a year**.
4. Under **What it can do**, tick only what the integration needs (a token that cannot read receipts cannot leak them):
   - **Read patients and their contact details**
   - **Create and update patients**
   - **Read appointments and availability**
   - **Book, reschedule and cancel appointments**
   - **Read clinics, practitioners, appointment types and services**
   - **Read invoices and payments**
   - **Create leads from an external form or ad platform**
   - **Send WhatsApp messages as the clinic**
   - **Forward incoming WhatsApp webhooks to this clinic**
5. If you want, fill in **Who built it (optional)**: the **Integration name** and the **Developer contact**.
6. Click **Create token**. At least one thing must be ticked: a token with no permissions cannot call anything.
7. You will see **Copy the token now; it is not shown again.** Click the **Copy** icon, paste it into the other tool and click **Done**.

> **Good to know:** treat the token like a password: whoever has it can read and write the data you have allowed, without signing in. Create one per integration, so each can be revoked separately.

In the **Tokens** list you see, for each one, its **Name** (with the start of the token and who built it), what it **Can** do, its **Last used** and when it **Expires** (or **Expired**).

## Rotate or revoke a token

Each row's **⋯** menu (**Rotate or revoke**) has two actions:

- **Rotate**: makes a new token with the same name and permissions and shows it to you once. Click **Make the new token**. First you choose what happens to **The old token**: **Stop the old one now**, or **Keep the old one** for 1 hour, 24 hours or 7 days, so you have time to put the new one in the integration without cutting anything off.
- **Revoke**: click **Revoke token** and confirm. Anything using it stops working at once, and it cannot be turned back on: you would have to make a new one.

## See the API activity

**Recent requests** shows the calls made with your clinic's tokens, newest first: when, the request, the result (a code; errors are marked) and the token. Click a row for the detail: the error message, how long it took and the **Request id** (give it if you ask about one).

- Filter by **Token** or tick **Errors only**.
- The **Refresh** icon brings the latest; **Show older requests** goes further back; **Export CSV** downloads the list.

It is the first thing to look at when an integration «does not work».

## Add a webhook

::help-video{clip="settings--webhook" caption="Add a webhook that fires when an appointment is created"}
::

1. Go to **Settings › Developers › Webhooks** and click **Add endpoint**. A panel opens on the right.
2. Under **Address**, paste the full address the other tool gave you (it must start with https://).
3. Under **Send when**, tick the events it is interested in:
   - **Patients**: **created**, **changed**, **deleted**
   - **Appointments**: **created**, **changed**, **deleted**, **arrived** (check-in)
   - **Receipts**: **paid**
4. Click **Add endpoint**.

From then on, QuiroFlow sends a notice (a POST) to that address every time one of those events happens. The endpoint appears in the list. Open it (click the row) to see its **Signing secret**.

## Manage a webhook

Each endpoint is a row with its address, the events it sends and when it was **Last sent**.

- The row's switch pauses or resumes the notices without deleting anything.
- Click the row (or **⋯ › Open**) to open its panel: there you change the **Address** and the events under **Send when**.
- **Signing secret**: **Show**, **Hide** or **Copy**. Whoever programs the integration needs it to check that the notices really come from QuiroFlow: every POST carries `X-QuiroFlow-Event` and `X-QuiroFlow-Signature`, an HMAC-SHA256 of the body with that secret, in hex.
- **What was sent**: the log of what has been sent and what the other tool answered.
- **Delete endpoint** (in the panel or the row's **⋯** menu) removes it; its log is deleted with it.
