# Accepting Cash

BandMath's cash management system is built around **Cash Custody**. Because BandMath tracks every penny your band, promoter company, venue, or tour earns, it records exactly who is holding the physical bills at the end of the night so standings always balance.

## How to Accept a Cash Payment

When a fan pays with physical cash at the merch table or box office:
1. Build the order in **Merch Store** (or tap **Add Ticket** in Door Ticket POS) and open **`SHOPPING CART`**.
2. Select **`Cash`** under **`Payment Method`**.
3. **Assign Custody (`SELECT PAYEE` / `Who received it?`):** Pick **`Cashbox`** (the shared merch/door lockbox) or the specific band member physically taking the bills.
4. Put the cash in the box or pocket and tap to complete the order.

![Payee & Cash Custody Selector](./assets/cash-custody-selector.png)

## How the Ledger Handles Cash Custody

When you assign cash to a band member (e.g., `James`), BandMath records that James is holding band cash—or if assigned to **`Cashbox`**, adds it to the physical till balance shown on **Standings**:
* Logs the sale revenue and routes any configured tax set-aside to **`VAT RES.` (VAT Bank)**.
* Deducts sold merch sizes from **Merch Warehouse** inventory (or logs Door Ticket counts).
* Computes profit splits automatically across active merch-cut members.
* Debits custody (`Cashbox` or the member holding bills), which settles seamlessly later via **`RECONCILE`** (`COUNT & RECONCILE PHYSICAL TILL`) or **Settle Up**.

:::tip Multi-Custodian Door Cash & Box Office Tills
When a **Promoter**, **Venue**, **Tour Manager**, **Paired Hardware Terminal**, or **Band** sells Cash Door Tickets, BandMath tracks those cash totals by custodian inside **[Shift Reports & Cash Drops](../Events_and_Closing_Room/03_Door_Tickets_and_Bouncer_Mode.md)** and nets any already-collected cash automatically against final show payouts in **[The Closing Room](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md)**. For foreign cash tours, see **[Multi-Currency Touring](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**.
:::
