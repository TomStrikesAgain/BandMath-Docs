# The Cash Box

When you set up a band in BandMath, you are automatically provisioned a permanent system account known as the **Cash Box (`Cashbox`)**.

While the **[Band Bank](/docs/Ledger_and_Treasury/The_Band_Bank)** represents digital funds in your shared business checking account, the **Cash Box** represents the **actual physical paper bills and coins** sitting inside your merch lockbox or tour cash pouch—featured prominently under **`BAND TREASURY` → `CASHBOX`** on **Standings**.

:::danger Never Create a Shadow Profile for Your Cash Box
Your built-in **`Cashbox`** is a system account automatically excluded from member expense and profit splits. **Never** create a [Shadow Profile](/docs/Team_Management/Shadow_Profiles) named *"Merch Cashbox"*—BandMath treats Shadow Profiles as human bandmates, which would charge your metal lockbox a `1/N` share of every tank of gas and give it a share of merch profits!
:::

---

## Why Do We Need a Cash Box?

When you sell merch or door tickets for cash, that money physically sits inside your pouch until deposited or divided:
* Logging a cash sale directly to a member means BandMath assumes they pocketed the cash personally.
* Selecting **`Cashbox`** under **`SELECT PAYEE` / `Received by`** keeps your lockbox balance isolated from individual members' pockets until you deposit or hand off the physical bills.

---

## How to Use the Cash Box

### 1. Seeding Starting Change (`The Merch Float`)
Before doors open, if a bandmate (**Alice**) puts `€100.00` of change bills into the pouch, open **Add Transaction (`+`) → `TRANSFER`** and log **`Alice` → `Cashbox`** for `€100.00`. Alice is immediately credited `+€100.00` on **Standings**, and `Cashbox` shows `€100.00`.

### 2. Accepting Cash Sales & Paying Tabletop Expenses
* **Cash Sales:** In **Merch Store** or Door POS, select **`Cash`** → **`Cashbox`**.
* **Cash Expenses:** When pulling physical cash from the pouch to pay stagehands, sound crew, or tolls, open **Add Transaction (`+`) → `EXPENSE`** and select **`Paid by: Cashbox`**.

:::note Physical Law: The Cash Box Cannot Go Negative (`>= 0` Floor)
Because a physical cash box cannot hold negative paper bills, BandMath prevents any **Expense** or **Transfer** (`Paid by: Cashbox`) from exceeding the live `Cashbox` balance. Always seed your **Merch Float** (`Transfer → Cashbox`) or log your cash sales first—or choose the band member who paid out of pocket!
:::

### 3. 1-Tap Till Count & Deposit (`Standings` → `RECONCILE`)
At the end of the night (or after converting foreign cash on an international leg), tap **`RECONCILE`** directly on the **Cashbox** card on **Standings** to open **`COUNT & RECONCILE PHYSICAL TILL`**:

![Count & Reconcile Physical Till Sheet](./assets/reconcile-cashbox.png)

1. **Enter `COUNTED CASH VALUE`:** Type the exact physical cash counted in the box (or your converted Home Currency proceeds). BandMath calculates **Variance** live (`Balanced`, overage, or shortage).
2. **Deposit / Drop Out of Till (`DEPOSIT ALL`):** Tap **`DEPOSIT ALL`** (or enter a partial deposit leaving your starting float in **`Ending Cashbox Balance (Retained Float)`**) and select who took custody (`Band Bank` or a specific member).
3. **Add Optional Note & Save:** BandMath atomically logs the transfer out AND any `"FX & Till Reconciliation"` variance adjustment across merch-cut members in one tap!

:::tip Touring Abroad with Foreign Cash?
Your built-in **`Cashbox`** doubles as your foreign currency envelope—letting you ring Home Currency merch items while collecting `£ GBP`, `CHF`, or `PLN` banknotes at the table. Read **[Multi-Currency Touring](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)** for all 3 end-of-tour closeout paths!
:::
