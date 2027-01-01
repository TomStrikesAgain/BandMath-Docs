# The Ledger

The Ledger is the core of BandMath. It is a double-entry accounting system tailored specifically for the complexities of touring bands.

## The Transaction Feed & Recording Transactions

All financial activity lives in your **Transaction Feed** (second tab on the Band bottom bar). You can search transactions by title or filter by **`ALL`**, **`INFLOW`**, **`EXPENSE`**, **`MERCH`**, or **`TRANSFER`**, and toggle **`Group Daily Sales`** to roll up individual merch table orders into clean daily totals.

![Transaction Feed](./assets/transaction-feed.png)

Tap the center **`+` (`Add Transaction`)** tab on the bottom navigation bar to switch between **`EXPENSE`**, **`INCOME`**, and **`TRANSFER`**:

### Income
Anything from nightly venue payouts, to bar pay, to show guarantees—assigned cleanly to **Band Bank**, **Cashbox**, or a band member.

![Add Income](./assets/add-modify-and-delete-transactions_02.png)

### Expenses
Gas for the van, hotels, sound crew, gear repairs, or meals on the road—complete with optional **`+ Add Receipt`** photo attachments and instant per-person split previews (`WHO OWES?`).

![Add Expense](./assets/add-modify-and-delete-transactions_01.png)

### Transfers
Moving money between the **Band Bank**, **Cashbox**, **VAT Bank (`VAT RES.`)**, or individual band members (such as seeding your starting Merch Float or handing cash over after a gig).

![Add Transfer](./assets/add-modify-and-delete-transactions_03.png)

### Modifying & Deleting
Every standard ledger entry includes full inspection and editing controls via **Modify / Delete** (`SAVE CHANGES` or `DELETE`), so your books always reflect reality.

![Modify Transaction](./assets/shared-expenses-credits_01.png)

### Recurring Transactions (`Repeat Transaction`)
Stop re-entering rehearsal room rent, van leases, storage units, insurance, or recurring band subscriptions every month:
* **Enable `Repeat Transaction`:** When logging an **`EXPENSE`**, **`INCOME`**, or **`TRANSFER`** in **Add Transaction**, toggle **`Repeat Transaction`** on to reveal the cadence picker (**`Daily`**, **`Weekly`**, **`Every 2 Weeks`**, **`Monthly`**, **`Quarterly`**, or **`Yearly`**), automatic month-end date clamping (e.g., Jan 31 → Feb 28/29 → Mar 31), next-run preview, and an optional **End Date**. BandMath automatically posts each scheduled occurrence into your Ledger on its due date.

![Add Transaction with Repeat Transaction Enabled](./assets/add-transaction-recurring.png)

### Managing `RECURRING SCHEDULES`
* **Manage Schedules (`RECURRING SCHEDULES`):** Tap **`RECURRING SCHEDULES`** from the **Transaction Feed** header to view every active or paused schedule alongside its next run date. From one sheet you can **`PAUSE`** / **`RESUME`**, **`EDIT`** frequency or end date, or **`DELETE`** schedules.

![Recurring Schedules Manager](./assets/recurring-schedules-sheet.png)

### Stopping or Deleting Future Occurrences
* **Recurring Badge & Stop Repeating:** Auto-posted transactions carry a recurring badge in **Transaction Detail**. When editing a recurring entry in **Modify Transaction**, you can stop the series cleanly—deleting this and all future scheduled occurrences via a dedicated confirmation prompt without erasing historical ledger entries.

![Stop Repeating / Delete Future Transactions Dialog](./assets/stop-repeating-transaction.png)

## Shared Expenses & Credits

Touring is a team effort. Anyone in the band can pay for an expense and split it across any combination of active members (`Split by`). Similarly, anyone can accept a cash payout from a venue and credit the entire band for their share while BandMath tracks custody cleanly in **Transaction Detail**.

![Transaction Detail](./assets/shared-expenses-credits_02.png)

## Automated Debt Settlement (`Standings` → `Settle Up`)

This is the magic of BandMath. Instead of creating a tangled web of "who owes who" (e.g., the drummer owes the singer for gas, while the singer owes the guitarist for hotel deposits), BandMath analyzes everyone's net balances across every account on **Standings**.

Tap any member row or your personal standing banner to open **`Settle Up`**:
* **Optimized Settlement Payout:** Shows the exact single minimum-transfer payout needed (`e.g. Kika OWES Band Bank €25`) alongside all **Direct Balances** (`Band Bank`, `Cashbox`, `VAT Bank`, and individual bandmates) plus collapsible group balances.

:::note Zero-Balance Bank Cards on Standings
On a fresh band or whenever their balance is `0` (`€0` or `0` in any Home Currency), the **Band Bank** and **VAT Bank** (`VAT RES.`) cards automatically hide on the **Standings** dashboard to keep the view uncluttered—and automatically reappear as soon as non-zero activity is logged.
:::

![Settle Up Overview](./assets/automated-debt-settlement_01.png)

* **Record a Payment (`Make a payment`):** Tap **`RECORD PAYMENT`** to log the date, **`Payment From`**, **`Pay to`**, **`Amount`**, and **`Payment Method`** (**`Cash`**, **`Card`**, or **`Bank Transfer`**) in one tap.

![Make a Payment](./assets/make-payment.png)

## Advanced Profit Splitting (The Penny Catcher)

When an expense or income is split among multiple members, division rarely works out to clean integers (`€10.00` split 3 ways is `€3.33333...`). Our proprietary **[Penny Catcher Algorithm](/docs/Ledger_and_Treasury/The_Penny_Catcher)** ensures fractions of a cent are never lost or rounded away, guaranteeing the ledger balances perfectly to the exact penny.

## Event Settlement & VAT Integration

Need to settle a multi-band show, calculate a venue merch cut, or split door tickets and shared show expenses? BandMath's [Closing Room](/docs/Events_and_Closing_Room/Multi_Band_Closing_Room) handles the entire nightly settlement inside **`DEAL SHEET`** and commits your band's exact payout or expense share directly into the Ledger—letting you specify **`Cash`**, **`Bank Transfer`**, or split-tender custody between **Cashbox**, **Band Bank**, or a specific member.

When you sell merch or tickets, the configured tax portion is automatically set aside into the **[VAT Bank](/docs/Ledger_and_Treasury/The_VAT_Bank)** (`VAT RES.`) so you never accidentally spend tax money owed to the government.

![Event Settlement & Ledger Sync](./assets/shared-expenses-credits_03.png)
