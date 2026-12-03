# Issuing a Refund (Merch Returns & Receipts)

**The Scenario:**
A fan buys a shirt after the set, realizes they grabbed the wrong size, and asks to return it—or you need to reverse a mistakenly logged merch order and return items to stock.

## Full Merch Refunds (`PROCESS REFUND`)

BandMath handles both the customer's card refund (if paid via Stripe) and your band's accounting/inventory cleanup automatically from **Modify Merch Transaction**:

1. Open the **Transaction Feed** tab and tap the original **Merch Sale** entry to open **Transaction Detail**.
2. Scroll down and tap **`Modify / Delete`** to open **Modify Merch Transaction** *(where `Received by` custody and `Split by` members can also be edited directly via `SAVE CHANGES`)*.

![Modify Merch Transaction Screen](./assets/modify-merch-transaction.png)

3. Tap **`PROCESS REFUND`** at the bottom of the screen and confirm **`Confirm Refund`** inside the **Process Refund** dialog.

![Process Refund Confirmation Sheet](./assets/process-refund-sheet.png)

### What `PROCESS REFUND` Does Automatically
* **Card Refunds via Stripe:** If the order was paid via **Tap to Pay** or **Pay by QR Code**, BandMath triggers an automatic refund to the customer's card via Stripe (covered cleanly from **`Band Bank`**). For cash orders, hand the fan their cash back.
* **Math Realignment:** Reverses the merch transaction and all member profit splits in **The Ledger** so standings return cleanly to normal.
* **Auto-Restock & Clean Analytics:** Adds every refunded size back into **Merch Warehouse** inventory automatically and removes the voided order from ROI/velocity stats.

## Resending a Fan Receipt (`Resend Customer Receipt`)

Forgot to capture the fan's email at the table, or did they mistype an address? Open the merch order in **Transaction Feed** and tap **`Resend Customer Receipt`** right at the bottom of **Transaction Detail**!

## Issuing a Partial Refund

If you only need to refund part of an order (e.g., overcharging a fan by `€3` because a merch sign was outdated), use your connected **Stripe Dashboard**:
1. Log into your connected Stripe account → **Payments**.
2. Open the payment, click **Refund**, and enter the exact partial amount (`€3.00`).

For automated Stripe payment/refund email receipts, toggle **Customer emails → Successful refunds** in **Stripe Dashboard → Settings → Business settings**. See the [Stripe Refunds Guide](https://support.stripe.com/questions/how-to-issue-a-refund).
