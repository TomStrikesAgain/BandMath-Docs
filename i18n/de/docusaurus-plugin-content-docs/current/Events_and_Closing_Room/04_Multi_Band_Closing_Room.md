---
sidebar_position: 6
sidebar_label: The Closing Room & Abrechnung
---
# Der Multi-Band Closing Room & die Abendabrechnung

Am Ende der Nacht sollte die Abrechnung einer Show weder eine kaputte Excel-Tabelle noch bekritzelte Zettel erfordern. BandMaths **Closing Room** (`Event Details` → **`DEAL SHEET`**) verbindet **Promoter**, **Venue**, **Tour Manager** und jede **Band** auf dem Billing in einem gemeinsamen, mathematisch geprüften Abrechnungs-Ledger.

![Promoter Master Deal Sheet](./assets/closing-room-deal-sheet.png)

---

## 1. Master Deal Sheet (Promoter / Haus) vs. Band-Privatsicht

Nicht jede Partei muss die vertragliche Gage einer anderen Band sehen:
* **Organisator- / Master Deal Sheet (Promoter, Venue, Tour Manager):** Bietet ein **`SWITCH`**-Dropdown (`Deal sheet 5 of 6`), um zwischen der Gesamtübersicht für Promoter/Venue und dem individuellen Deal Sheet jeder Band zu wechseln, **`$ FLAT FEE`**-Garantien zu verwalten, aufgeschlüsselte Venue Merch Cuts zu prüfen, die **`Settlement Checklist (Nightly Closeout)`** abzuhaken, das **`Merch Window`** anzupassen, **`CASHBOX & NIGHTLY CLOSEOUT`**-Einträge (`+ INCOME`) zu buchen und Abschlussberichte zu versenden.
* **Band-Privatsicht:** Zeigt **`PRIVATE DEAL VIEW • MANAGED BY ...`** mit euren transparenten Splits (`Web Ticket Sales`, `Door Sales`, `Venue Merch Cut`), **`TOTAL DEAL PAYOUT`**, Abrechnungsstatus (**`SETTLED`**) und aktivem **`Merch Window`**, während vertrauliche Gagen anderer Acts privat bleiben.

![Band Private Deal Sheet View](./assets/band-deal-sheet.png)

---

## 2. Garantien, Shared Show Pot, Spenden (`Donations`) & Venue Merch Cuts

In **`DEAL SHEET`** kombinieren Veranstalter Ticket-Splits, Festgagen, gemeinsame Produktionskosten, Fan-**Spenden (`Donations`)** und Merch-Beteiligungen sauber an einem Ort:

* **Festgarantien & Saalmiete (`$ FLAT FEE`):** Wähle Schnellvorlagen (`€100`, `€200`, `€300`, `€500` oder `Custom`) und lege fest, ob **Venue** oder **Promoter** zahlt.

![Flat Guarantee Term Sheet](./assets/flat-deal-term.png)

* **Gemeinsame Produktionskosten (2-Schritt-Workflow):**
  1. Öffne **`BILL & INFO`** → tippe auf **`+ ADD`** → **`Sound / Crew`**, um Tontechnik, Security oder Produktionscrew zur Show hinzuzufügen.
  2. Öffne **`DEAL SHEET`** → tippe auf **`SWITCH`**, um das Deal Sheet dieser Crew-Position auszuwählen → tippe auf **`FLAT PAY`** → wähle **`Shared Across Bands`**, um das Produktionshonorar gleichmäßig auf das Line-up aufzuteilen (mit automatischer Cent-Rundung durch **[Penny Catcher](/de/docs/Ledger_and_Treasury/The_Penny_Catcher)** und Live-Neuberechnung, falls eine Band erst mitten am Abend beitritt).
* **Shared Show Pot, `EXTRA PAY` & `Donations` (`1/N`, `%`, Fixed):** Teile gemeinsame Produktionskosten oder gemeinsame Einnahmen – einschließlich **`Donations`** (Bar-/Karten-Spenden und Pay-what-you-can-Sammlungen über **`+ INCOME`**) – auf das Line-up auf, mit automatischer Cent-Rundung durch **[Penny Catcher](/de/docs/Ledger_and_Treasury/The_Penny_Catcher)** und Live-Neuberechnung, falls eine Band erst mitten am Abend beitritt. Im **`DEAL SHEET`** öffnet **`EXTRA PAY`** (sowie der Bar-Bonus-Shortcut auf der Artist-Card) **`ADD SHOW POT INCOME`** mit Prozentrechner, Schieberegler und Auto-Balance.
* **Ticket-Split-Sheet (`TICKET SPLIT` — `WEB SALES` & `DOOR SALES`):** Direkt nach **`MERCH CUTS`** im **`DEAL SHEET`** sichtbar, verteilt **`TICKET SPLIT`** Online-Vorverkauf und Abendkasse in einem Schritt über das Billing:
  * **Getrennte Tabs `WEB SALES` & `DOOR SALES`:** Wechsle zwischen Online-Tickets und Türverkauf mit Live-Ticketzahl und Netto-/Brutto-Summen.
  * **Berechnungsbasis (`Net of VAT` / `Gross` + `Deduct Stripe`):** Lege fest, ob vor oder nach Ticket-USt. geteilt wird und ob Stripe-Gebühren vorab abgezogen werden.
  * **`SHOW FORMULA PRESETS`:** **`100% Own Links`** *(Web Sales: jeder behält 100 % seiner eigenen **[Attribution-Link-Verkäufe](/de/docs/Events_and_Closing_Room/Online_Ticketing_and_Promoter_Links)**)*, **`Split Evenly`** *(gleichmäßige Aufteilung)*, **`Pro-Rata by Sales`** *(anteilig nach Link-Verkäufen, mit Fallback auf Gleichverteilung bei 0 Link-Verkäufen)* und **`Custom`** *(freie Prozentsätze; über 100 % wechselt der Button auf **`BALANCE`**)*.
  * **`House Remainder` & `✓ APPLY DEALS`:** Teilnehmer aktivieren/deaktivieren, **`Assigned`** vs. **`House Remainder`** prüfen und mit **`✓ APPLY DEALS`** auf alle Deal Sheets anwenden.

![Ticket Split Sheet](./assets/ticket-split-sheet.png)
* **Venue Merch Cuts (Hall Fees) & Aufschlüsselungen (`MERCH CUTS`):** Promoter, Venues und Tour Manager haben allesamt die vollständige **`MERCH CUTS`**-Konfiguration direkt innerhalb von **`DEAL SHEET`** *(Hinweis: die Schaltfläche `MERCH CUTS` wird automatisch freigeschaltet, sobald mindestens eine Band mit Merch-Kategorien dem Billing beigetreten ist)*. Konfiguriere feste oder individuelle Hallenprozente (**`10%`**, **`15%`**, **`20%`**, **`25%`**, **`Custom`**), schalte **`Net of Tax`** und **`Less Stripe`** um und wähle pro Band exakt aus, welche Merch-Kategorien unter **`VENUE MERCH CUTS (HALL FEES)`** einbezogen werden. BandMath summiert alle POS-Merch-Bestellungen im konfigurierten **Merch Window** und prüft die exakten Artikel-/COGS-/Gewinnsummen unter **`MERCH BREAKDOWN`**.

![Venue Merch Cuts Sheet](./assets/venue-merch-cuts-sheet.png)

![Event Merch Breakdown Sheet](./assets/event-merch-breakdown.png)

---

## 3. Multi-Custodian-Verrechnung & Ledger-Buchung

Da Tickets online von einem Veranstalter und an der Tür von mehreren Kassenführern verkauft werden können, berechnen Deal Sheets automatisch Netto-Auszahlungsumschläge – Ticketanteile und Garantien werden gutgeschrieben, während gemeinsame Produktionskosten, Venue Merch Cuts und bereits von dieser Partei eingenommenes Tür-Bargeld oder Kartenzahlungen direkt verrechnet werden.

Sobald ein Abrechnungsposten als abgerechnet markiert wird:
* **Verwahrungs-Tracking (`Cash` vs. `Bank Transfer` / Split-Tender):** Lege fest, ob der Betrag in **`Band Bank`**, **`Cashbox`** oder in der Tasche eines konkreten aktiven Bandmitglieds gelandet ist.
* **Sofortiger Band-Ledger-Sync:** Dein **Transaction Feed** und deine **Standings** aktualisieren sich automatisch (`Show Payout` + `Cashbox` / Mitgliederverwahrung) – ganz ohne doppelte Dateneingabe.

---

## 4. Finale Abschlussabrechnungen per E-Mail mit einem Tipp

Sobald die **`Settlement Checklist`** abgeschlossen ist, tippt die abrechnende Person ganz unten in **`DEAL SHEET`** auf **`Email Final Closing Receipts`**:
* BandMath versendet datenschutzkonforme, buchhaltungsfertige HTML-Abschlussabrechnungen an Venue, Promoter, Tour Manager und jede Band auf dem Billing (einschließlich unverknüpfter/Offline-Band-Slots mit hinterlegter E-Mail-Adresse).
* Ändern sich Deal-Konditionen, Show-Pot-Posten oder Abrechnungsstatus nach dem Versand, zeigt BandMath ein **Stale-Receipt-Badge** als Erinnerung, aktualisierte Abrechnungen erneut zu senden.

:::tip Internationale Touring-Bands (abweichende Heimatwährung)
Da ein Multi-Band Closing Room in einer einzigen gemeinsamen Währung arbeitet, bleiben Gastbands aus dem Ausland mit anderer Home Currency als **Offline-/unverknüpfte Slots** mit ihrer E-Mail-Adresse auf dem Deal Sheet des Veranstalters. Sie erhalten trotzdem per E-Mail das vollständige, aufgeschlüsselte **Event Closing Statement** in der lokalen Show-Währung und verbuchen ihre umgerechnete Auszahlung im eigenen Heimatwährungs-Ledger! Siehe **[Multi-Currency Touring](/docs/Touring_Playbooks/cross-border-touring-one-home-currency#b-foreign-venue-closing-rooms-vs-diy-headline-shows-abroad)**.
:::
