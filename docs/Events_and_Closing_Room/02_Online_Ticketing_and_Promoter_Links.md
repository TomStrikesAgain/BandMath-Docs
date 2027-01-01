---
sidebar_position: 4
sidebar_label: Online Ticketing & Promo Links
---
# Online Ticketing, First-Sale Lock & Promoter Attribution Links

On DIY and independent tours, the person who creates the event on the calendar isn't always the merchant who processes online ticket pre-sales. Sometimes the **Promoter** runs pre-sales, sometimes the **Venue** owns the box office, and sometimes the **Headliner** handles ticketing for a local bill.

BandMath handles all of them cleanly with our **3-State Online Ticketing Claim**, live **Tickets Dashboard**, and **Attribution QR Flyers**.

![Fan Ticketing WebCheckout](./assets/fan-ticketing-checkout.png)

---

## 1. The 3-State Online Ticketing Claim & First-Sale Lock (`🔒`)

Every event with ticket tiers moves through three states on the **`TICKETS`** tab:

### State 1: Unclaimed (Free Setup)
Any free **Band**, **Promoter**, **Venue**, or **Tour Manager** workspace can create an event and set ticket tiers, pricing, capacities, and the [Event Ticket Tax Rate](/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe) before a ticketing merchant is assigned. While online ticketing is unclaimed, **Cash** door ticket sales remain active below, while online pre-sales and card payments require Stripe Connect.

### State 2: Claimed & Switchable (`0` Tickets Sold)
Only the **Event Organizer (Box Office)** with an active Merchant subscription and linked Stripe account—**Promoter**, **Venue**, **Tour Manager**, or **Band**—can tap **`CLAIM TICKETING`** while **`0` tickets have been sold**. As long as zero tickets have sold, ownership can still be reassigned (`SWITCH TO ME`).

### State 3: Permanently Locked on Ticket #1 (`🔒`)
The instant the **first online ticket is sold**, BandMath locks online ticketing (`ONLINE TICKETING LOCKED` badge at the top of the **`TICKETS`** tab):
* The online ticketing merchant can **no longer be swapped** mid-campaign, ensuring all Stripe processing fees, VAT set-asides, and pre-sale proceeds reconcile inside a single Merchant of Record.

![Event Tickets Dashboard](./assets/event-tickets-tab.png)

### Ticket Tiers, Web vs. Door Breakdown & Shift Reports
Inside **`Event Details` → `TICKETS`**, you can track live counts across **`WEB SALES`**, **`DOOR SALES`**, and **`CHECK-IN`** (`Scanned / Total`), inspect **`TICKET TIERS & NET REVENUE`** (`DETAILS` → **`TICKET BREAKDOWN`** showing Door Cash/Card vs. Web Net of Tax & Stripe), or tap **`SHIFT REPORTS`** to audit box-office cash drops.

![Event Ticket Breakdown Sheet](./assets/event-ticket-breakdown.png)

---

## 2. Per-Band Promoter Attribution Links (`Share Ticket Link`)

When four bands and a promoter share a bill, everyone wants transparent pre-sale numbers: **"How many advance tickets did each act actually bring in?"**

![Share Ticket Link Sheet](./assets/share-ticket-link.png)

1. First connect Stripe and claim online ticketing (`CLAIM TICKETING`) — **`Share Ticket Link` is gated behind claiming online ticketing** so fans never land on an unconfigured checkout link.
2. Tap **`Share`** on the event to open the **`Share Ticket Link`** sheet.
3. Pick your **`ATTRIBUTION LINK TARGET`** (`My Link`, or generate a link on behalf of the connected **Promoter**, **Tour Manager**, or **Venue**).
4. Tap **`Copy Link`**, **`Share Black QR Code`** *(dark ink for bright/light posters)*, or **`Share White QR Code`** *(white ink with transparent background for dark gig flyers)*!
5. Every sale completed through that link credits the matching party directly under **`WEB TICKET LINK ATTRIBUTION`** on the **`TICKETS`** tab—no duplicate ticket tiers needed. The hosted **`tix.itsbandmath.com`** fan checkout page also automatically displays the organizer's uploaded logo in the checkout header above the **`BandMath Ticketing`** footer.
6. Those per-link sales counts also power the **`100% Own Links`** and **`Pro-Rata by Sales`** presets inside **`DEAL SHEET` → `TICKET SPLIT`** in **[The Closing Room & Settlement](/docs/Events_and_Closing_Room/Multi_Band_Closing_Room)**, so organizers can apportion Web and Door ticket pots cleanly at closeout.

![Ticket Split Sheet](./assets/ticket-split-sheet.png)

---

## 3. Top Shares Leaderboard & Fan Referrals

Alongside band and promoter attribution, buyers and street-team promoters who share their own WebCheckout referral pass climb the live **`TOP SHARES`** leaderboard right on the **`TICKETS`** tab—so organizers can reward top fans with guest-list upgrades or free merch at the stand.
