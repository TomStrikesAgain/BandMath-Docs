---
sidebar_position: 4
sidebar_label: Online-Ticketing & Promo-Links
---
# Online-Ticketing, First-Sale Lock & Promoter-Attributionslinks

Auf DIY- und Independent-Touren ist nicht immer die Person, die das Event im Kalender anlegt, auch der Händler, der den Online-Ticketvorverkauf abwickelt. Mal übernimmt der **Promoter** den Vorverkauf, mal gehört die Kasse dem **Venue** und mal wickelt der **Headliner** das Ticketing für einen lokalen Abend selbst ab.

BandMath deckt alle diese Fälle sauber ab – mit unserem **3-stufigen Online-Ticketing-Claim**, dem Live-**Tickets Dashboard** und **Attributions-QR-Flyern**.

![Fan Ticketing WebCheckout](./assets/fan-ticketing-checkout.png)

---

## 1. Der 3-stufige Online-Ticketing-Claim & First-Sale Lock (`🔒`)

Jedes Event mit Ticketstufen durchläuft auf dem Tab **`TICKETS`** drei Zustände:

### Zustand 1: Unclaimed (kostenloses Setup)
Jeder kostenlose **Band**-, **Promoter**-, **Venue**- oder **Tour Manager**-Workspace kann ein Event anlegen und Ticketstufen, Preise, Kontingente sowie die [Event Ticket Tax Rate](/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe) konfigurieren, bevor ein Ticketing-Händler zugewiesen ist.

### Zustand 2: Claimed & wechselbar (`0` verkaufte Tickets)
Jeder verbundene Teilnehmer mit aktivem Händler-Abo und verknüpftem Stripe-Konto – **Promoter**, **Venue**, **Tour Manager** oder **Band** – kann das Online-Ticketing beanspruchen, solange **`0` Tickets verkauft wurden**. Solange kein Ticket verkauft ist, lässt sich die Zuständigkeit jederzeit neu zuweisen.

### Zustand 3: Dauerhaft gesperrt ab Ticket #1 (`🔒`)
Sobald das **erste Online-Ticket verkauft** wurde, sperrt BandMath die Zuweisung des Online-Ticketings (Badge **`ONLINE TICKETING LOCKED`** oben auf dem Tab **`TICKETS`**):
* Der Online-Ticketing-Händler kann mitten in der Kampagne **nicht mehr gewechselt werden**, sodass alle Stripe-Gebühren, Steuer-Rücklagen und Vorverkaufserlöse sauber bei einem einzigen Merchant of Record abgerechnet werden.

![Event Tickets Dashboard](./assets/event-tickets-tab.png)

### Ticketstufen, Web vs. Door Breakdown & Shift Reports
Unter **`Event Details` → `TICKETS`** siehst du Live-Zahlen für **`WEB SALES`**, **`DOOR SALES`** und **`CHECK-IN`** (`Scanned / Total`), prüfst **`TICKET TIERS & NET REVENUE`** (`DETAILS` → **`TICKET BREAKDOWN`** mit Door Cash/Card vs. Web Net nach Steuern & Stripe) oder tippst auf **`SHIFT REPORTS`**, um Bargeld-Drops der Abendkasse zu auditieren.

![Event Ticket Breakdown Sheet](./assets/event-ticket-breakdown.png)

---

## 2. Promoter-Attributionslinks pro Band (`Share Ticket Link`)

Wenn sich vier Bands und ein Promoter ein Billing teilen, wünschen sich alle transparente Vorverkaufszahlen: **„Wie viele Vorverkaufstickets hat jeder Act tatsächlich gezogen?“**

![Share Ticket Link Sheet](./assets/share-ticket-link.png)

1. Tippe beim Event auf **`Share`**, um das Sheet **`Share Ticket Link`** zu öffnen.
2. Wähle dein **`ATTRIBUTION LINK TARGET`** (`My Link`, oder erstelle einen Link im Namen des verbundenen **Promoters**, **Tour Managers** oder **Venues**).
3. Tippe auf **`Copy Link`**, **`Share Black QR Code`** *(dunkle Linien für helle Poster)* oder **`Share White QR Code`** *(weiße Linien mit transparentem Hintergrund für dunkle Gig-Flyer)*!
4. Jeder über diesen Link abgeschlossene Kauf wird direkt unter **`WEB TICKET LINK ATTRIBUTION`** im Tab **`TICKETS`** dem jeweiligen Beteiligten gutgeschrieben – ganz ohne doppelte Ticketstufen.
5. Diese Link-Verkaufszahlen speisen direkt die Presets **`100% Own Links`** und **`Pro-Rata by Sales`** unter **`DEAL SHEET` → `TICKET SPLIT`** in **[The Closing Room & Abrechnung](/de/docs/Events_and_Closing_Room/Multi_Band_Closing_Room)**.

![Ticket Split Sheet](./assets/ticket-split-sheet.png)

---

## 3. Top-Shares-Leaderboard & Fan-Empfehlungen

Neben der Band- und Promoter-Attribution steigen auch Käufer und Street-Team-Unterstützer, die ihren eigenen WebCheckout-Empfehlungslink teilen, im Live-Leaderboard **`TOP SHARES`** direkt auf dem Tab **`TICKETS`** auf – so können Veranstalter die aktivsten Fans mit Gästelisten-Upgrades oder Gratis-Merch am Stand belohnen.
