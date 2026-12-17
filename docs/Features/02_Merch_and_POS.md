# Merch Stand & The Merch Warehouse

BandMath provides a complete, touring-grade merchandise management and Point-of-Sale ecosystem built around two connected spaces: the **Merch Warehouse** (inside the top-right Hamburger Menu **`≡`** where you manage inventory valuation, stock additions, and your catalog) and the **Merch Store / Merch Stand** (fourth tab on your bottom navigation bar where you ring up fans at the show).

## 1. The Merch Warehouse (`STOCK`, `ADD STOCK` & `CATALOG`)

Open **`Menu (≡)` → `Merch Warehouse`** to manage your entire tour backroom across three dedicated tabs:

* **`STOCK` (Inventory Valuation & Restock Alerts):** View your total **Stock Value**, **Potential Profit**, **Total Units**, expected **ROI**, **Merch Type & Size Distributions**, and automated **Recommendations** flagging fast-selling SKUs (`Shows until stock alert`). See the full [Merch Warehouse & Inventory Analyzer Guide](./04_Inventory_Analyzer.md).
* **`ADD STOCK` (Historical Batch Costing):** Because pressing vinyl or screen-printing shirts changes price between print runs, BandMath records the exact **Retail price** and **weighted-average unit cost** (`Unit price`) of every batch during **`+ STOCK`** across **`XS`, `S`, `M`, `L`, `XL`, `XXL`**, and **`N/A`** (for hats, posters, stickers, or vinyl) so your ROI metrics stay 100% historically accurate.
* **`CATALOG` (Custom Categories & Designs):** Create unlimited Merch Types (**`+ Create Your First Merch Type`** when empty, or **`+ Edit Types`** → **Merch Types** / **Modify Merch Types**) and use **`Create Item`** to define SKU/product metadata (name, category, sizes, and optional square artwork)—pricing is intentionally omitted here because **retail price and weighted-average unit cost are entered during `+ STOCK`**. Jump straight to **`+ STOCK`** from any item.

## 2. The Merch Store (Point-of-Sale System)

When the house lights come up and fifty fans rush the merch table at once, speed is everything:

* **Single-Tap Dynamic Cart:** Filter by category (`T-SHIRT`, `HAT`, `LIGHTER`, etc.) or search by design name. **Tap any price button** to add that size into your active cart—or **press and hold any row** to adjust stock right from the table.
* **Floating Cart Badge:** Tap the floating blue **Cart** button in the bottom-right corner whenever you're ready to check the fan out.
* **Atomic Inventory Reservation:** The instant an item is placed into an active cart, BandMath reserves that stock so two bandmates ringing up fans on separate phones can never double-sell the last Medium shirt.
* **Card (`Tap to Pay`), Cash & `Pay by QR Code` Checkout:** Accept [Tap to Pay on iPhone & Android](../Accept_Payments/01_Tap_to_Pay.md), [Stripe QR Codes](../Accept_Payments/02_Stripe_QR_Codes.md) (ideal for international tours), or [Physical Cash](../Accept_Payments/03_Accepting_Cash.md) with explicit custody selection (`Cashbox` or band member).
* **At-Cost Member Purchases, Tips & Discounts:** Toggle between **Retail** and **At Cost** for band member purchases, enter custom **Discount** amounts, or log fan **Tips** cleanly on checkout.
* **Customer Email Receipts (`Resend Customer Receipt`):** Collect customer emails (plus optional **Join Mailing List** opt-in) on checkout, or resend a receipt later straight from the merch order's **Transaction Detail** page.

![POS Checkout Cart](./assets/pos-checkout-cart.png)

## 3. Linking Cash & Card Merch Sales to a Show (Event Merch Windows)

You do **not** need to manually tag each merch sale to an event: every **Cash** or **Card** sale rung up in the **Merch Store** (with cash custody logged to **`Cashbox`** or a band member) during a show's **Merch Sales Time Window** (defaulting to `Evening (3 PM – 4 AM)`, or customizable via presets like `Show Day (12 AM – 4 AM)`, `Full Day (24h)`, and `Weekend Festival (48h)`) is automatically linked and attributed to that show in the [Multi-Band Closing Room](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md)—ready for net-of-tax, net-of-Stripe venue merch cut calculations without manual spreadsheet tallying.
