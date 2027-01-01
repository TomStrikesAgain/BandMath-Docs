# Bargeld annehmen

Das Bargeldsystem von BandMath basiert auf eindeutiger **Kassenverwahrung (Cash Custody)**. Da BandMath jeden Cent verfolgt, den deine Band, Promoter-Agentur, dein Venue oder deine Tour einnimmt, dokumentiert die App am Ende des Abends genau, wer die physischen Geldscheine in Händen hält, damit alle Kontostände jederzeit stimmen.

## So nimmst du eine Barzahlung an

Wenn ein Fan am Merch-Stand oder an der Abendkasse bar bezahlt:
1. Stelle die Bestellung im **Merch Store** zusammen (oder tippe im Door Ticket POS auf **Add Ticket**) und öffne **`SHOPPING CART`**.
2. Wähle unter **`Payment Method`** die Option **`Cash`**.
3. **Verwahrung zuweisen (`SELECT PAYEE` / `Who received it?`):** Wähle **`Cashbox`** (die gemeinsame Merch-/Abendkasse) oder das konkrete Bandmitglied, das die Scheine physisch entgegennimmt.
4. Lege das Geld in die Kasse oder stecke es ein und schließe die Bestellung ab.

![Payee & Cash Custody Selector](./assets/cash-custody-selector.png)

## Wie das Ledger Barverwahrung verbucht

Wenn du Bargeld einem Bandmitglied (z. B. `James`) zuweist, vermerkt BandMath, dass James Band-Bargeld verwahrt – oder erhöht bei Auswahl von **`Cashbox`** den physischen Kassenbestand unter **Standings**:
* Verbucht den Verkaufserlös und leitet konfigurierte Steueranteile automatisch an **`VAT RES.` (VAT Bank)** weiter.
* Zieht verkaufte Merch-Größen vom **Merch Warehouse**-Bestand ab (oder zählt verkaufte Abendkassen-Tickets).
* Berechnet die Gewinnanteile automatisch über alle aktiven Merch-Cut-Mitglieder.
* Belastet die Verwahrungsstelle (**`Cashbox`** oder das jeweilige Mitglied), was sich später nahtlos über **`RECONCILE`** (`COUNT & RECONCILE PHYSICAL TILL`) oder **Settle Up** ausgleichen lässt.

:::tip Tür-Bargeld mehrerer Kassierer & Box Office Tills
Wenn ein **Promoter**, **Venue**, **Tour Manager**, ein **gekoppeltes Hardware-Terminal** oder eine **Band** Abendkassen-Tickets bar verkauft, verfolgt BandMath diese Barbeträge pro Verwahrer in **[Shift Reports & Cash Drops](../Events_and_Closing_Room/03_Door_Tickets_and_Bouncer_Mode.md)** und verrechnet bereits eingenommenes Bargeld automatisch mit der Endabrechnung in **[The Closing Room](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md)**. Für Touren mit Fremdwährungen siehe **[Multi-Currency Touring](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**.
:::
