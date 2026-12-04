# Merch Stand & Das Merch Warehouse

BandMath bietet ein komplettes, tourtaugliches Merchandise- und Kassensystem (POS), das auf zwei eng verzahnten Bereichen aufbaut: dem **Merch Warehouse** (oben rechts im Hamburger-Menü **`≡`**, wo du Lagerwert, Zugänge und deinen Katalog verwaltest) und dem **Merch Store / Merch Stand** (vierter Tab in deiner unteren Navigationsleiste, wo du Fans am Stand abkassierst).

## 1. Das Merch Warehouse (`STOCK`, `ADD STOCK` & `CATALOG`)

Öffne **`Menu (≡)` → `Merch Warehouse`**, um dein gesamtes Tourlager über drei dedizierte Tabs zu steuern:

* **`STOCK` (Lagerbewertung & Nachbestellwarnungen):** Sieh deinen gesamten **Stock Value** (Lagerwert), **Potential Profit** (potenzieller Gewinn), **Total Units** (Gesamtstückzahl), den erwarteten **ROI**, **Merch Type & Size Distributions** sowie automatische **Recommendations**, die schnell abverkaufte Artikel melden (`Shows until stock alert`). Siehe auch den vollständigen [Leitfaden für Merch Warehouse & Inventory Analyzer](./04_Inventory_Analyzer.md).
* **`ADD STOCK` (Historische Chargen-Kalkulation):** Da sich Produktionspreise beim Pressen von Vinyl oder Nachdrucken von Shirts zwischen Auflagen ändern, speichert BandMath den exakten **Unit price** und **Retail price** jeder Charge über **`XS`, `S`, `M`, `L`, `XL`, `XXL`** und **`N/A`** (für Caps, Poster, Sticker oder Vinyl), sodass deine ROI-Werte dauerhaft exakt bleiben.
* **`CATALOG` (Eigene Kategorien & Designs):** Erstelle unbegrenzt viele Merch-Typen (**`+ Create Your First Merch Type`**, solange der Katalog leer ist, oder **`+ Edit Types`** → **Merch Types** / **Modify Merch Types**), lade quadratische Artworks pro Design hoch, benenne Artikel um oder springe direkt zu **`+ STOCK`**.

## 2. Der Merch Store (Point-of-Sale-Kassensystem)

Wenn das Saallicht angeht und fünfzig Fans gleichzeitig zum Merch-Stand strömen, zählt jede Sekunde:

* **Dynamischer 1-Tap-Warenkorb:** Filtere nach Kategorie (`T-SHIRT`, `HAT`, `LIGHTER` usw.) oder suche nach dem Design-Namen. **Tippe auf einen beliebigen Preis-Button**, um diese Größe direkt in deinen aktiven Warenkorb zu legen – oder **halte eine Zeile gedrückt**, um den Bestand sofort am Stand anzupassen.
* **Schwebendes Cart-Badge:** Tippe unten rechts auf den schwebenden blauen **Cart**-Button, sobald du den Fan abkassieren möchtest.
* **Atomare Bestandsreservierung:** Sobald ein Artikel in einem aktiven Warenkorb liegt, reserviert BandMath diesen Bestand sofort, damit zwei Bandmitglieder an getrennten Smartphones niemals das letzte Medium-Shirt doppelt verkaufen.
* **Checkout per Karte (`Tap to Pay`), Bargeld (`Cash`) & `Pay by QR Code`:** Akzeptiere [Tap to Pay auf iPhone & Android](../Accept_Payments/01_Tap_to_Pay.md), [Stripe QR Codes](../Accept_Payments/02_Stripe_QR_Codes.md) (ideal für internationale Touren) oder [physisches Bargeld](../Accept_Payments/03_Accepting_Cash.md) mit klarer Kassenverwahrung (`Cashbox` oder Bandmitglied).
* **Einkäufe zum Selbstkostenpreis, Trinkgeld & Rabatte:** Schalte für Käufe von Bandmitgliedern zwischen **Retail** und **At Cost** um, gib individuelle **Discount**-Beträge ein oder erfasse Fan-**Tips** sauber direkt im Checkout.
* **Kundenbelege per E-Mail (`Resend Customer Receipt`):** Erfasse E-Mail-Adressen beim Checkout (inklusive optionalem **Join Mailing List**-Opt-in) oder sende einen Beleg später direkt über die **Transaction Detail**-Seite der Merch-Bestellung erneut zu.

![POS Checkout Cart](./assets/pos-checkout-cart.png)

## 3. Bar- & Karten-Merch-Verkäufe einer Show zuordnen (Event Merch Windows)

Du musst Merch-Verkäufe **nicht** manuell einem Event zuordnen: Jeder im **Merch Store** verbuchte **Cash**- oder **Card**-Verkauf (bei Barzahlung mit hinterlegter Verwahrung auf **`Cashbox`** oder einem Bandmitglied) während des **Merch Sales Time Window** einer Show (standardmäßig `Evening (3 PM – 4 AM)` oder anpassbar über Vorlagen wie `Show Day (12 AM – 4 AM)`, `Full Day (24h)` und `Weekend Festival (48h)`) wird automatisch verknüpft und dieser Show im [Multi-Band Closing Room](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md) zugeordnet – bereit für die Berechnung von Venue-Merch-Cuts nach Steuern und Stripe-Gebühren ohne manuelles Tabellen-Zählen.
