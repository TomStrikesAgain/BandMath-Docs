---
sidebar_position: 2
sidebar_label: Kontotypen & Band erstellen
---
# Kontotyp wählen & Band erstellen

Willkommen bei BandMath! Egal ob du in einer tourenden DIY-Band spielst, lokale Club-Abende veranstaltest, ein unabhängiges Venue betreibst oder Multi-Band-Touren leitest – BandMath passt deinen Arbeitsbereich exakt an deine Rolle bei der Show an.

## 1. Anmeldung (Passwortloser E-Mail-OTP, Google, Passwort & Terminal-Kopplung)

Wenn du die BandMath-App öffnest (oder **[account.itsbandmath.com](https://account.itsbandmath.com)** für das Web-Billing aufrufst), kannst du dich auf folgende Arten anmelden:
* **Passwortlose E-Mail-Verifizierung:** Gib deine E-Mail-Adresse ein und tippe auf **`Continue`**, um dich per Bestätigungscode / OTP anzumelden – ideal während eines lauten Load-ins.
* **Sign in with Google:** Ein-Klick-OAuth-Anmeldung, verknüpft mit deiner E-Mail-Adresse.
* **E-Mail + Passwort:** Aufklappbarer Passwort-Login über **`Login with Password`**.
* **`PAIR AS DOOR / BOUNCER TERMINAL`:** Sofortige QR-Terminal-Kopplung für Kassen-Smartphones und Einlass-Tablets, ganz ohne Eingabe persönlicher Zugangsdaten.

![Login / Sign Up](./assets/login-screen.png)

## 2. Workspaces & Kontotypen (`Artist`, `Promoter`, `Venue`, `Tour Manager`)

BandMath unterstützt vier organisatorische Workspace-Rollen – plus eingeschränkten Zugriff für **Door / Box Office Staff** (Einlass- & Kassenpersonal):
* **Band / Artist (Standard):** Schaltet den kompletten 5-Tab-Band-Arbeitsbereich frei (**Standings**, **Transaction Feed**, **Add Transaction**, **Merch Store**, **Events**), plus das Hamburger-Menü (`≡`) mit **Merch Warehouse**, **Setlist Organizer**, **Settings** und **Switch Workspace**.
* **Promoter:** Schaltet einen eigenen 3-Tab-Arbeitsbereich für Abendkasse und Abrechnung frei (**Ledger**, **Shows Calendar**, **Staff & Box Office Tills**) – ideal zum Buchen von Line-ups, Festlegen von Festgagen, Erfassen von Kasseneinnahmen, Verwalten gekoppelter Türterminals und Versenden nächtlicher Abschlussabrechnungen.
* **Venue:** Schaltet denselben fokussierten 3-Tab-Hub für Abrechnung und Einlassbetrieb frei, abgestimmt auf Club-Kalender, Hallengebühren / Venue-Merch-Cuts und Raum-Abrechnungen.
* **Tour Manager:** Schaltet den 3-Tab-Arbeitsbereich für Abrechnung und Advancing frei – ausgelegt für Show-Advancing, die Verwaltung des Shared Show Pot bei Multi-Band-Abenden und die Prüfung von Auszahlungen.

:::tip Jederzeit Arbeitsbereich wechseln (`Switch Workspace`)
Du übernimmst mehrere Rollen in deiner Musikszene – zum Beispiel Bassist in zwei Bands und am Wochenende Club-Promoter? Öffne oben rechts das **Menu Drawer (`≡`)** und tippe auf **`Switch Workspace`**, um unter einem einzigen Login nahtlos zwischen deinen **Artist**-, **Promoter**-, **Venue**- und **Tour Manager**-Profilen zu wechseln. Weitere Workflows für externe Organisationen findest du im [Schnellstart für Promoter, Venues & Tour Manager](/de/docs/Getting_Started/Venues_and_Tour_Managers).
:::

## 3. Dein Band-Profil einrichten (2-Schritte-Onboarding & Band-Logo)

Wenn du einen neuen **Band**-Arbeitsbereich erstellst (bei der Registrierung oder über **Create new band**), führt dich BandMath durch einen schnellen **2-Schritte-Onboarding-Assistenten**:
1. **Band-Details & optionales Band-Logo:** Gib deinen Bandnamen sowie deinen Anzeigenamen als Mitglied ein, wähle deine **Base Currency** (`EUR €`, `USD $`, `GBP £` usw.) und lade optional ein **Band-Logo** (`PNG`, `JPG` oder `WebP`) hoch. Dein Logo erscheint automatisch oben auf den einseitigen druckfertigen **Setlist-PDFs** deiner Band – und du kannst es jederzeit später unter **`Menu (≡)` → `Settings` → `BAND SETTINGS` → `Band Details`** hochladen, ersetzen oder entfernen.
2. **Roster & Band-Charta:** Füge Bandmitglieder direkt als [Shadow Profiles](/de/docs/Team_Management/Shadow_Profiles) (jeweils mit einem 6-stelligen Einladungscode) hinzu und prüfe die Regeln eurer [Band-Charta](/de/docs/Getting_Started/The_Band_Charter) – einschließlich der Frage, ob bestimmte Mitglieder an Merch-Abzügen beteiligt sind.

![Band-Onboarding & Logo-Upload](./assets/onboarding-new-band.png)

![Band-Charta einrichten](./assets/band-charter-sheet.png)

:::note Basiswährung sperrt sich dauerhaft nach erster Aktivität (`BASE CURRENCY 🔒 LOCKED`)
BandMath führt alle Konten im Verhältnis `1:1` exakt in ganzzahligen Cents in deiner gewählten **Home Currency**. Solange ein neuer Arbeitsbereich leer ist, kannst du die Währung noch prüfen; **sobald jedoch eine Transaktion, eine Merch-Bestellung oder ein Event erfasst wurde, wird deine Base Currency dauerhaft gesperrt (`LOCKED`)**, um historische Buchhaltung, Lager-Einstandskosten und Stripe-Auszahlungen konsistent zu halten. Tipps für Auslandstourneen findest du unter **[Multi-Currency Touring](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**.
:::

## 4. Die standardmäßigen Systemkonten

Jeder neue Band-Arbeitsbereich legt automatisch drei integrierte Systemkonten in deinem Roster an, um eine saubere doppelte Buchführung zu ermöglichen:
1. **[The Band Bank](/de/docs/Ledger_and_Treasury/The_Band_Bank):** Repräsentiert das Gemeinschaftsguthaben auf dem gemeinsamen Geschäftskonto eurer Band.
2. **[The Cash Box (`Cashbox`)](/de/docs/Ledger_and_Treasury/The_Cash_Box):** Verfolgt physische Geldscheine und Münzen in eurer Merch-Kasse oder Abrechnungstasche, bevor sie eingezahlt oder abgestimmt werden.
3. **[The VAT Bank (`VAT RES.`)](/de/docs/Ledger_and_Treasury/The_VAT_Bank):** Legt automatisch die von Fans eingesammelte Umsatz-/Mehrwertsteuer zurück, damit du niemals versehentlich Steuergeld ausgibst.

Diese Systemkonten können nicht gelöscht werden und sind automatisch von Ausgabenaufteilungen zwischen Mitgliedern ausgeschlossen.

## 5. Zwischen Bands & Organisationen wechseln (`Switch Workspace`)

BandMath unterstützt mehrere Arbeitsbereiche unter einem einzigen Login! Du kannst Mitglied in beliebig vielen Bands sein (als aktives Mitglied oder Admin für bis zu 5 erstellte Bands) und parallel Promoter-, Venue- und Tour-Manager-Workspaces führen.

So wechselst du jederzeit den aktiven Arbeitsbereich:
1. Öffne oben rechts das **Menu Drawer (`≡`)**.
2. Tippe auf **`Switch Workspace`**.
3. Wähle einen der aufgeführten Workspaces (klar gekennzeichnet mit **`ARTIST`**, **`PROMOTER`**, **`VENUE`** oder **`TOUR MANAGER`**).

![Switch Workspace Sheet](./assets/band-dropdown.png)

## Nächste Schritte

Sobald dein Band-Arbeitsbereich erstellt ist, bist du automatisch **Admin**. Baue als Nächstes dein Team auf, indem du [deine Bandmitglieder einlädst](/de/docs/Getting_Started/Inviting_the_Band).
