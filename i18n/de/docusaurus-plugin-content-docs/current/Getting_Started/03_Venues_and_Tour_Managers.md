---
sidebar_position: 4
sidebar_label: Promoter, Venues & Tour Manager
---
# Schnellstart für Promoter, Venues & Tour Manager

BandMath ist nicht nur für Bands auf der Bühne gedacht – es wurde genauso für **unabhängige Promoter**, **Venue Manager** und **Tour Manager** entwickelt, die Line-ups buchen, Termine blocken (Holds), Abendkassen besetzen, QR-Tickets am Einlass scannen und den Abend im Backoffice sauber abrechnen.

Wenn du einen **Promoter**-, **Venue**- oder **Tour Manager**-Arbeitsbereich erstellst oder zu ihm wechselst (über Hamburger-Menü **`≡` → `Switch Workspace`**), schaltet BandMath in einen fokussierten **3-Tab-Hub für Abendkasse & Abrechnung**.

---

## 1. Die 3-Tab-Leiste für Abendkasse & Abrechnung

Externe Organisationen brauchen keine T-Shirt-Größenmatrizen auf dem Bildschirm, während der Einlass läuft. Deine untere Navigationsleiste bietet direkten Zugriff auf drei spezialisierte Tabs:

1. **Ledger (Listen-Symbol):** Showübergreifendes Finanzbuch, filterbar nach **`OPEN`**, **`SETTLED`** und **`ALL`** (plus Zeitraumwahl wie **`ALL TIME`**). Zeigt auf einen Blick Kacheln für **`PROMOTER / VENUE / TOUR MGR TAKE-HOME`**, **`BAND PAYOUTS`**, **`CREW PAYOUTS`** sowie live **`CASHBOX & ACTIVE TILLS`** – mit Sofortfilterung und **`VIEW SETTLED LEDGER`**.

![Promoter Ledger Hub](./assets/promoter-ledger-hub.png)

2. **Calendar / Shows (Kalender-Symbol):** Farbcodierter Monats- und **`2 WEEKS`**-Kalender (`LIVE SHOW`, `HOLD / PRIVATE EVENT`, `OFF DAY / BLACKOUT` bzw. `DARK DAY`), **`TODAY`**-Tagesansicht mit **`+ ADD`** (`New Schedule Item`), Suche über kommende und vergangene Shows sowie direkter Einstieg in Multi-Band-**Event Details**.

![Promoter Shows Calendar](./assets/promoter-shows-calendar.png)

3. **Staff (`Staff & Box Office Tills` — Kassen-Symbol):** Verwalte Logins für Kassenpersonal und gekoppelte **Hardware Terminals**. Tippe auf **`+ ADD TILL`**, um Personal per `6-character Till Code` einzubinden, kopple dedizierte Einlassgeräte (`QR / RE-PAIR`), prüfe aktive Kassenschichten (**`CHECK IN / CASH DROP`**) oder trenne Geräte jederzeit per **`UNPAIR`**.

![Promoter Staff & Box Office Tills](./assets/promoter-staff-tills.png)

---

## 2. Eigenes Händlerkonto, Einstellungen & `6-Character Till Codes`

Auch wenn ihr keine mehrköpfige Band seid, richtet BandMath im Hintergrund für jeden **Promoter**-, **Venue**- und **Tour Manager**-Workspace automatisch ein eigenes **Händlerkonto & eine Cashbox** ein.

Öffne **`Menu (≡)` → `Settings`**, um zwischen den Organisationseinstellungen (**`VENUE SETTINGS` / `PROMOTER SETTINGS`**) und **`USER SETTINGS`** zu wechseln (wo gewerbliche Betreiber außerdem ihr **`Organization Role Badge`** auswählen können: **`VENUE`**, **`PROMOTER`** oder **`TOUR MANAGER`**):
* **Profil & Kontaktdaten:** Speichere Organisationsname, Stadt/Standort, Ansprechpartner und Telefonnummer.
* **Händlerkonto & Abrechnung (`Stripe Payouts Connected`):** Verknüpfe Stripe, um Online-Ticketvorverkäufe zu beanspruchen und an der Tür kontaktlos per **Tap to Pay** mit **0 % BandMath-Plattformprovision** abzukassieren. Verwalte deinen Tarif (**`€99/mo`** Promoter / Venue / Tour Manager Merchant bis 200 digitale Tickets/Event, **`€249/mo`** Pro für Hallen & Festivals mit `200+` Kapazität oder **`€100`** **`BOOTSTRAPPER LIFETIME`** Gründer-Pass) über `account.itsbandmath.com`.
* **`Base Currency` (`HOME CURRENCY 🔒 LOCKED`):** Sperrt sich auf deine Heimatwährung, sobald Buchungsaktivität im Ledger startet.

![Organization Role Badge in User Settings](./assets/external-user-settings.png)

* **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`):** Unter **`USER SETTINGS`** können engagierte Türsteher oder Abendkassenkräfte einen **6-stelligen Till Code** eingeben, um ihr eigenes Smartphone direkt als **`DOOR STAFF / BOX OFFICE`** zu verknüpfen – ohne Zugriff auf Admin-Auszahlungen oder Bankdaten.

![Door Staff Settings & Till Code Entry](./assets/door-staff-settings.png)

:::note Kostenlose Show-Erstellung & Abrechnungsteilnahme
Jeder kostenlose **Promoter**-, **Venue**-, **Tour Manager**- oder **Band**-Arbeitsbereich kann kostenlos Shows erstellen, 6-stellige Show Codes teilen, Holds & Dark Days planen und die komplette Closing-Room-Abrechnungslogik nutzen. Ein kostenpflichtiger Tarif sowie ein verknüpftes Stripe-Konto sind erst erforderlich, wenn echte Kartenzahlungen abgewickelt werden (Online-Vorverkauf oder Tap to Pay).
:::

---

## 3. Zentraler Ablauf am Show-Abend

### Schritt 1: Holds oder Shows im Kalender anlegen
* **Einen Hold vorplanen:** Tippe an einem beliebigen Kalendertag auf **`+ ADD`** (`New Schedule Item`), um einen **`DATE HOLD`** oder **`OFF DAY`** (`DARK DAY`) anzulegen, Wiederholungsregeln (`ONCE`, `WEEKLY`, `2 WEEKS`, `MONTHLY`) zu setzen sowie Venue-/Agenturkontakte und Advancing-Notizen zu hinterlegen.
* **Show erstellen & Bands / Venues einladen:** Lege die Live-Show direkt an (mit Ticketstufen, Steuersatz und Line-up). BandMath erzeugt einen eigenen **6-stelligen Band Invite Code** für jeden Band-Slot unter **`BILL & INFO`** (Bands treten über **`Events` → `JOIN SHOW`** bei) sowie einen **`VENUE INVITE CODE`** beim Tippen auf die Zeile **`VENUE`** unter **`BILL & INFO` → `SHOW CALL SHEET`**, falls noch kein Venue-Workspace verknüpft ist.

![Tour Manager Shows Calendar](./assets/tm-shows-calendar.png)

### Schritt 2: Terminals & Einlasspersonal zuweisen
Kopple ein dediziertes Tür-Smartphone über **`Staff & Box Office Tills` → `QR / RE-PAIR`** (tippe auf dem Login-Screen des Tür-Handys auf **`PAIR AS DOOR / BOUNCER TERMINAL`** und scanne entweder den QR-Code oder gib den **6-stelligen Terminal Pairing Code** ein) oder weise persönliches Personal über **`+ ADD TILL`** (`Settings` → `USER SETTINGS` → `JOIN ORGANIZATION WITH TILL CODE`) zu. Veranstalter prüfen Start-Wechselgeld sowie Live-Bar- und Kartenverkäufe jeder Kasse unter **`Event Details` → `TICKETS` → `SHIFT REPORTS`** oder **`Staff & Box Office Tills` → `CHECK IN / CASH DROP`**.

### Schritt 3: Online-Ticketing beanspruchen & Attribution verfolgen
Tippe im Tab **Tickets** auf **`Claim Online Ticketing`** (wechselbar solange `0` Tickets verkauft sind; dauerhaft gesperrt ab Ticket #1). Teile **`Black QR Code`**, **`White QR Code`** oder getrackte **`?ref=`**-Links pro Band, Promoter, Venue und Tour Manager direkt über **`Share Ticket Link`**.

### Schritt 4: Deal Sheets konfigurieren, abrechnen & Abschlussbelege mailen
Im Tab **`DEAL SHEET`** der **Event Details**:
* Nutze **`SWITCH`** (`Deal sheet X of Y`), um zwischen der Gesamtübersicht für Haus/Promoter und jeder Band im Line-up zu wechseln.
* Ergänze **`$ FLAT FEE`**-Garantien oder **Venue Merch Cuts (Hall Fees)** pro Merch-Kategorie *(das `MERCH CUTS`-Sheet schaltet sich auf Promoter-, Venue- und Tour-Manager-Deal-Sheets automatisch frei, sobald mindestens eine Band mit Merch-Kategorien dem Billing beitritt)*, passe das **Merch Window** an (`Evening 3 PM – 4 AM`, `Weekend Festival 48h` usw.) und buche Auszahlungen über **Band Bank** oder **Cashbox (Tonight's Physical Till)**.
* Tippe auf **`Email Final Closing Receipts`**, um datenschutzkonforme, aufgeschlüsselte Abschlussabrechnungen an Venue, Tour Manager, Promoter und jede Band auf dem Billing zu versenden.

Alle Details zum Multi-Band-Ablauf findest du unter [Shows erstellen & beitreten](../Events_and_Closing_Room/01_Creating_and_Joining_Shows.md).
