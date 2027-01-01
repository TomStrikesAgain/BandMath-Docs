# Merch Warehouse & Merch Stand

BandMath bietet ein komplettes, tourtaugliches Merchandise- und Kassensystem (POS), das auf zwei eng verzahnten Bereichen aufbaut: dem **Merch Warehouse** (oben rechts im Hamburger-Menü **`≡`**, wo du deinen Katalog anlegst, Bestände einbuchst und die Lagerbewertung in Echtzeit verfolgst) und dem **Merch Store / Merch Stand** (vierter Tab in deiner unteren Navigationsleiste, wo du Fans am Stand abkassierst).

## 1. `CATALOG` (Merch-Typen & Artikel anlegen)

Öffne **`Menu (≡)` → `Merch Warehouse` → `CATALOG`**, um dein Tour-Sortiment einzurichten:

* **Unbegrenzte eigene Kategorien:** Erstelle unbegrenzt viele Merch-Typen (**`+ Create Your First Merch Type`**, solange der Katalog leer ist, oder **`+ Edit Types`** → **Merch Types** / **Modify Merch Types**) für Shirts, Vinyl, Poster, Caps, Sticker und mehr.
* **Artikeldetails zuerst, Preise pro Charge:** Nutze **`Create Item`**, um Artikeldetails (Name, Kategorie, Größen und optionales quadratisches Artwork) festzulegen. Preise werden hier bewusst weggelassen, da **Verkaufspreis und gewichteter durchschnittlicher Stückpreis erst bei `+ STOCK` erfasst werden**.
* **Direktsprung zum Nachbuchen:** Springe direkt aus jedem Katalog-Artikel zu **`+ STOCK`**, sobald eine neue Druckauflage eintrifft.

![Merch Warehouse Katalog](./assets/merch-warehouse-catalog.png)

## 2. `ADD STOCK` (Chargenmengen, Verkaufspreis & gewichteter Stückpreis)

Da sich Produktionspreise beim Pressen von Vinyl oder Nachdrucken von Shirts zwischen Auflagen ändern, speichert BandMath die historische Chargen-Kalkulation im Tab **`ADD STOCK`**:

* **Exakte Chargen-Kalkulation:** Erfasse Stückzahlen über **`XS`, `S`, `M`, `L`, `XL`, `XXL`** und **`N/A`** (für Caps, Poster, Sticker oder Vinyl) zusammen mit dem **Retail price** und dem **gewichteten durchschnittlichen Stückpreis** (`Unit price`).
* **Historisch exakter ROI:** Jede Charge aktualisiert deine Kostenbasis sauber, sodass **Stock Value**, **Potential Profit** und **ROI** über alle Nachdrucke hinweg zu 100 % präzise bleiben.

![Merch Warehouse Bestand hinzufügen](./assets/merch-warehouse-add-stock.png)

## 3. `Merch Stand` (`Merch Store` — Fans am Stand abkassieren)

Wenn das Saallicht angeht und fünfzig Fans gleichzeitig zum Merch-Stand strömen, öffne den vierten Tab (**`Merch Store`**) in deiner unteren Navigationsleiste:

* **Dynamischer 1-Tap-Warenkorb:** Filtere nach Kategorie (`T-SHIRT`, `HAT`, `LIGHTER` usw.) oder suche nach dem Design-Namen. **Tippe auf einen beliebigen Preis-Button**, um diese Größe direkt in deinen aktiven Warenkorb zu legen – oder **halte eine Zeile gedrückt**, um den Bestand sofort am Stand anzupassen.
* **Schwebendes Cart-Badge:** Tippe unten rechts auf den schwebenden blauen **Cart**-Button, sobald du den Fan abkassieren möchtest.
* **Atomare Bestandsreservierung:** Sobald ein Artikel in einem aktiven Warenkorb liegt, reserviert BandMath diesen Bestand sofort, damit zwei Bandmitglieder an getrennten Smartphones niemals das letzte Medium-Shirt doppelt verkaufen.

![Merch Stand Dashboard](./assets/merch-stand-dashboard.png)

## 4. `POS Checkout Cart` (Tap to Pay, Bargeld, QR-Code, At Cost, Trinkgeld & Belege)

Im Checkout-Warenkorb verbuchst du jeden Verkauf sauber und ohne Tabellenkalkulation:

* **Checkout per Karte (`Tap to Pay`), Bargeld (`Cash`) & `Pay by QR Code`:** Akzeptiere [Tap to Pay auf iPhone & Android](/de/docs/Merch_and_Payments/Tap_to_Pay), [Stripe QR Codes](/de/docs/Merch_and_Payments/Stripe_QR_Codes) (ideal für internationale Touren—mit **`Copy Payment Link`** zum direkten Teilen des Stripe-Checkout-Links und **`Check Payment Status`** zur Zahlungsbestätigung und zum Öffnen des **automatischen E-Mail-Belegdialogs**) oder [physisches Bargeld](/de/docs/Merch_and_Payments/Accepting_Cash) mit klarer Kassenverwahrung (`Cashbox` oder Bandmitglied).
* **Einkäufe zum Selbstkostenpreis, Trinkgeld & Rabatte:** Schalte für Käufe von Bandmitgliedern zwischen **Retail** und **At Cost** um, gib individuelle **Discount**-Beträge ein oder erfasse Fan-**Tips** sauber direkt im Checkout.
* **Kundenbelege per E-Mail (`Resend Customer Receipt`):** Erfasse E-Mail-Adressen beim Checkout (inklusive optionalem **Join Mailing List**-Opt-in) oder sende einen Beleg später direkt über die **Transaction Detail**-Seite der Merch-Bestellung erneut zu.

![POS Checkout Warenkorb](./assets/pos-checkout-cart.png)

## 5. `STOCK` (Echtzeit-Lagerwert, Gewinnpotenzial, ROI & Nachbestell-Empfehlungen)

Unter **`Menu (≡)` → `Merch Warehouse` → `STOCK`** dient BandMath als dein Echtzeit-Lageranalyse-Tool – und berechnet Warenwert, Gewinnpotenzial und Nachbestell-Dringlichkeit deiner physischen Merch-Kisten:

* **Wichtige Kennzahlen (`INVENTORY SUMMARY`):**
  * **Warenwert (`STOCK VALUE`):** Die gesamten Einkaufs- bzw. Produktionskosten, die du für die aktuell vorrätigen Einheiten bezahlt hast.
  * **Potenzieller Gewinn (`POT. PROFIT`):** Der gesamte Reingewinn, den du erzielst, sobald jeder vorrätige Artikel zum festgelegten Verkaufspreis verkauft wird.
  * **Gesamtstückzahl (`TOTAL UNITS`):** Alle physischen Einheiten auf Lager über sämtliche Kategorien und Größen hinweg.
  * **Kapitalrendite (`ROI`):** Erwartete Rendite auf das eingesetzte Kapital basierend auf Einstandskosten vs. Verkaufspreis (z. B. bedeutet `112.6%`, dass jede `€100` Lagerwert zusätzlich zu deinem Einsatz `€112.60` Gewinn einbringt).
* **Verteilung nach Merch-Typ & Größe:** Sieh die Gesamtstückzahl pro Produkttyp (**Merch Type Distribution**, z. B. `T-shirt: 173 · Lighter: 19 · Hat: 4`) und die zusammengefassten Bekleidungsbestände nach Größe (**Size Distribution (Units)**: `XS`, `S`, `M`, `L`, `XL`, `XXL`), damit du fehlende M- oder L-Größen erkennst, bevor der Van beladen wird.
* **Lagerwarnungen & Nachbestell-Empfehlungen:** Das Panel **`Recommendations`** überwacht die Abverkaufsgeschwindigkeit der letzten Shows und markiert schnell abverkaufte Artikel, die bald ausverkauft sind (z. B. *„Du hast nur noch 4 Stück übrig. In 1 Show bist du ausverkauft!“*). Passe den Schwellenwert **`Shows until stock alert`** direkt in der Karte an die Lieferzeit deiner Druckerei an.

![Merch Warehouse Stock Ansicht](./assets/merch-warehouse-stock.png)

## 6. `UPDATE INVENTORY DETAILS` (Bearbeitung auf Tour) & Event Merch Windows

* **Aufschlüsselung nach Design & Schnellbearbeitung:** Der untere Bereich von **`STOCK`** listet jedes aktive Design und jede Größenvariante mit exakter Stückzahl, Verkaufspreis und Gesamtwert pro Größenzeile auf. Wenn du in einer Kiste noch ein zusätzliches Shirt findest oder mitten auf der Tour Preise anpassen möchtest, **tippe einfach auf eine beliebige Artikelzeile**, um das Sheet **`UPDATE INVENTORY DETAILS`** hochzuziehen – und aktualisiere **Quantity**, **Retail Price** oder **Unit Cost** sofort über **`SAVE UPDATES`**.
* **Automatische Event Merch Windows:** Du musst Merch-Verkäufe **nicht** manuell einem Event zuordnen: Jeder im **Merch Store** verbuchte **Cash**- oder **Card**-Verkauf (bei Barzahlung mit hinterlegter Verwahrung auf **`Cashbox`** oder einem Bandmitglied) während des **Merch Sales Time Window** einer Show (standardmäßig `Evening (3 PM – 4 AM)` oder anpassbar über Vorlagen wie `Show Day (12 AM – 4 AM)`, `Full Day (24h)` und `Weekend Festival (48h)`) wird automatisch verknüpft und dieser Show im [Multi-Band Closing Room](/de/docs/Events_and_Closing_Room/Multi_Band_Closing_Room) zugeordnet – bereit für die Berechnung von Venue-Merch-Cuts nach Steuern und Stripe-Gebühren ohne manuelles Tabellen-Zählen.

![Update Inventory Details Sheet](./assets/merch-update-qty.png)
