---
sidebar_position: 1
sidebar_label: Shows erstellen & beitreten
---
# Multi-Band-Shows erstellen & beitreten

Live-Shows sind selten Solo-Projekte. An einem typischen Abend kommen ein **Venue**, ein **Promoter**, ein **Tour Manager**, ein **Headliner** und eine oder mehrere **Support- / Opener**-Bands zusammen. BandMath verbindet alle Beteiligten auf dem Billing über einen **6-stelligen Show Access Code** in einem gemeinsamen Event – sichtbar direkt in deinem **Show Call Sheet**.

![Venue Shows Calendar](./assets/venue-settlement-hub.png)

---

## 1. Jeder kann die Show anlegen (100 % kostenlos)

Ihr müsst nie darauf warten, dass eine bestimmte Person die Show in BandMath einrichtet:
* **Bands:** Erstellt eine **Live Show** im Tab **Events** (`+ ADD` an einem beliebigen Kalendertag).
* **Promoter, Venues & Tour Manager:** Erstellt das Event im Tab **Calendar / Shows** eures 3-Tab-Abrechnungs-Hubs und fügt Billing-Slots, Ticketstufen und Call-Times hinzu.

Das Erstellen eines Events, Einrichten von Ticketstufen, Zuweisen von Einlasspersonal, Einladen von Bands ins Line-up sowie die komplette Abrechnungsmathematik in **The Closing Room** sind für jeden Kontotyp **100 % kostenlos**.

![Event Details Show Call Sheet](./assets/event-call-sheet.png)

---

## 2. Der 6-stellige Show Access Code (`JOIN SHOW`)

Jedes Event in BandMath erzeugt einen eindeutigen **Show Access Code** und eine Event-ID, angezeigt auf dem **Show Call Sheet (`BILL & INFO`)**.

### Als Band beitreten (`Headliner`, `Co-Headliner`, `Support`, `Opener`)
Wenn deine Band im Club ankommt (oder schon Wochen vorher beim Advancing):
1. Öffne den Tab **Events** und gib den Show Code ein, den dir Promoter, Venue, Tour Manager oder die erstellende Band geschickt hat.
2. Bestätige deinen Billing-Slot (`Headliner`, `Support` oder `Opener`) und deine Bühnenzeit auf dem **Show Call Sheet**.

### Mitten in der Show beitreten (rückwirkender Merch- & Split-Abgleich)
Vergessen, den Show Code vor Einlass einzugeben? **Kein Problem.** Eine Band kann jederzeit beitreten – sogar mitten während der Show oder kurz vor der Abrechnung im Backoffice:
* **Rückwirkende Merch-Zuordnung:** BandMath verknüpft automatisch jeden POS-Merch-Verkauf, den deine Band innerhalb des konfigurierten **Event Merch Window** erfasst hat, direkt mit eurem Deal Sheet.
* **Dynamische Shared-Pot-Neuberechnung:** Noch nicht abgerechnete, gleichmäßig geteilte (`1/N`) Show-Ausgaben oder -Einnahmen verteilen sich automatisch von `1/N` auf `1/(N+1)` auf das aktualisierte Line-up, ohne bereits abgerechnete Posten zu verändern.

### Als Promoter, Venue oder Tour Manager freischalten
Hat zuerst eine Band das Event erstellt, können Promoter, Venue oder Tour Manager denselben Show Code in ihrem Hub eingeben, um ihre Organisation anzudocken, Abendkassen zu steuern, Attribution zu verfolgen und die Show abzurechnen.

:::note Internationale Shows & Regel für gleiche Basiswährung
Damit das Ledger jedes Beteiligten zu 100 % exakt bleibt, **müssen alle über einen Show Code verknüpften Workspaces dieselbe Home Currency verwenden** (z. B. alle `€ EUR` oder alle `£ GBP`). Wenn deine Band im Ausland tourt und in einem Venue spielt, dessen Closing Room in einer anderen Währung läuft (z. B. eine `€ EUR`-Band in einem `PLN`-Club in Warschau), **verknüpft euch nicht über den Show Code** – lasst den Veranstalter eure Band stattdessen als **Offline-/unverknüpften Slot** mit eurer E-Mail-Adresse führen, damit ihr trotzdem das offizielle, aufgeschlüsselte **Event Closing Statement** per E-Mail erhaltet! Siehe **[Multi-Currency Touring](../Advanced_Workflows/02_Multi_Currency_Touring.md#b-foreign-venue-closing-rooms-vs-diy-headline-shows-abroad)**.
:::

---

## 3. Run-of-Show-Bühnenzeiten vs. anpassbare Event Merch Windows

BandMath trennt sauber, **wann eine Band auf der Bühne spielt** und **wann Merch-Verkäufe dieser Show zugeordnet werden**:

| Zeitfenster | Funktionsweise |
| :--- | :--- |
| **Run-of-Show-Bühnenslot** (`8:15 PM · 45 min`) | Optionale Bühnenzeit, angezeigt auf dem **`BILL & INFO` Show Call Sheet** und sauber verknüpft mit deinem [Setlist Organizer](../Features/05_Setlist_Organizer.md). |
| **Merch-Verkaufszeitfenster** (`MERCH WINDOW`) | Steuert, welche **Merch Store**- und Tap-to-Pay-Verkäufe automatisch dieser Show in **`DEAL SHEET`** zugeordnet werden. Wähle Schnellvorlagen (**`Show Day (12 AM – 4 AM)`**, **`Evening (3 PM – 4 AM)`**, **`Full Day (24h)`** oder **`Weekend Festival (48h)`**) oder lege beliebige Start-/Enddaten und Uhrzeiten fest. |

![Merch Sales Time Window Sheet](./assets/event-merch-window.png)

:::tip Nächster Schritt: Online-Ticketing beanspruchen
Sobald dein Event steht, lies [Online-Ticketing, First-Sale Lock & Promo-Links](./02_Online_Ticketing_and_Promoter_Links.md), um zu erfahren, wie jeder verbundene Händler auf dem Billing Vorverkäufe starten und getrackte QR-Flyer teilen kann.
:::
