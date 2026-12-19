---
title: Gift vouchers
description: Sell gift vouchers on your public page, paid by card, and redeem them at the clinic or when booking online.
collection: billing-payments
order: 8
---

With gift vouchers, anyone can buy an amount, a service or a bono on your public page to give to someone else. They're paid by card through your Stripe and arrive by email with a code. The person who receives it redeems it when booking online or at the clinic, from their **Money** tab.

To sell them online you need Stripe connected: it is connected in **Settings › Connections › Integrations**, and **Settings › Payments & invoices › Payments** shows its status ([Payment methods and Stripe](/articles/settings/connecting-stripe)). If it isn't connected, the gift vouchers page tells you ("Connect Stripe to sell them online: they are paid by card.") with a **Connect Stripe** button.

## Setting up gift vouchers

::help-video{clip="billing--gift-settings" caption="Opening online gift voucher sales and choosing what is sold"}
::

The **Settings › What you sell › Gift vouchers** page has two tabs, **Settings** and **Sold**. At the top you see the link to your gift page, with buttons to **Copy the link** and **Open the gift page**. Every change on **Settings** saves itself: you see "Saved" at the bottom.

1. On **Settings**, the status box says **Online sales closed** or **Online sales open**. Click **Enable** to open it (and **Close** to close it). With Stripe not connected, you see **Connect Stripe** instead of **Enable**.
2. Under **Amounts**, add the amounts that can be given: type one next to **Add an amount** and click **Add**; ✕ removes one. With **Another amount** turned on, the buyer can choose a free amount from 20 to 300 €.
3. Under **Services and bonos**, turn on the appointment types and bonos that can be given. Six are shown; click **See all N** to see them all. An appointment type with no price can't be given.
4. Under **Validity**, choose in **Expires after** how many months it lasts (6, 12, 18 or 24).

When redeemed, an amount or a service becomes credit on the patient's account (a service, for its price), and a bono becomes that bono.

> **Good to know:** the factura is issued **when the voucher is redeemed**, not when it is bought: as an amount on account, or as the bono it becomes. Check with your accountant (gestoría) that this suits a voucher for one particular service.

## What the buyer sees

On your gift page, the buyer:

1. Chooses an amount, or a service or bono.
2. Enters who it's for, who it's from and, optionally, a message.
3. Chooses how it arrives: by email to the recipient (with their email and, optionally, a delivery date) or to themselves, to hand over in person.
4. Enters their own email for the receipt and pays by card.

When done they see a confirmation, and the voucher is sent on the chosen date. The public gift page is shown in Spanish.

## Seeing the vouchers sold

::help-video{clip="settings--gift-sold" caption="The Sold tab of the gift vouchers"}
::

On the **Sold** tab (with the number in brackets) each voucher is listed with its **Code**, which **Gift** it is (an amount, or the service or bono), **For**, **From** and its **Status**: **Redeemed …**, **Expired**, **Goes out …** (or **Not sent yet**) and **Not redeemed · expires …**. Only people who can see payments see this tab. If someone didn't receive it, click the **Resend** icon; if it was still scheduled, **Send now** sends it without waiting for the date.

## Redeeming a gift voucher at the clinic

::help-video{clip="billing--gift-redeem" caption="Redeeming a gift voucher from the patient's record"}
::

1. On the patient's **Money** tab, under **On account**, click **Redeem gift voucher**.
2. Enter the code under **Gift voucher code** (it starts with REGALO-).
3. Click **Redeem**.

You'll see "Redeemed: … added as credit" or "Redeemed: … added to their bonos". The factura is issued at that moment.

> **Good to know:** it can also be redeemed when booking online, on your booking page ([Online booking](/articles/online-booking/setting-up-online-booking)).
