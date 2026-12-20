---
title: Payment methods and Stripe
description: Choose which methods payments are recorded with, see the status of Stripe and GoCardless, and connect Stripe to save cards, charge in instalments and sell online.
collection: settings
order: 8
---

**Settings › Payments & invoices › Payments** brings together how money comes into your clinic: the **payment methods** staff choose when recording a payment (cash, card, Bizum…) and the status of **automatic payments** (Stripe for cards, GoCardless for SEPA direct debit).

The page **shows** those connections but **you don't connect them here**: Stripe and GoCardless are connected in **Settings › Connections › Integrations** ([Integrations](/articles/settings/integrations)).

You need the **Open Settings** and Settings **Billing** permissions (in the role's Settings section).

## Payment methods

::help-video{clip="billing--payment-methods" caption="Adding a payment method and no longer offering another"}
::

**Cash**, **Card**, **Bank transfer**, **Bizum** and **Other** come ready-made. Next to each you see how many times it has been used ("79 payments" or "Not used").

- **Add one**: click **Add method**, type the name (for example "Cheque") and click **Add**.
- **Rename it**: with the pencil on its row.
- **Stop offering it**: turn off its **Offer …** switch. It disappears from payment forms and payments already recorded keep it.
- **Delete it**: only if it has never been used ("Not used"). If it has payments, turn it off instead.

**Credit on account** and **write-off** are tied to the patient's real balance, so they don't appear in this list.

> **Good to know:** recording a payment with **Card** only notes that you took it on your terminal. For QuiroFlow to charge cards for you, you need Stripe.

## Automatic payments: the status of Stripe and GoCardless

::help-video{clip="settings--payments-status" caption="The Stripe status on Payments and the pay-from-the-app switch"}
::

Under **Automatic payments** there is one row per connection:

- **Stripe** (card): its status is **Connected**, **Using API keys** (if you use your own keys) or **Not connected**. When connected, a line says "Card · account … · live mode" or "test mode".
- **GoCardless** (SEPA direct debit for memberships): **Connected**, **Pending verification**, **Verification needed** or **Unavailable**.

The ↗ icon on each row takes you to **Open in Integrations**, where it is connected or changed.

With Stripe connected, the page also shows:

- **Subscriptions you already had in Stripe**, with the **Pair** button, to link a subscription you were already charging from Stripe to a QuiroFlow patient.
- The **Patients pay for their visits from the app** switch, which lets patients pay their visits from the app. It is only offered when Stripe is ready, and not to anyone who has a bono. It saves itself.

## What Stripe gives you

With Stripe connected you can use:

- **Saved cards**: the patient adds a card once, from a link.
- **Bono instalments**: split a bono into scheduled charges.
- **Membership renewals**: charged every period the plan sets.
- Patients paying their receipts online, and selling [gift vouchers](/articles/billing-payments/gift-vouchers).

How it's used for each patient is covered in [Saved card, autopay and online payment](/articles/billing-payments/adding-a-patients-card).

## Connecting Stripe

It is done in **Settings › Connections › Integrations**:

1. On the **Stripe** card ("Card at the desk, when booking online and in the app"), click **Connect**.
2. Follow Stripe's steps: create your account or sign in to the one you already have.
3. Back in QuiroFlow, **Settings › Payments & invoices › Payments** shows "Stripe account connected." and the Stripe row as **Connected**.

There are no API keys to copy and no webhook to set up.

## Testing, using your own keys or disconnecting

On the Stripe card in **Integrations**, the **⋯** menu offers:

- **Test connection**: checks that it works.
- **Use own keys**: if you'd rather not use the one-click connection, paste the **Publishable key**, the **Secret key** and the **Webhook signing secret**. In that case you need to register the webhook address the page shows in your Stripe dashboard, with the events it lists. Whenever you can, use **Connect**.
- **Disconnect**: charge schedules already running stay in Stripe, but QuiroFlow can't charge new cards until you reconnect. Your receipts, payments and facturas don't change.
