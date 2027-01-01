# Merchant Education for Tap to Pay on iPhone and Android

![Apple Tap to Pay on iPhone Lifestyle](./assets/apple_tap_to_pay_goods.jpg)

Accepting in-person contactless payments is easier than ever with **Tap to Pay on iPhone** and **Tap to Pay on Android**.

These technologies turn your standard smartphone into a secure contactless card reader. This allows **Bands**, **Promoters**, **Venues**, and **Tour Managers** to accept physical contactless credit and debit cards, as well as digital wallets like **Apple Pay** and **Google Pay**, directly on your device—no extra card readers or dongles needed.

:::warning International Touring Limitation
Due to banking regulations, Tap to Pay on iPhone and Tap to Pay on Android will **only function in your home country** (the country where your Stripe bank account is registered). When touring abroad, use [Stripe QR Codes](/docs/Merch_and_Payments/Stripe_QR_Codes) (`Pay by QR Code` in Checkout) to accept card payments seamlessly.
:::

## Setting Up Tap to Pay

Before tapping cards at the merch table or door:
1. Open **`Menu (≡)` → `Settings`** (`BAND SETTINGS` or `VENUE / PROMOTER SETTINGS` → `USER SETTINGS`) and connect your **Stripe Payouts** account.
2. Enable Tap to Pay (`Welcome to Tap to Pay`) when prompted—or enable it from Settings if you see **`Tap to Pay is Not Enabled`** at checkout.

![Tap to Pay Welcome Setup](./assets/ttp-welcome.png)

## Selling Merch vs. Selling Door Tickets

You can use Tap to Pay across both in-person checkout flows in BandMath:
* **At the Merch Store (Bands):** Tap items and sizes in **`Merch Store`**, open the floating **Cart** (`SHOPPING CART`), and select **`Card`**.
* **At the Box Office / Door (Promoters, Venues, Tour Managers & Bands):** Open **`Event Details` → `TICKETS`** (or a paired Hardware Terminal), add door tickets (`ADD TICKET`), and select **`Card`** inside **`SHOPPING CART`**. See [Door Ticket POS, Terminals & Bouncer Mode](/docs/Events_and_Closing_Room/Door_Tickets_and_Bouncer_Mode).

![Enable Tap to Pay Prompt](./assets/enable-ttp-sheet.png)

## How to Accept a Payment (iPhone)

![Tap to Pay Merchant Education Guide](./assets/ttp-merchant-education.png)

1. Complete your order inside **`SHOPPING CART`** and select **`Card`**.
2. Present your iPhone to the customer. The screen shows the charge amount, merchant name, and tap prompt.
3. Ask the customer to hold their contactless card horizontally, or their iPhone / Apple Watch, at the **top edge of your iPhone** over the contactless symbol.
4. When you see the checkmark, the payment is complete!

## How to Accept a Payment (Android)

1. Complete your order inside **`SHOPPING CART`** and select **`Card`**.
2. Present your Android phone to the customer.
3. Ask the customer to hold their contactless card or smart device against the **back NFC antenna area of your phone**.
4. When approved, the transaction completes automatically!

### PIN Collection (SCA)
If the customer's bank requires a PIN (common in Europe), the interface automatically switches to a secure PIN pad so the fan can enter their PIN on screen *(requires a contactless card supporting Online PIN)*.

## Processing Fees

When you accept a Tap to Pay payment, it processes through Stripe Terminal. For European cards, Stripe fees break down cleanly as:

1. **Standard Transaction Fee (`1.4% + €0.10`):** Stripe's standard per-transaction processing fee deducted at sale time.
2. **Terminal "Tap on Mobile" Fee (`€0.10`):** Flat per-tap Stripe fee batched and billed daily.
3. **Radar Fraud Fee (`€0.05`):** Only triggered on online/keyed transactions (like QR Checkout or manually entered cards), not physical contactless taps.

## Security & Privacy

* **Encrypted End-to-End:** All contactless transactions are encrypted and processed via Stripe Terminal / Apple / Google hardware security elements.
* **Zero Card Data Stored:** Card numbers are never stored on your phone or BandMath servers.

## Device Requirements

* **iPhone:** iPhone XS or later running the latest iOS version.
* **Android:** NFC enabled, Google Play Services active, and **Developer Options turned OFF** in Android Settings (Stripe blocks PIN/tap security when Developer Options are enabled).

<br />
<small>

[Terms apply.](/docs/Terms_of_Service#apple-disclaimers)

</small>
