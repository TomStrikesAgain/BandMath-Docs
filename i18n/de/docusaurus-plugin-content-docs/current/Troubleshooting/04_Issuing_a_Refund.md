# Eine Rückerstattung ausstellen (Merch-Retouren & Belege)

**Das Szenario:**
Ein Fan kauft nach dem Set ein Shirt, merkt, dass er die falsche Größe erwischt hat, und möchte es zurückgeben – oder du musst eine versehentlich erfasste Merch-Bestellung stornieren und die Artikel wieder einbuchen.

## Vollständige Merch-Rückerstattungen (`PROCESS REFUND`)

BandMath erledigt sowohl die Kartenrückerstattung an den Kunden (falls über Stripe bezahlt) als auch die Korrektur in der Buchhaltung und im Lagerbestand automatisch über **Modify Merch Transaction**:

1. Öffne den Tab **Transaction Feed** und tippe auf den ursprünglichen **Merch Sale**-Eintrag, um **Transaction Detail** zu öffnen.
2. Scrolle nach unten und tippe auf **`Modify / Delete`**, um **Modify Merch Transaction** zu öffnen *(dort lassen sich auch `Received by`-Verwahrung und `Split by`-Mitglieder direkt über `SAVE CHANGES` anpassen)*.

![Modify Merch Transaction Screen](./assets/modify-merch-transaction.png)

3. Tippe ganz unten auf **`PROCESS REFUND`** und bestätige im Dialog **Process Refund** mit **`Confirm Refund`**.

![Process Refund Confirmation Sheet](./assets/process-refund-sheet.png)

### Was `PROCESS REFUND` automatisch erledigt
* **Kartenrückerstattungen über Stripe:** Wurde die Bestellung per **Tap to Pay** oder **Pay by QR Code** bezahlt, löst BandMath automatisch eine Rückerstattung auf die Karte des Kunden über Stripe aus (sauber gedeckt über **`Band Bank`**). Bei Barbestellungen gibst du dem Fan einfach das Bargeld zurück.
* **Buchhaltungs-Abgleich:** Storniert die Merch-Transaktion und alle Gewinnaufteilungen zwischen Mitgliedern in **The Ledger**, sodass die Standings wieder exakt stimmen.
* **Automatische Wiedereinlagerung & saubere Analysen:** Bucht jede erstattete Größe automatisch wieder in das **Merch Warehouse**-Inventar ein und entfernt die stornierte Bestellung aus den ROI-/Verkaufsgeschwindigkeits-Statistiken.

## Einen Fan-Beleg erneut senden (`Resend Customer Receipt`)

Du hast am Stand vergessen, die E-Mail-Adresse des Fans aufzunehmen, oder es gab einen Tippfehler? Öffne die Merch-Bestellung im **Transaction Feed** und tippe ganz unten in **Transaction Detail** auf **`Resend Customer Receipt`**!

## Eine Teil-Rückerstattung ausstellen

Wenn du nur einen Teilbetrag einer Bestellung erstatten musst (z. B. weil ein Merch-Schild veraltet war und `€3` zu viel berechnet wurden), nutze dein verknüpftes **Stripe Dashboard**:
1. Melde dich in deinem verknüpften Stripe-Konto an → **Payments** (Zahlungen).
2. Öffne die Zahlung, klicke auf **Refund** (Rückerstattung) und gib den exakten Teilbetrag (`€3.00`) ein.

Für automatische Stripe-E-Mail-Belege bei Zahlungen und Rückerstattungen aktiviere **Customer emails → Successful refunds** unter **Stripe Dashboard → Settings → Business settings**. Siehe auch den [Stripe-Leitfaden für Rückerstattungen](https://support.stripe.com/questions/how-to-issue-a-refund).
