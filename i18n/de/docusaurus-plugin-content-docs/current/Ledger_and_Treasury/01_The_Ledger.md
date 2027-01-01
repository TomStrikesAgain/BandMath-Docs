# Das Ledger

Das Ledger ist das Herzstück von BandMath. Es ist ein System der doppelten Buchführung, das speziell auf die Anforderungen tourender Bands zugeschnitten ist.

## Transaction Feed & Transaktionen erfassen

Alle Finanzbewegungen laufen in deinem **Transaction Feed** zusammen (zweiter Tab in der unteren Band-Navigationsleiste). Du kannst Transaktionen nach Titel durchsuchen, nach **`ALL`**, **`INFLOW`**, **`EXPENSE`**, **`MERCH`** oder **`TRANSFER`** filtern und **`Group Daily Sales`** aktivieren, um einzelne Merch-Stand-Bestellungen zu übersichtlichen Tagessummen zusammenzufassen.

![Transaction Feed](./assets/transaction-feed.png)

Tippe in der unteren Navigationsleiste auf den mittleren Tab **`+` (`Add Transaction`)**, um zwischen **`EXPENSE`**, **`INCOME`** und **`TRANSFER`** zu wechseln:

### Income (Einnahmen)
Alles von nächtlichen Venue-Gagen über Bar-Beteiligungen bis hin zu Show-Garantien – sauber zugewiesen an **Band Bank**, **Cashbox** oder ein Bandmitglied.

![Add Income](./assets/add-modify-and-delete-transactions_02.png)

### Expenses (Ausgaben)
Sprit für den Van, Hotels, Tontechniker, Equipment-Reparaturen oder Verpflegung unterwegs – komplett mit optionalen **`+ Add Receipt`**-Belegfotos und sofortiger Vorschau der Aufteilung pro Person (`WHO OWES?`).

![Add Expense](./assets/add-modify-and-delete-transactions_01.png)

### Transfers (Umbuchungen)
Geldbewegungen zwischen **Band Bank**, **Cashbox**, **VAT Bank (`VAT RES.`)** oder einzelnen Bandmitgliedern (z. B. um das Start-Wechselgeld für den Merch-Stand einzulegen oder Bargeld nach dem Gig weiterzugeben).

![Add Transfer](./assets/add-modify-and-delete-transactions_03.png)

### Bearbeiten & Löschen
Jeder Standard-Ledger-Eintrag lässt sich über **Modify / Delete** (`SAVE CHANGES` oder `DELETE`) jederzeit prüfen und anpassen, damit deine Bücher stets der Realität entsprechen.

![Modify Transaction](./assets/shared-expenses-credits_01.png)

### Wiederkehrende Transaktionen & `RECURRING SCHEDULES`-Verwaltung {#recurring-transactions--recurring-schedules-manager}
Gib Proberaummiete, Van-Leasing, Lagerräume, Versicherungen oder laufende Band-Abos nie wieder jeden Monat neu ein:
* **`Repeat Transaction` aktivieren:** Wenn du unter **Add Transaction** eine **`EXPENSE`**, ein **`INCOME`** oder einen **`TRANSFER`** erfasst, aktiviere **`Repeat Transaction`** und wähle ein Intervall: **`Daily`**, **`Weekly`**, **`Every 2 Weeks`**, **`Monthly`**, **`Quarterly`** oder **`Yearly`** (mit automatischer Monatsende-Anpassung – z. B. 31. Jan. → 28./29. Feb. → 31. März – sowie einem optionalen **End Date**). BandMath verbucht jede geplante Ausführung am Fälligkeitstag automatisch in deinem Ledger.
* **Zeitpläne verwalten (`RECURRING SCHEDULES`):** Tippe in der Kopfzeile des **Transaction Feed** auf **`RECURRING SCHEDULES`**, um alle aktiven oder pausierten Zeitpläne samt nächstem Ausführungsdatum einzusehen. In einem einzigen Sheet kannst du Zeitpläne per **`PAUSE`** / **`RESUME`** pausieren oder fortsetzen, Rhythmus oder Enddatum über **`EDIT`** anpassen oder die Wiederholung über **`DELETE`** beenden (abgesichert durch einen eigenen Bestätigungsdialog).
* **Wiederholungs-Badge bei Ledger-Einträgen:** Automatisch gebuchte Transaktionen tragen in **Transaction Detail** ein Wiederkehr-Badge und lassen sich bearbeiten oder stoppen, ohne historische Ledger-Einträge zu löschen.

![Wiederkehrende Zeitpläne (Recurring Schedules)](./assets/recurring-schedules-sheet.png)

## Geteilte Ausgaben & Gutschriften

Touren ist Teamwork. Jedes Bandmitglied kann eine Ausgabe vorstrecken und sie auf eine beliebige Auswahl aktiver Mitglieder aufteilen (`Split by`). Ebenso kann jeder eine Barauszahlung vom Venue entgegennehmen und der gesamten Band ihren Anteil gutschreiben, während BandMath im **Transaction Detail** exakt festhält, wer das Geld verwahrt.

![Transaction Detail](./assets/shared-expenses-credits_02.png)

## Automatisierte Schuldenbereinigung (`Standings` → `Settle Up`) {#automated-debt-settlement}

Hier liegt die Magie von BandMath. Statt ein unübersichtliches Geflecht aus „Wer schuldet wem was“ (z. B. Schlagzeuger schuldet Sängerin Sprit, Sängerin schuldet Gitarristen Hotelanzahlung) aufzubauen, analysiert BandMath die Nettosalden aller Beteiligten über sämtliche Konten hinweg unter **Standings**.

Tippe auf eine beliebige Mitgliederzeile oder dein persönliches Standing-Banner, um **`Settle Up`** zu öffnen:
* **Optimierte Ausgleichszahlung:** Zeigt genau die minimal nötige Ausgleichsüberweisung (`z. B. Kika OWES Band Bank €25`) neben allen **Direct Balances** (**Band Bank**, **Cashbox**, **VAT Bank** und einzelne Bandmitglieder) sowie einklappbaren Gruppensalden.

![Settle Up Overview](./assets/automated-debt-settlement_01.png)

* **Zahlung erfassen (`Make a payment`):** Tippe auf **`RECORD PAYMENT`**, um Datum, **`Payment From`**, **`Pay to`**, **`Amount`** und **`Payment Method`** (**`Cash`**, **`Card`** oder **`Bank Transfer`**) mit einem Fingertipp zu verbuchen.

![Make a Payment](./assets/make-payment.png)

## Präzise Gewinnaufteilung (The Penny Catcher)

Wenn Ausgaben oder Einnahmen auf mehrere Mitglieder aufgeteilt werden, geht die Division selten glatt auf (`€10.00` geteilt durch 3 ergibt `€3.33333...`). Unser **[Penny Catcher Algorithmus](/de/docs/Ledger_and_Treasury/The_Penny_Catcher)** stellt sicher, dass Bruchteile von Cents niemals verloren gehen oder falsch gerundet werden – dein Ledger geht immer auf den exakten Cent auf.

## Show-Abrechnung & Mehrwertsteuer-Integration

Du musst eine Multi-Band-Show abrechnen, einen Venue-Merch-Cut berechnen oder Abendkassen-Tickets und gemeinsame Show-Kosten aufteilen? [The Closing Room](/de/docs/Events_and_Closing_Room/Multi_Band_Closing_Room) übernimmt die komplette Abendabrechnung in **`DEAL SHEET`** und bucht die exakte Auszahlung oder den Kostenanteil deiner Band direkt ins Ledger – inklusive Auswahl von **`Cash`**, **`Bank Transfer`** oder kombinierter Verwahrung zwischen **Cashbox**, **Band Bank** oder einem bestimmten Mitglied.

Wenn du Merch oder Tickets verkaufst, wird der konfigurierte Steueranteil automatisch in die **[VAT Bank](/de/docs/Ledger_and_Treasury/The_VAT_Bank)** (`VAT RES.`) zurückgelegt, damit du niemals versehentlich Steuergeld ausgibst, das dem Finanzamt zusteht.

![Event Settlement & Ledger Sync](./assets/shared-expenses-credits_03.png)
