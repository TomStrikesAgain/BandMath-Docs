# Lokalisierung und Währung

Da BandMath für tourende Bands und Veranstalter auf der ganzen Welt entwickelt wurde, formatiert jeder Arbeitsbereich Beträge sauber passend zu deiner Währung und bietet Nutzern mit mehreren Rollen einen blitzschnellen Workspace-Wechsel.

## Basiswährung festlegen & ändern (`Base Currency` / `Home Currency`)

BandMath unterstützt 13 Dezimalwährungen (`EUR €`, `USD $`, `GBP £`, `CAD CA$`, `MXN MX$`, `AUD A$`, `NZD NZ$`, `CHF`, `PLN zł`, `CZK Kč`, `SEK`, `NOK`, `DKK`):
* **Artist- / Band-Workspaces:** Wähle deine **Home Currency** beim [Erstellen deines Band-Arbeitsbereichs](/de/docs/Getting_Started/Creating_a_Band) oder passe sie unter **`Menu (≡)` → `Settings` → `BAND SETTINGS`** an.
* **Promoter-, Venue- & Tour-Manager-Workspaces:** Neue Promoter-, Venue- und Tour-Manager-Workspaces starten beim Onboarding standardmäßig mit **`EUR (€)`**. Um deine **`Base Currency`** zu ändern, öffne **`Menu (≡)` → `Settings` → `PROMOTER SETTINGS` / `VENUE SETTINGS`** und wähle deine gewünschte Währung, bevor du das erste Event oder die erste Transaktion speicherst.

:::note Dauerhafte Sperre der Heimatwährung (`BASE CURRENCY 🔒 LOCKED`)
Unmittelbar nach dem Erstellen eines leeren Arbeitsbereichs kannst du deine Währung in den Settings prüfen. **Sobald dein Arbeitsbereich jedoch Transaktionen, Bestellungen oder Events erfasst hat, wird deine Home Currency dauerhaft gesperrt (`LOCKED`)**, damit historische Abrechnungen, Lager-COGS-Bewertungen und Stripe-Auszahlungen niemals durch einen Währungswechsel mitten auf Tour verfälscht werden können.

**BandMath führt keine Multi-Währungs-Unterkonten:** Alle Ledger-Zahlen arbeiten `1:1` in deiner gesperrten Home Currency. Wenn du über Grenzen hinweg tourst, lies **[Multi-Currency Touring](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**!
:::

## Währungsformatierung bei Eingaben

BandMath formatiert deine Finanzeingaben und Kennzahlen automatisch mit deinem gesperrten Währungssymbol (und füllt z. B. `€` in **Add Transaction** sowie in den Einkaufs-/Verkaufspreisfeldern unter **Merch Warehouse → `ADD STOCK`** vorab aus), um Tippfehler in dunklen Backstage-Räumen zu vermeiden.

![Currency Formatting in Merch Warehouse](./assets/currency-formatting.png)

## Einheitliche Einstellungen (`BAND` / `VENUE SETTINGS` vs. `USER SETTINGS`) & `Switch Workspace`

Öffne oben rechts das **Menu Drawer (`≡`)**:
* **Jederzeit Arbeitsbereich wechseln (`Switch Workspace`):** Springe blitzschnell zwischen mehreren **Artist (Band)**-, **Promoter**-, **Venue**- und **Tour Manager**-Profilen unter einem einzigen Login.
* **Settings → `BAND SETTINGS` / `VENUE SETTINGS`:** Verwalte Organisationsdaten (einschließlich deines optionalen **Band-Logos** für Setlist-PDFs), **`Current Roster`**, **`Financial Settings`** (**`Base Currency`** und **`DEFAULT TAX RATE (%)`** – verfügbar für **alle Bands im Free-Tarif** ebenso wie für kostenpflichtige Merchant Accounts), **Stripe Payouts** *(Merchant Account)* sowie **`Ledger CSV`**- / **`Fan Emails`**-Exporte.
* **Settings → `USER SETTINGS`:** Sieh **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`)**, verwalte deine E-Mail-Adresse, lies **Terms of Service** & **Privacy Policy**, starte den **App Orientation Guide** erneut oder löse **Delete Account** aus.
* **Support:** Sende Nachrichten inklusive Screenshots direkt aus der App an unser Team.

## Unterstützte Sprachen & Länder mit vollem Funktionsumfang

Die BandMath-App, Web-Portale, der Fan-Checkout und die Wissensdatenbank sind vollständig in **6 Sprachen** verfügbar: **English (`EN`)**, **Français (`FR`)**, **Español (`ES`)**, **Deutsch (`DE`)**, **Polski (`PL`)** und **Italiano (`IT`)**.

Vollständige Stripe-Merchant-Accounts (Tap to Pay, Stripe-QR-Codes und Online-Ticketing) werden in **37 Ländern** unterstützt: **USA (`US`)**, **Kanada (`CA`)**, **Mexiko (`MX`)**, den **29 EU/EWR-Ländern**, **Großbritannien (`UK`)**, der **Schweiz (`CH`)**, **Australien (`AU`)** und **Neuseeland (`NZ`)** *(Brasilien, Chile und Argentinien werden derzeit nicht unterstützt)*.
