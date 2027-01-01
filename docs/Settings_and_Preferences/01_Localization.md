# Localization and Currency

Because BandMath is built for touring bands and organizers around the world, every workspace formats inputs cleanly for your currency while giving multi-role users instant workspace switching.

## Setting & Changing Your Base Currency (Home Currency)

BandMath supports 13 decimal currencies (`EUR €`, `USD $`, `GBP £`, `CAD CA$`, `MXN MX$`, `AUD A$`, `NZD NZ$`, `CHF`, `PLN zł`, `CZK Kč`, `SEK`, `NOK`, `DKK`):
* **Artist / Band Workspaces:** Choose your **Home Currency** when you first [create your band workspace](../Getting_Started/01_Creating_a_Band.md), or adjust it in **`Menu (≡)` → `Settings` → `BAND SETTINGS`**.
* **Promoter, Venue & Tour Manager Workspaces:** New Promoter, Venue, and Tour Manager workspaces default to **`EUR (€)`** during initial onboarding. To change your **Base Currency**, open **`Menu (≡)` → `Settings` → `PROMOTER SETTINGS` / `VENUE SETTINGS`** and select your desired currency before logging your first event or transaction.

:::note Permanent Home Currency Lock (`BASE CURRENCY 🔒 LOCKED`)
Right after creating an empty workspace, you can review your currency in Settings. However, **once your workspace records any transactions, orders, or events, your Home Currency permanently locks (`LOCKED`)** so historical settlements, inventory COGS valuations, and Stripe payouts can never be corrupted by a mid-tour currency flip.

**BandMath does not maintain multi-currency sub-ledgers:** all ledger numbers operate `1:1` in your locked Home Currency. When crossing borders, see **[Multi-Currency Touring](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**!
:::

## Currency Input Formatting

BandMath automatically formats your financial inputs and metrics using your locked Home Currency symbol (for example, pre-filling `€` inside **Add Transaction** and **Merch Warehouse → `ADD STOCK`** unit/retail price boxes) to prevent entry mistakes in dark backstage rooms.

![Currency Formatting in Merch Warehouse](./assets/currency-formatting.png)

## Unified Settings (`BAND` / `VENUE SETTINGS` vs. `USER SETTINGS`) & `Switch Workspace`

Open the top-right **Menu Drawer (`≡`)**:
* **Switch Workspaces Anytime (`Switch Workspace`):** Jump instantaneously between multiple **Artist (Band)**, **Promoter**, **Venue**, and **Tour Manager** profiles under one login.
* **Settings → `BAND SETTINGS` / `VENUE SETTINGS`:** Manage organization details (including your optional **Band Logo** for Setlist PDFs), **`Current Roster`**, **`Financial Settings`** (**`Base Currency`** and **`DEFAULT TAX RATE (%)`**—available to **all bands on the Free plan** as well as paid Merchant Accounts), **Stripe Payouts** *(Merchant Account)*, and **`Ledger CSV` / `Fan Emails`** exports.
* **Settings → `USER SETTINGS`:** View **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`)**, manage your email address, read **Terms of Service** & **Privacy Policy**, replay the **App Orientation Guide**, or trigger **Delete Account**.
* **Support:** Send messages and attach screenshots directly to our team from inside the app.

## Supported Languages & Full-Feature Countries

BandMath's app, web portals, fan checkout, and Knowledge Base are fully localized across **6 languages**: **English (`EN`)**, **Français (`FR`)**, **Español (`ES`)**, **Deutsch (`DE`)**, **Polski (`PL`)**, and **Italiano (`IT`)**.

Full-feature Stripe Merchant Accounts (Tap to Pay, Stripe QR, and online ticketing) are supported across **37 countries**: the **United States (`US`)**, **Canada (`CA`)**, **Mexico (`MX`)**, the **29 EU/EEA countries**, the **United Kingdom (`UK`)**, **Switzerland (`CH`)**, **Australia (`AU`)**, and **New Zealand (`NZ`)** *(Brazil, Chile, and Argentina are not currently supported)*.
