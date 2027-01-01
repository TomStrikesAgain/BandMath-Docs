# Stripe QR Codes (`Pay by QR Code`)

BandMath's **Stripe QR Code Checkout** provides a fast, reliable way to accept card, Apple Pay, and Google Pay payments from fans on their own phone without contactless NFC hardware. It is also the required card workflow for [Multi-Currency Touring](/docs/Touring_Playbooks/cross-border-touring-one-home-currency) when your band plays outside your home country, since Tap to Pay is restricted to your domestic Stripe bank country.

## How It Works

When ringing up a merch order or door ticket in **`SHOPPING CART`**:
1. Build the order in **Merch Store** (or **Door Ticket POS**) and open **`SHOPPING CART`**.
2. Tap the **`Pay by QR Code`** button right below the **`Card`** and **`Cash`** payment methods.
3. BandMath generates a unique, 30-minute expiring checkout QR code directly on your screen (along with **`Copy Payment Link`** if you want to send the checkout link to a fan via text or message).
4. The fan scans the QR code with their smartphone camera (or opens the copied link) and completes payment on Stripe Hosted Checkout via **Apple Pay**, **Google Pay**, or card entry.

![Pay by QR Code in Shopping Cart](./assets/pos-checkout-cart.png)

## Real-Time Sync & Fulfillment

The BandMath app listens for live Stripe webhook confirmations:
* As soon as the fan finishes paying on their phone, BandMath automatically dismisses the QR modal, deducts inventory (or checks in/emits tickets), credits **`Band Bank`** and **`VAT RES.`**, and opens the **auto email receipt dialog** so you can send the fan's receipt immediately.

### Check Payment Status (Fallback)

In basement venues or clubs with weak Wi-Fi, the live socket event can occasionally lag behind the fan's confirmation. If the fan shows you a completed payment screen, simply tap **Check Payment Status** inside the QR modal to fetch the order status directly—once confirmed, BandMath completes the sale and opens the **auto email receipt dialog**.

## Canceling an Order

If a fan changes their mind or leaves the line before paying, dismiss the QR code modal. BandMath immediately calls the Stripe API to **explicitly invalidate that checkout session** so the fan cannot pay an expired/abandoned QR link later after walking away.
