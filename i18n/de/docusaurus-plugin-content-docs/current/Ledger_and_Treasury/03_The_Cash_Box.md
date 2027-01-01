# Die Cash Box (`Cashbox`)

Wenn du eine Band in BandMath einrichtest, wird automatisch ein dauerhaftes Systemkonto namens **Cash Box (`Cashbox`)** angelegt.

Während die **[Band Bank](/de/docs/Ledger_and_Treasury/The_Band_Bank)** digitales Guthaben auf eurem gemeinsamen Geschäftskonto abbildet, steht die **Cash Box** für die **tatsächlichen physischen Geldscheine und Münzen** in eurer Merch-Kasse oder Tour-Geldtasche – prominent angezeigt unter **`BAND TREASURY` → `CASHBOX`** auf **Standings**.

:::danger Erstelle niemals ein Shadow Profile für deine Cash Box
Deine integrierte **`Cashbox`** ist ein Systemkonto, das automatisch von Ausgaben- und Gewinnaufteilungen zwischen Mitgliedern ausgeschlossen ist. Erstelle **niemals** ein [Shadow Profile](/de/docs/Team_Management/Shadow_Profiles) namens *„Merch Cashbox“* – BandMath behandelt Shadow Profiles wie menschliche Bandmitglieder und würde deiner Metallkasse sonst `1/N` jeder Tankrechnung belasten und ihr einen Anteil am Merch-Gewinn gutschreiben!
:::

---

## Warum brauchen wir eine Cash Box?

Wenn du Merch oder Abendkassen-Tickets gegen Bargeld verkaufst, liegt dieses Geld physisch in eurer Kasse, bis es eingezahlt oder aufgeteilt wird:
* Wenn du einen Barverkauf direkt einem Mitglied zuweist, geht BandMath davon aus, dass diese Person das Bargeld privat eingesteckt hat.
* Wenn du unter **`SELECT PAYEE` / `Received by`** hingegen **`Cashbox`** wählst, bleibt dein Kassenbestand sauber von den Taschen einzelner Mitglieder getrennt, bis du die Scheine einzahlst oder übergibst.

---

## So nutzt du die Cash Box

### 1. Start-Wechselgeld einlegen (`The Merch Float`)
Wenn ein Bandmitglied (**Alice**) vor Einlass `€100.00` in Wechselgeld-Scheinen in die Tasche legt, öffne **Add Transaction (`+`) → `TRANSFER`** und buche **`Alice` → `Cashbox`** über `€100.00`. Alice erhält sofort `+€100.00` Guthaben unter **Standings**, und `Cashbox` zeigt `€100.00`.

### 2. Barverkäufe annehmen & Ausgaben direkt aus der Kasse zahlen
* **Barverkäufe:** Wähle im **Merch Store** oder Door POS **`Cash`** → **`Cashbox`**.
* **Barausgaben:** Wenn du Bargeld aus der Tasche nimmst, um Stagehands, Tontechniker oder Maut zu bezahlen, öffne **Add Transaction (`+`) → `EXPENSE`** und wähle **`Paid by: Cashbox`**.

:::note Physikalisches Gesetz: Die Cash Box kann nicht ins Minus gehen (`>= 0`-Untergrenze)
Da in einer physischen Geldkassette keine negativen Geldscheine liegen können, verhindert BandMath jede **Expense** oder jeden **Transfer** (`Paid by: Cashbox`), die den aktuellen `Cashbox`-Bestand übersteigen würden. Buche immer zuerst deinen **Merch Float** (`Transfer → Cashbox`) oder deine Barverkäufe ein – oder wähle das Bandmitglied aus, das aus eigener Tasche vorgestreckt hat!
:::

### 3. Kassensturz & Einzahlung per 1-Tap (`Standings` → `RECONCILE`)
Am Ende des Abends (oder nach dem Umtauschen von Fremdwährung auf einer Auslandstour) tippe direkt auf der **Cashbox**-Karte unter **Standings** auf **`RECONCILE`**, um **`COUNT & RECONCILE PHYSICAL TILL`** zu öffnen:

![Count & Reconcile Physical Till Sheet](./assets/reconcile-cashbox.png)

1. **`COUNTED CASH VALUE` eingeben:** Tippe den exakt gezählten Bargeldbetrag in der Kasse (oder deinen umgerechneten Betrag in Heimatwährung) ein. BandMath berechnet die **Variance** (Abweichung) live (`Balanced`, Überschuss oder Fehlbetrag).
2. **Einzahlen / Entnehmen (`DEPOSIT ALL`):** Tippe auf **`DEPOSIT ALL`** (oder gib eine Teil-Einzahlung ein, damit dein Start-Wechselgeld unter **`Ending Cashbox Balance (Retained Float)`** in der Kasse bleibt) und wähle aus, wer das Geld übernimmt (**Band Bank** oder ein bestimmtes Mitglied).
3. **Optionale Notiz hinzufügen & speichern:** BandMath bucht mit einem Tipp atomar sowohl die Umbuchung hinaus als auch eine eventuelle `"FX & Till Reconciliation"`-Differenzbuchung anteilig auf alle Merch-Cut-Mitglieder!

:::tip Mit fremder Währung auf Auslandstour?
Deine integrierte **`Cashbox`** funktioniert gleichzeitig als Fremdwährungs-Umschlag – du kannst Artikel in Heimatwährung abkassieren, während du am Tisch `£ GBP`, `CHF` oder `PLN`-Banknoten entgegennimmst. Lies **[Multi-Currency Touring](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)** für alle 3 Abschlusswege am Ende der Tour!
:::
