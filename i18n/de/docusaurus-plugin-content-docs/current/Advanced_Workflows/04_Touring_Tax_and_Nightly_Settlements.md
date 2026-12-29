---
sidebar_position: 4
sidebar_label: Tour-Steuern & Abendabrechnungen
---

# Live-Musik Tour-Steuern, Ticket-MwSt. & Abendabrechnungen (EU & US)

Wenn nach der Zugabe das Saallicht angeht und sich alle im Backstage-Büro zur Show-Abrechnung versammeln, verliert eine Band, ein Promoter oder ein Venue am schnellsten Geld, indem **Bruttoeinnahmen (Gross)** aufgeteilt werden, ohne zuvor die Verbrauchersteuer herauszurechnen.

Egal, ob du es in der Europäischen Union und Großbritannien mit der **Mehrwertsteuer (VAT)** oder in den Vereinigten Staaten über Bundesstaatsgrenzen hinweg mit der **Sales Tax** zu tun hast: Steuern, die an der Abendkasse oder am Merch-Tisch von Fans eingezogen werden, sind **kein** Show-Umsatz – es ist Geld, das treuhänderisch für das Finanzamt verwahrt wird.

Dieser Leitfaden erklärt, wie Steuern bei Live-Konzerten in Europa und Nordamerika in der Praxis funktionieren, warum Ticketsteuer und Merch-Steuer fast nie denselben Satz haben und wie das **Zwei-Stufen-Steuermodell** von BandMath jede Band, Tourleitung und jedes Venue am Abrechnungstisch schützt.

---

## 1. Warum Steuern bei der Abendabrechnung entscheidend sind

Jedes Ticket und jedes T-Shirt, das in einem steuerpflichtigen Gebiet an einen Fan verkauft wird, enthält einen Anteil, der dem Finanzamt zusteht. Um aus einem Verkaufspreis inklusive Steuer den echten **Nettoumsatz (Net Revenue)** zu ermitteln, teilst du den Bruttobetrag durch `1 + Steuersatz`:

```text
Net Revenue = Gross Receipts / (1 + Tax Rate)
Tax Set-Aside = Gross Receipts - Net Revenue
```

### Die „Brutto-Split“-Falle

Stell dir vor, ein Venue erzielt **5.350 €** Ticketumsatz in einem Land mit **7 % Ticket-MwSt.** (`5.000 €` Nettoumsatz + `350 €` MwSt.):
* **Bei einer Aufteilung vom Brutto (`80 % / 20 %` von 5.350 €):** Die Band geht mit 4.280 € nach Hause und das Venue behält 1.070 €. Am Quartalsende schuldet das Venue (als Händler/Veranstalter, der die Verkäufe abgewickelt hat) dem Finanzamt jedoch weiterhin die vollen **350 €** MwSt. – dem Venue bleiben also nur 720 € (`14,4 %` statt `20 %`).
* **Bei einer Aufteilung vom Netto (`80 % / 20 %` nach Abzug von 7 % MwSt.):** Die **350 €** Steuerrücklage bleiben bei dem Vertragspartner, der die Tickets verkauft hat, damit dieser das Finanzamt bezahlen kann. Der verbleibende **5.000 € Netto-Ticketpool** wird sauber aufgeteilt: **4.000 €** für die Band und **1.000 €** für das Venue.

### Venue Merch Cuts (`15 %–25 %`)

Genau dieselbe Regel gilt, wenn ein Venue einen Prozentsatz der Merchandise-Einnahmen einer Band erhält (einen „Venue Merch Cut“ oder „Hall Fee“):
* Da die Band an ihrem eigenen **Merch Stand** rechtlich der Verkäufer (Merchant of Record) ist, haftet die Band selbst für die Abführung der MwSt. oder Sales Tax auf jedes verkaufte Shirt – und trägt ebenso die Stripe-Kartengebühren.
* Nach Branchenstandard wird die Merch-Provision des Venues **nach Abzug von Steuern und Kartengebühren (Net of Tax and Card Processing Fees)** berechnet. Andernfalls würde die Band dem Venue 20 % Provision auf Steuergeld zahlen, das dem Staat gehört, sowie auf Gebühren, die Stripe bereits einbehalten hat!

:::tip
In BandMath rechnet jede Abrechnungskalkulation – sowohl für **Ticket Pools** als auch für **Venue Merch Cuts** – automatisch zuerst die jeweilige Steuerrücklage und die Kartengebühren heraus, sodass weder Band noch Haus jemals Provision auf staatliche Steuergelder zahlen.
:::

---

## 2. Wie Tour-Steuern in der Europäischen Union (EU & UK) funktionieren

Nach dem EU-Mehrwertsteuerrecht folgen Live-Konzerte und Vor-Ort-Merchandise-Verkäufe dem **Ortsprinzip (Place of Supply Rule)**: Sowohl der Veranstaltungseintritt (Tickets) als auch physische Waren, die Fans vor Ort kaufen (Merch), werden mit den Steuersätzen des Landes besteuert, in dem sich das Venue physisch befindet.

Auf einer Europatour beeinflussen zwei entscheidende Steuerrealitäten nahezu jede Show-Abrechnung:

### Wichtige EU-Besonderheit Nr. 1: Ticket-MwSt. ≠ Merch-MwSt.

Fast jeder EU-Mitgliedstaat behandelt den Eintritt zu Live-Konzerten als geschützte kulturelle Leistung mit einem **ermäßigten MwSt.-Satz**, während physisches Merchandise (T-Shirts, Hoodies, Vinyl, Caps) mit dem **Regelsteuersatz für Waren** besteuert wird:

| Land | Konzertticket-MwSt. (Ermäßigter Kultursatz) | Physisches Merch-MwSt. (Regelsatz) |
| :--- | :--- | :--- |
| **Deutschland** | `7%` | `19%` |
| **Frankreich** | `5.5%` *(oder `2.1%` für qualifizierte Erstaufführungen)* | `20%` |
| **Niederlande** | `9%` | `21%` |
| **Belgien** | `6%` | `21%` |
| **Spanien** | `10%` | `21%` |
| **Österreich** | `13%` | `20%` |
| **Polen** | `8%` | `23%` |

Wegen dieser Differenz kann ein einziger „Show-Steuersatz“ niemals sowohl die Abendkasse als auch den Merch-Tisch in Europa korrekt abrechnen.

### Wichtige EU-Besonderheit Nr. 2: Vorsteuerabzugsberechtigte Headliner vs. MwSt.-befreite Opener (`0%` Kleinunternehmer)

Bei einem Abend mit mehreren Bands haben verschiedene Acts auf exakt derselben Bühne oft völlig unterschiedliche steuerliche Status:
* **MwSt.-pflichtige Tour-Acts & Venues:** Etablierte Touring-Bands und Venues mit Umsatzsteuer-ID müssen `19 %–21 %` MwSt. aus ihren Merch-Verkäufen herausrechnen.
* **MwSt.-befreite Indie- & Support-Bands (`0%`):** Aufstrebende Bands, die unter die Kleinunternehmerregelung ihres Landes fallen (z. B. Deutschlands *Kleinunternehmerregelung*, Frankreichs *Franchise en base de TVA* oder das **EU-weite KMU-Verfahren / Cross-Border SME Scheme**), sind gesetzlich **von der MwSt. befreit (`0%`)**. Sie weisen auf ihrem Merch keine MwSt. aus und können keine Vorsteuer abziehen.

Würde im Abrechnungsbüro einem MwSt.-befreiten Opener pauschal ein `20%`-Merch-MwSt.-Satz aufgezwungen, würde dies dessen Netto-Merch-Summe vor Berechnung des Venue Cuts künstlich schmälern. Würde umgekehrt einem MwSt.-pflichtigen Headliner `0%` angerechnet, würde der Headliner den Venue Cut aus seiner eigenen Steuerschuld überbezahlen.

---

## 3. Wie Tour-Sales-Tax in den Vereinigten Staaten funktioniert

In den Vereinigten Staaten gibt es keine landesweite Mehrwertsteuer (VAT). Stattdessen unterliegen Einzelhandelsverkäufe der **Sales Tax** auf Ebene von Bundesstaat, County und Gemeinde (zuzüglich lokaler **Admissions / Amusement Taxes** auf Tickets in bestimmten Städten und Bundesstaaten).

### Physische Präsenz (Nexus) auf Tour

Wenn eure Band in einem Venue in einem anderen Bundesstaat einen Merch-Tisch aufbaut, begründet der persönliche Verkauf physischer Waren in der Regel einen vorübergehenden **Physical Presence Nexus** in diesem Steuergebiet für den Abend der Show:
* **Lokale Satzunterschiede:** Eine Dienstagsshow in Austin, Texas (`8.25%` kombinierte State + City Sales Tax) hat einen völlig anderen Satz als eine Donnerstagsshow in Portland, Oregon (`0%` State Sales Tax).
* **Produktspezifische Ausnahmen:** Einige US-Bundesstaaten befreien Alltagskleidung (wie T-Shirts und Hoodies) unterhalb eines bestimmten Dollar-Schwellenwerts von der Steuer, während Vinyl, Poster und Accessoires weiterhin besteuert werden (z. B. Pennsylvania, New Jersey, Massachusetts und New York unter `$110`).

### Inklusivpreise in runden Beträgen am Merch-Tisch

Keine Band möchte in einem dunklen Club mit Münzen Wechselgeld herausgeben, weil ein `$30`-T-Shirt mit Steuer plötzlich `$32.48` kostet. Professionelle Bands in den USA preisen ihr Merch in sauberen, runden **Brutto-Inklusivpreisen** aus (`$30 T-Shirt`, `$40 Vinyl`).

Während der Show zahlen die Fans glatte, runde Beträge. Am Ende des Abends wendet BandMath die Rückrechnung aus dem Inklusivpreis an (`$30 / 1.0825 = $27.71 Net`, `$2.29 Tax Set-Aside`), um den genauen Steueranteil in eure [VAT Bank](../Team_Management/06_The_VAT_Bank.md) zu leiten und den Merch Cut des Venues strikt auf Grundlage eures Netto-Umsatzes von `$27.71` zu berechnen.

---

## 4. Wie BandMath das sauber abbildet: Zwei-Stufen-Transparenz

Um sowohl die EU-Regelungen (ermäßigte Ticket-MwSt. / reguläre Merch-MwSt.) als auch Abende mit mehreren Bands und gemischtem Steuerstatus abzubilden, trennt BandMath die Show-Besteuerung in zwei transparente, unabhängige Stufen:

### Stufe 1: Einheitlicher Event-Ticketsteuersatz

Die Ticketsteuer gilt für den Eintritt zu einer bestimmten Veranstaltung in einem bestimmten Venue und ist daher für die gesamte Show einheitlich:
1. **Vorab am Event festgelegt:** Der Event-Organisator (Venue, Tour Manager oder die anlegende Band) legt beim Erstellen oder Bearbeiten des Events den **Event Ticket Tax Rate** fest.
2. **Sichtbar im Event-Header:** Alle Beteiligten auf dem Billing sehen das aktive Ticketsteuer-Badge (z. B. **`[ TICKET TAX 7% ]`**) direkt im Event-Header, und der Organisator kann es vor dem endgültigen Abschließen der Abrechnung anpassen.
3. **Schützt jeden Ticketverkäufer:** Jedes für dieses Event verkaufte Ticket – ob Online-Vorverkauf oder an der Abendkasse in bar oder per Tap to Pay durch Venue, Tour Manager oder eine Band gebucht – nutzt diesen einen vereinbarten **Event Ticket Tax Rate**. Wer auch immer den Ticketverkauf abgewickelt hat, behält genau die passende Steuerrücklage auf dem eigenen Konto, um bei der Steuererklärung nicht draufzuzahlen, während der **Net Ticket Pool** zur Aufteilung in den **Closing Room** fließt.

### Stufe 2: Band-spezifischer Merch-Steuersatz mit Transparenz auf dem Deal Sheet

Da jede Band rechtlich der Verkäufer für ihr eigenes Merchandise ist, steuert jede Band ihren eigenen **Merch Tax Rate** in ihren Band Settings (oder direkt über ihre **Show Call Sheet**-Karte):
1. **Automatisches Routing in die VAT Bank:** Wann immer eine Band bei einer Show im **Merch Stand** Merch verkauft, legt ihr konfigurierter Merch-Steuersatz die Steuerschuld automatisch in der [VAT Bank](../Team_Management/06_The_VAT_Bank.md) der Band unter **Standings** zurück.
2. **Transparenz auf Call Sheet & Deal Sheet:** In einem Closing Room mit mehreren Bands darf ein Venue oder Promoter niemals raten müssen, warum zwei Bands mit ähnlichem Brutto-Merch-Umsatz unterschiedliche Nettobeträge haben. BandMath druckt den deklarierten Merch-Steuersatz jeder Band direkt auf:
   * ihre **Show Call Sheet Info Card** (sichtbar für Closing Officer und Band),
   * jede Merch-Cut-Position auf dem **Deal Sheet** – inklusive der exakten Rechenbasis im Klartext (zum Beispiel `15% of €228.77 (Net of 19% VAT & Stripe)` für einen MwSt.-pflichtigen Headliner oder `15% of €142.50 (0% VAT · Net of Stripe)` für einen MwSt.-befreiten Opener).

:::note
Du musst den Merch-Steuersatz deiner Band auf Tour beim Grenzübertritt ändern? Aktualisiere deinen Steuersatz in den **Band Settings**, bevor du den Merch Stand für den Abend öffnest – BandMath wendet den neuen Satz auf die Verkäufe und das Deal Sheet dieses Abends an, ohne deine früheren Shows zu verändern!
:::