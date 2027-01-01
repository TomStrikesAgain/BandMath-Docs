---
sidebar_position: 1.5
sidebar_label: FAQ
---

# Frequently Asked Questions

<details name="faq_accordion">
<summary>How do I upgrade my subscription?</summary>


All subscriptions are managed securely via our web portal. To upgrade, simply log in at [account.itsbandmath.com](https://account.itsbandmath.com) using your Admin credentials (or Promoter / Venue / Tour Manager account) and select the tier that fits your needs. For more details, see [Upgrading and Downgrading](/docs/Account_and_Settings/Upgrading_and_Downgrading).

</details>

<details name="faq_accordion">
<summary>Can I belong to multiple bands or switch between Band, Promoter, Venue, and Tour Manager workspaces?</summary>


Yes! You can belong to unlimited bands (serving as Admin for up to 5 created bands) alongside **Promoter**, **Venue**, and **Tour Manager** profiles under one login. Open the top-right **Menu Drawer (`≡`)** and tap **`Switch Workspace`** anytime to switch seamlessly.

</details>

<details name="faq_accordion">
<summary>Does BandMath handle multiple currencies for international tours?</summary>


Yes! Never create a second band workspace when touring abroad—your **Home Currency** locks once ledger activity starts (`BASE CURRENCY 🔒 LOCKED`). For foreign card sales, use **`Pay by QR Code`** ([Stripe QR Codes](/docs/Merch_and_Payments/Stripe_QR_Codes)) so Stripe converts automatically to your Home Currency bank account. For foreign physical cash, collect bills into **`Cashbox`** and settle differences in one tap with **`RECONCILE`** ([Multi-Currency Touring](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)).

</details>

<details name="faq_accordion">
<summary>What is the "Band Bank"?</summary>


The Band Bank is a permanent system account representing your band's shared business checking account. Unlike spreadsheets that only guess overall ownership, BandMath tracks every member's share of Band Bank funds per transaction using [The Band Bank](/docs/Ledger_and_Treasury/The_Band_Bank).

</details>

<details name="faq_accordion">
<summary>Can I use BandMath if some of my band members don't want to download the app?</summary>


Yes! Every member added in **Settings → `BAND SETTINGS` → `Current Roster`** starts as a **Shadow Profile** so you can split fuel, hotels, merch, and payouts immediately—and tap-and-hold their name later if they ever want their 6-character join code. See [Shadow Profiles](/docs/Team_Management/Shadow_Profiles).

</details>

<details name="faq_accordion">
<summary>How does Automated Debt Settlement work?</summary>


Instead of managing a messy web of "who owes who" on paper, BandMath calculates every member's net balances on **Standings**. Tap any row to open **`Settle Up`** and see the single optimized **`SETTLEMENT PAYOUT`**, then tap **`RECORD PAYMENT`** (`Make a payment`) to settle via Cash, Card, or Bank Transfer. See [The Ledger](/docs/Ledger_and_Treasury/The_Ledger).

</details>

<details name="faq_accordion">
<summary>How do we handle taxes on merch and ticket sales?</summary>


Set your **Default Tax Rate (`%`)** in **`Band Settings` → `Financial Settings`** (available on the **Free** plan as well as paid Merchant Accounts) and BandMath automatically moves the tax portion of every sale into **`VAT RES.` (VAT Bank)** on **Standings** so you never spend government tax money. Ticket tax is configured per event and backed out before multi-band splits. See [The VAT Bank](/docs/Ledger_and_Treasury/The_VAT_Bank) and [Touring Tax & Nightly Settlements](/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe).

</details>

<details name="faq_accordion">
<summary>What is a Groovatar?</summary>


A Groovy Avatar! These musically-themed characters appear as playful default placeholders when merch designs or receipt previews don't have uploaded photos yet.

</details>

<details name="faq_accordion">
<summary>Can we export our ledger data and fan mailing list?</summary>


Yes! Open **`Menu (≡)` → `Settings`** (`BAND SETTINGS`), scroll to **`Data Export`**, and tap **`Ledger CSV`** for your complete accountant-ready ledger export or **`Fan Emails`** to download explicitly opted-in fan contacts (`Join Mailing List`). See [Data Exports](/docs/Ledger_and_Treasury/Data_Exports).

</details>

<details name="faq_accordion">
<summary>How do I edit or refund a merch transaction?</summary>


Open the **Transaction Feed** tab, tap the transaction to open **Transaction Detail**, and tap **`Modify / Delete`**. For standard expenses/incomes you can edit fields or tap **`DELETE`**; for merch orders, use **`Modify Merch Transaction`** to change custody/splits (`SAVE CHANGES`) or tap **`PROCESS REFUND`** to refund via Stripe and auto-restock items. See [Issuing a Refund](/docs/Troubleshooting/Issuing_a_Refund).

</details>

<details name="faq_accordion">
<summary>Can we sell items at-cost to band members?</summary>


Yes! Toggle **At Cost** in the POS cart for band member purchases so inventory deducts at wholesale unit cost without inflating retail profits or Sales Analyzer ROI. Read [At Cost Member Purchases](/docs/Merch_and_Payments/At_Cost_Member_Purchase).

</details>

<details name="faq_accordion">
<summary>How does BandMath handle fractions of a cent?</summary>


Our **Penny Catcher Algorithm** intercepts uneven remainders (e.g., `€10.00` split 3 ways) and rotates the extra cent fairly across transactions so your ledger balances to the exact penny. See [The Penny Catcher](/docs/Ledger_and_Treasury/The_Penny_Catcher).

</details>

<details name="faq_accordion">
<summary>How can I get help or contact support?</summary>


Open the top-right **Menu Drawer (`≡`)** and tap **Support** to open **Contact Support** (complete with **`Attach Screenshots`** and **`Send Feedback`**), or click to email <span onClick={(e) => { e.preventDefault(); if (typeof navigator !== 'undefined') { navigator.clipboard.writeText('support@itsbandmath.com'); const originalText = e.target.innerText; e.target.innerText = 'Copied!'; setTimeout(() => e.target.innerText = originalText, 2000); } }} style={{cursor: 'pointer', color: 'var(--ifm-color-primary)', fontWeight: 'bold', textDecoration: 'underline'}} title="Click to copy email">support{'@'}itsbandmath.com</span>.

</details>

<details name="faq_accordion">
<summary>What are the processing fees for card payments?</summary>


BandMath charges **0% platform fees**. In-person Tap to Pay through Stripe Terminal incurs Stripe's standard **1.4% + €0.10** rate plus a **€0.10** daily-batched Tap on Mobile fee (and `€0.05` Radar screening for QR/online charges). See [Tap to Pay Fees](/docs/Merch_and_Payments/Tap_to_Pay#processing-fees).

</details>

<details name="faq_accordion">
<summary>How do I send or resend receipts to fans?</summary>


Right after checkout in **Merch Store** or **Door Ticket POS**, enter the customer's email on **`Sold! Send QR Tickets`** / **`Sold! Email Receipt?`** (with optional `Join Mailing List` opt-in). If you need to send it again later, open the order in **Transaction Feed** and tap **`Resend Customer Receipt`** at the bottom of **Transaction Detail**.

</details>

<details name="faq_accordion">
<summary>What is the Cash Box (`Cashbox`) and how does Reconcile work?</summary>


The built-in **Cash Box (`Cashbox`)** tracks physical cash sitting in your merch lockbox or tour pouch. At the end of a show or tour, tap **`RECONCILE`** directly on the **Cashbox** card inside **Standings** (`COUNT & RECONCILE PHYSICAL TILL`) to verify counted cash, tap **`DEPOSIT ALL`** to hand off to `Band Bank` or a member, and automatically book any till/FX variance. See [The Cash Box](/docs/Ledger_and_Treasury/The_Cash_Box).

</details>

<details name="faq_accordion">
<summary>What happens to the ledger if a member deletes their account?</summary>


If a user is the sole Admin of an active band, BandMath shows **`RESOLVE BAND OWNERSHIP`** first. Once resolved, deleting the account permanently wipes personal PII and renames past historical ledger slots to `"Deleted User"` so the band's accounting never breaks. See [Deleted Users](/docs/Team_Management/Deleted_Users).

</details>

<details name="faq_accordion">
<summary>Where do I manage Merch Inventory and Stock now?</summary>


Open the top-right **Menu Drawer (`≡`) → `Merch Warehouse`** for three dedicated tabs: **`STOCK`** (Inventory Summary, ROI, size breakdowns, and restock recommendations), **`ADD STOCK`** (cost/retail batches across sizes), and **`CATALOG`** (custom Merch Types via **`+ Create Your First Merch Type`** / **`+ Edit Types`** and design management). Tap the **Merch Store** tab (T-shirt icon) on the bottom bar to sell items to fans.

</details>

<details name="faq_accordion">
<summary>What is the difference between Band, Promoter, Venue, and Tour Manager workspaces?</summary>


* **Band (`Artist`):** Full 5-tab touring workspace (**Standings**, **Transaction Feed**, **Add Transaction**, **Merch Store**, **Events**) plus **Menu Drawer (`≡`)** with **Merch Warehouse**, **Setlist Organizer**, **Settings**, and **Switch Workspace**.
* **Promoter, Venue & Tour Manager:** Focused 3-tab Box Office & Settlement Hub (**Ledger** [`OPEN | SETTLED | ALL`], **Shows Calendar** [`LIVE SHOW | HOLD / PRIVATE EVENT | OFF DAY`], and **Staff & Box Office Tills** [`+ ADD TILL` / `HARDWARE TERMINAL`]). Read [Promoters, Venues & Tour Managers Quickstart](/docs/Getting_Started/Venues_and_Tour_Managers).

</details>

<details name="faq_accordion">
<summary>How do multiple bands, promoters, and venues connect to the same show?</summary>


Every event generates a unique **Show Access Code** (`BILL & INFO`). Any free Band, Promoter, Venue, or Tour Manager can create the event and share the code so everyone links onto the same **Show Call Sheet** and nightly **Closing Room** settlement—even joining mid-show! See [Creating & Joining Multi-Band Shows](/docs/Events_and_Closing_Room/Creating_and_Joining_Shows).

</details>

<details name="faq_accordion">
<summary>Who claims online ticket sales on a multi-band bill, and when does it lock?</summary>


Any connected participant with an active Pro subscription and linked Stripe account can claim online ticketing while `0` tickets have sold. The instant Ticket #1 sells, BandMath locks online ticketing (`ONLINE TICKETING LOCKED`) so payouts, Stripe fees, and VAT stay cleanly inside one Merchant of Record. See [Online Ticketing & Promo Links](/docs/Events_and_Closing_Room/Online_Ticketing_and_Promoter_Links).

</details>

<details name="faq_accordion">
<summary>How do we track pre-sale ticket attribution across bands?</summary>


Tap **`Share`** on the show to open **`Share Ticket Link`**, select your **`ATTRIBUTION LINK TARGET`** (`My Link` or partner organization), and use **`Copy Link`**, **`Share Black QR Code`**, or **`Share White QR Code`**. Pre-sales automatically tabulate under **`WEB TICKET LINK ATTRIBUTION`** on the **`TICKETS`** tab alongside the fan **`TOP SHARES`** leaderboard.

</details>

<details name="faq_accordion">
<summary>Can I hand my phone to door staff without exposing our finances?</summary>


Yes—either enable **Bouncer Safety Lock** (biometric/passcode exit lock + optional OS App Pinning / Guided Access), invite door staff via a **`6-character Till Code`** (`JOIN ORGANIZATION WITH TILL CODE`), or scan a pairing QR with **`PAIR AS DOOR / BOUNCER TERMINAL`** on a box-office device. See [Door Tickets, Terminals & Bouncer Mode](/docs/Events_and_Closing_Room/Door_Tickets_and_Bouncer_Mode).

</details>

<details name="faq_accordion">
<summary>Can BandMath automate recurring band expenses like rehearsal room rent or van leases?</summary>


Yes! When adding an **`EXPENSE`**, **`INCOME`**, or **`TRANSFER`** in **Add Transaction**, toggle **`Repeat Transaction`** and choose **`Daily`**, **`Weekly`**, **`Every 2 Weeks`**, **`Monthly`**, **`Quarterly`**, or **`Yearly`** (with optional End Date and smart month-end clamping). Manage, **`PAUSE`** / **`RESUME`**, **`EDIT`**, or **`DELETE`** schedules anytime from **`RECURRING SCHEDULES`** in the **Transaction Feed** header. See [The Ledger](/docs/Ledger_and_Treasury/The_Ledger#recurring-transactions--recurring-schedules-manager).

</details>

<details name="faq_accordion">
<summary>Can I export or print a PDF of tonight's setlist with our band logo?</summary>


Yes! Upload your optional **Band Logo** during Band Onboarding or anytime in **`Band Settings` → `Band Details`**, then open your show's **`BILL & INFO`** tab and pick a setlist under **`TONIGHT'S SETLIST`**. Tap **`Download Setlist`** for a crisp 1-page printable PDF, **`Copy Setlist Link`** on Web, or **`Send Setlist`** on iOS/Android. See [The Setlist Organizer](/docs/Events_and_Closing_Room/Setlist_Organizer#4-tonights-setlist--1-page-printable-setlist-pdf-export).

</details>
