# Merch Warehouse & Merch Stand

BandMath provides a complete, touring-grade merchandise management and Point-of-Sale ecosystem built around two connected spaces: the **Merch Warehouse** (inside the top-right Hamburger Menu **`≡`** where you build your catalog, add stock batches, and track real-time inventory valuation) and the **Merch Store / Merch Stand** (fourth tab on your bottom navigation bar where you ring up fans at the show).

## 1. `CATALOG` (Creating Merch Types & Items)

Open **`Menu (≡)` → `Merch Warehouse` → `CATALOG`** to set up your tour merchandise lineup:

* **Unlimited Custom Categories:** Create unlimited Merch Types (**`+ Create Your First Merch Type`** when empty, or **`+ Edit Types`** → **Merch Types** / **Modify Merch Types**) for T-shirts, vinyl, posters, hats, stickers, and more.
* **Item Details First, Pricing per Batch:** Use **`Create Item`** to define item details (name, category, sizes, and optional square artwork). Pricing is intentionally omitted here because **retail price and weighted-average unit cost are entered during `+ STOCK`**.
* **Fast Jump to Restock:** Tap **`+ STOCK`** directly from any item in your catalog whenever a new print run arrives.

![Merch Warehouse Catalog](./assets/merch-warehouse-catalog.png)

## 2. `ADD STOCK` (Batch Quantities, Retail Price & Weighted-Average Unit Cost)

Because pressing vinyl or screen-printing shirts changes price between print runs, BandMath tracks historical batch costing on the **`ADD STOCK`** tab:

* **Exact Batch Costing:** Enter quantities across **`XS`, `S`, `M`, `L`, `XL`, `XXL`**, and **`N/A`** (for hats, posters, stickers, or vinyl), along with the batch's **Retail price** and **weighted-average unit cost** (`Unit price`).
* **Historically Accurate ROI:** Every batch updates your cost basis cleanly so your **Stock Value**, **Potential Profit**, and **ROI** metrics stay 100% accurate across multiple print runs.

![Merch Warehouse Add Stock](./assets/merch-warehouse-add-stock.png)

## 3. `Merch Stand` (`Merch Store` — Ringing Up Fans at the Gig)

When the house lights come up and fifty fans rush the merch table at once, switch to the fourth tab (**`Merch Store`**) on your bottom navigation bar:

* **Single-Tap Dynamic Cart:** Filter by category (`T-SHIRT`, `HAT`, `LIGHTER`, etc.) or search by design name. **Tap any price button** to add that size into your active cart—or **press and hold any row** to adjust stock right from the table.
* **Floating Cart Badge:** Tap the floating blue **Cart** button in the bottom-right corner whenever you're ready to check the fan out.
* **Atomic Inventory Reservation:** The instant an item is placed into an active cart, BandMath reserves that stock so two bandmates ringing up fans on separate phones can never double-sell the last Medium shirt.

![Merch Stand Dashboard](./assets/merch-stand-dashboard.png)

## 4. `POS Checkout Cart` (Tap to Pay, Cash, QR Code, At Cost, Tips & Receipts)

Inside the checkout cart, ring up every sale cleanly without spreadsheets:

* **Card (`Tap to Pay`), Cash & `Pay by QR Code` Checkout:** Accept [Tap to Pay on iPhone & Android](../Accept_Payments/01_Tap_to_Pay.md), [Stripe QR Codes](../Accept_Payments/02_Stripe_QR_Codes.md) (ideal for international tours—with **`Copy Payment Link`** to share the Stripe Checkout URL directly and **`Check Payment Status`** to confirm payment and open the **auto email receipt dialog**), or [Physical Cash](../Accept_Payments/03_Accepting_Cash.md) with explicit custody selection (`Cashbox` or band member).
* **At-Cost Member Purchases, Tips & Discounts:** Toggle between **Retail** and **At Cost** for band member purchases, enter custom **Discount** amounts, or log fan **Tips** cleanly on checkout.
* **Customer Email Receipts (`Resend Customer Receipt`):** Collect customer emails (plus optional **Join Mailing List** opt-in) on checkout, or resend a receipt later straight from the merch order's **Transaction Detail** page.

![POS Checkout Cart](./assets/pos-checkout-cart.png)

## 5. `STOCK` (Real-Time Inventory Value, Potential Profit, ROI & Restock Recommendations)

Back inside **`Menu (≡)` → `Merch Warehouse` → `STOCK`**, BandMath serves as your real-time inventory analyzer—calculating the financial weight, profit potential, and restock urgency of your physical merch boxes:

* **Key Insights (`INVENTORY SUMMARY`):**
  * **Stock Value (`STOCK VALUE`):** The total wholesale cost you paid to manufacture or print the units currently on hand.
  * **Potential Profit (`POT. PROFIT`):** The total pure profit you stand to make once every item currently in stock sells at its set retail price.
  * **Total Units (`TOTAL UNITS`):** Total physical units in stock across every category and size.
  * **Return on Investment (`ROI`):** Expected return on capital based on current cost vs. retail price (e.g., `112.6%` means every `€100` in stock returns `€112.60` in profit on top of your cost).
* **Merch Type & Size Distributions:** View total units per product type (e.g., `T-shirt: 173 · Lighter: 19 · Hat: 4`) and aggregated apparel counts across sizes (`XS`, `S`, `M`, `L`, `XL`, `XXL`) so you spot missing Medium or Large sizes before loading the van.
* **Stock Alert Recommendations:** The **`Recommendations`** panel monitors sales velocity across recent shows and flags fast-selling items at risk of selling out (e.g., *"You only have 4 left. You will run out in 1 show!"*). Adjust the **`Shows until stock alert`** threshold directly inside the card to match your printer's turnaround time.

![Merch Warehouse Stock View](./assets/merch-warehouse-stock.png)

## 6. `UPDATE INVENTORY DETAILS` (Mid-Tour Edits) & Event Merch Windows

* **Design-by-Design Breakdown & Quick Edits:** The lower section of **`STOCK`** lists every active design and size variation with exact unit counts, retail prices, and total retail value per size row. If you count an extra shirt in a box or need to adjust pricing mid-tour, **tap any item row** to slide up the **`UPDATE INVENTORY DETAILS`** sheet—updating **Quantity**, **Retail Price**, or **Unit Cost** immediately (`SAVE UPDATES`).
* **Automatic Event Merch Windows:** You do **not** need to manually tag each merch sale to an event: every **Cash** or **Card** sale rung up in the **Merch Store** (with cash custody logged to **`Cashbox`** or a band member) during a show's **Merch Sales Time Window** (defaulting to `Evening (3 PM – 4 AM)`, or customizable via presets like `Show Day (12 AM – 4 AM)`, `Full Day (24h)`, and `Weekend Festival (48h)`) is automatically linked and attributed to that show in the [Multi-Band Closing Room](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md)—ready for net-of-tax, net-of-Stripe venue merch cut calculations without manual tallying.

![Update Inventory Details Sheet](./assets/merch-update-qty.png)
