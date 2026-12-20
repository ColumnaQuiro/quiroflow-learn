---
title: Selling products and tracking stock
description: Add what you sell over the counter, receive deliveries and sell it from the patient's record at its own IVA.
collection: billing-payments
order: 7
---

If you sell things over the counter (pillows, creams, insoles…), create them in **Settings › What you sell › Products & stock**. There you see each product's price, stock, what has sold this month and its margin. They are sold from the patient's **Money** tab: the sale takes the units off stock, records the payment and issues the factura at the product's IVA. Products carry IVA even when your services are exempt.

To create products and move stock you need the **Open Settings** and Settings **Billing** permissions; to sell them, **Record payments and run the till**.

## The product list

Each row is a product, with its **Price**, its **Stock**, how many were **Sold in** the month and its **Margin**. If any product is under its minimum, you see "N low on stock" at the top and its stock is marked "low" or "out". Click a row to open the product in a side panel.

## Creating a product

::help-video{clip="billing--product-create" caption="Creating a product and receiving a delivery"}
::

1. Go to **Settings › What you sell › Products & stock** and click **New product**.
2. In the panel, type the **Name** and the **Price incl. IVA**, and choose the **IVA** (21 %, 10 % or 4 %). If you like, enter the **Cost per unit**: it is how the margin is worked out.
3. **Count stock** is on by default. Set a **Minimum** so the list warns you when it runs low. If you'd rather not track units (you order it when someone buys it), turn **Count stock** off.
4. Click **Create**.

The product is created with the panel still open and, from there, **it saves itself**: each field is saved when you leave it, and you see "Saved" at the bottom.

## Receiving deliveries and adjusting stock

Stock isn't typed in by hand: it changes through movements, so you always know why. In the product's panel, under **Stock**, you see how many units are **Left** and there are two buttons:

- **Receive**: enter the **Units** that arrived and, optionally, the **Cost** per unit (the product updates its margin) and the **Supplier**. Click the **✓** (**Add to stock**).
- **Adjust**: for something expired, broken or a recount. Enter the **Units (+/−)** (for example −2) and a **Reason**, and click the **✓** (**Adjust stock**).

To record a delivery with **several products at once**, click **Receive a delivery** at the top of the page: choose the product, units and cost on each line, use **Add another product** for more lines, and enter the **Supplier** for the whole delivery. Finish with **Add to stock**.

To see every **Delivery**, **Sale**, **Adjustment** and **Returned** movement, open the product, click **⋯** and choose **See its stock movements**: it takes you to **Reports › Stock**, already filtered to that product.

> **Good to know:** to stop counting a product's stock, first adjust it to zero: while units remain, QuiroFlow says "Adjust the stock to zero before you stop counting it".

## Selling a product

::help-video{clip="billing--sell-product" caption="Selling a product from the patient's record"}
::

1. On the patient's **Money** tab, under **Owed now**, click **Sell product**.
2. Find the product under **Search product** and click **Add**. **−** and **+** change the quantity.
3. On the right, under **Take payment**, check the **Total** and choose **Paid by**.
4. Click **Take payment and hand over**.

You'll see "Sold and paid. Factura …" with the factura's number. The stock goes down by itself.

> **Good to know:** if a product is returned, when you record the refund you can say how many units go back to stock ([Refunds, rectifying facturas and annulments](/articles/invoices-verifactu/refunds-and-corrections)).

> **Good to know:** services (a report, a test) aren't products: they're created in **Settings › What you sell › Services** and carry no stock ([Services](/articles/billing-payments/services)).
