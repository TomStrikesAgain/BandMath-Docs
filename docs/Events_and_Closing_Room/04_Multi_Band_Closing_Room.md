---
sidebar_position: 6
sidebar_label: The Closing Room & Settlement
---
# The Multi-Band Closing Room & Nightly Settlement

At the end of the night, settling a bill shouldn't require a broken spreadsheet or scribbled receipts. BandMath's **Closing Room** (`Event Details` → **`DEAL SHEET`**) connects the **Promoter**, **Venue**, **Tour Manager**, and every **Band** on the bill into one shared, mathematically verified settlement ledger.

![Promoter Master Deal Sheet](./assets/closing-room-deal-sheet.png)

---

## 1. Promoter / House Master Deal Sheet vs. Band Privacy View

Not every party needs visibility into another band's guarantee:
* **Organizer / Master Deal Sheet (Promoter, Venue, Tour Manager):** Features a **`SWITCH`** dropdown (`Deal sheet 5 of 6`) to jump between the Promoter/Venue summary and any band's individual deal sheet, manage **`$ FLAT FEE`** guarantees, inspect itemized Venue Merch Cuts, check off the **`Settlement Checklist (Nightly Closeout)`**, edit **`Merch Window`**, record **`CASHBOX & NIGHTLY CLOSEOUT`** entries (`+ INCOME`), and send closing statements.
* **Band Privacy View:** Displays **`PRIVATE DEAL VIEW • MANAGED BY ...`** showing your band's transparent splits (`Web Ticket Sales`, `Door Sales`, `Venue Merch Cut`), **`TOTAL DEAL PAYOUT`**, settlement status (**`SETTLED`**), and active **`Merch Window`**, keeping other acts' private fees confidential.

![Band Private Deal Sheet View](./assets/band-deal-sheet.png)

---

## 2. Guarantees, Shared Show Pot, Donations & Venue Merch Cuts

Inside **`DEAL SHEET`**, organizers combine ticket splits, flat fees, shared expenses, fan **Donations**, and merch commissions cleanly:

* **Flat Guarantees & Room Rent (`$ FLAT FEE`):** Set quick presets (`€100`, `€200`, `€300`, `€500`, or `Custom`) and specify whether paid by **Venue** or **Promoter**.

![Flat Guarantee Term Sheet](./assets/flat-deal-term.png)

* **Shared Production Costs (2-Step Workflow):**
  1. Open **`BILL & INFO`** → tap **`+ ADD`** → **`Sound / Crew`** to add the sound engineer, security, or production crew member to the show.
  2. Open **`DEAL SHEET`** → tap **`SWITCH`** to select that crew member's deal sheet → tap **`FLAT PAY`** → choose **`Shared Across Bands`** to split the production fee evenly across the lineup (with automatic **[Penny Catcher](/docs/Ledger_and_Treasury/The_Penny_Catcher)** cent rounding and live rebalancing if a band joins mid-night).
* **Shared Show Pot, `EXTRA PAY` & `Donations` (`1/N`, `%`, Fixed):** Divide shared production expenses or shared incomes—including **`Donations`** (cash/card show tips and pay-what-you-can door collections logged via **`+ INCOME`**)—across the lineup with automatic **[Penny Catcher](/docs/Ledger_and_Treasury/The_Penny_Catcher)** cent rounding and live rebalancing if a band joins mid-night. Inside **`DEAL SHEET`**, **`EXTRA PAY`** (and the artist-card bar bonus shortcut) opens **`ADD SHOW POT INCOME`** with a live percentage split calculator, slider, and auto-balance.
* **Ticket Split Sheet (`TICKET SPLIT` — `WEB SALES` & `DOOR SALES`):** Always visible inside **`DEAL SHEET`** right after **`MERCH CUTS`**, **`TICKET SPLIT`** lets the organizer divide online pre-sales and walk-up door ticket pots across the bill in one pass:
  * **Independent `WEB SALES` & `DOOR SALES` Tabs:** Switch between online pre-sales and door ticket pools with live ticket counts and Net/Gross totals.
  * **Pool Basis (`Net of VAT` / `Gross` + `Deduct Stripe`):** Choose whether splits calculate before or after event ticket tax and whether Stripe processing fees are deducted before apportionment.
  * **`SHOW FORMULA PRESETS`:**
    * **`100% Own Links`** *(Web Sales)*: Each checked participant keeps 100% of tickets sold through their own **[Promoter Attribution Link](/docs/Events_and_Closing_Room/Online_Ticketing_and_Promoter_Links)**.
    * **`Split Evenly`**: Divides the pot equally across all checked participants (any rounding remainder goes to the organizer).
    * **`Pro-Rata by Sales`**: Weights each checked participant's share proportionally to their attribution-link ticket sales (falling back to an even split while 0 link sales are recorded).
    * **`Custom`**: Enter exact percentages per act, Venue House Cut, Promoter, or Tour Manager; if total allocations exceed 100%, the footer button switches to **`BALANCE`** to auto-balance back to 100%.
  * **`House Remainder` & `✓ APPLY DEALS`:** Toggle participants on or off, watch **`Assigned`** vs. **`House Remainder`** update live, and tap **`✓ APPLY DEALS`** to write the split terms across every Deal Sheet at once.

![Ticket Split Sheet](./assets/ticket-split-sheet.png)
* **Venue Merch Cuts (Hall Fees) & Breakdowns (`MERCH CUTS`):** Promoters, Venues, and Tour Managers all have full **`MERCH CUTS`** configuration directly inside **`DEAL SHEET`** *(note: the `MERCH CUTS` control automatically unlocks once at least one band with merch categories has joined the bill)*. Configure preset or custom hall percentages (**`10%`**, **`15%`**, **`20%`**, **`25%`**, **`Custom`**), toggle **`Net of Tax`** and **`Less Stripe`**, and select exact participating merch categories per band inside **`VENUE MERCH CUTS (HALL FEES)`**. BandMath aggregates POS merch orders inside the configured **Merch Window** and verifies exact item/COGS/profit totals inside **`MERCH BREAKDOWN`**.

![Venue Merch Cuts Sheet](./assets/venue-merch-cuts-sheet.png)

![Event Merch Breakdown Sheet](./assets/event-merch-breakdown.png)

---

## 3. Multi-Custodian Netting & Ledger Commits

Because tickets can be sold online by one organizer and at the door by multiple custodians, Deal Sheets compute net settlement envelopes automatically—crediting ticket shares and guarantees while deducting shared production costs, venue merch cuts, and any door cash/card already collected by that party.

When a settlement item is marked settled:
* **Custody Tracking (`Cash` vs. `Bank Transfer` / Split-Tender):** Assign whether proceeds landed in **`Band Bank`**, **`Cashbox`**, or a specific active band member's pocket.
* **Instant Band Ledger Sync:** Your band's **Transaction Feed** and **Standings** update automatically (`Show Payout` + `Cashbox` / member custody), eliminating double data entry.

---

## 4. One-Tap Final Closing Statement Emails

Once the **`Settlement Checklist`** is complete, the Closing Officer taps **`Email Final Closing Receipts`** at the bottom of **`DEAL SHEET`**:
* BandMath emails privacy-scoped, accountant-ready HTML closing statements to the Venue, Promoter, Tour Manager, and every Band on the bill (including unlinked/offline band slots with a contact email).
* Each external payee (**Venue**, **Promoter**, **Tour Manager**) and **Band** receives a role-scoped breakdown heading (e.g., `VENUE SETTLEMENT BREAKDOWN — <NAME>`) with payouts formatted from the recipient's positive (`+`) perspective and empty `€0.00` shared-expense rows omitted.
* If deal terms, show pot items, or settled statuses change after you have sent statements, BandMath displays a **stale closing receipt badge** reminding the Closing Officer to re-send updated receipts.

:::tip International Touring Bands (Different Home Currency)
Because a Multi-Band Closing Room operates in a single shared currency, visiting international bands using a different Home Currency stay as **offline/unlinked slots** on the Organizer's Deal Sheet with their email address. They still receive the full itemized **Event Closing Statement** email in the local show currency and log their converted payout in their own Home Currency ledger! See **[Multi-Currency Touring](/docs/Touring_Playbooks/cross-border-touring-one-home-currency#b-foreign-venue-closing-rooms-vs-diy-headline-shows-abroad)**.
:::
