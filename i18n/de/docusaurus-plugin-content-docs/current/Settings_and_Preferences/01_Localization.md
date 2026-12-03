# Lokalisierung und Währung

Da BandMath für tourende Bands und Veranstalter auf der ganzen Welt entwickelt wurde, formatiert jeder Arbeitsbereich Beträge sauber passend zu deiner Währung und bietet Nutzern mit mehreren Rollen einen blitzschnellen Workspace-Wechsel.

## Deine Heimatwährung festlegen

Wenn du zum ersten Mal [deinen Band-Arbeitsbereich erstellst](../Getting_Started/01_Creating_a_Band.md) (oder einen Promoter- / Venue- / Tour-Manager-Workspace), wählst du deine **Home Currency** aus den 12 unterstützten Dezimalwährungen von BandMath (`EUR €`, `USD $`, `GBP £`, `CAD CA$`, `AUD A$`, `NZD NZ$`, `CHF`, `PLN zł`, `CZK Kč`, `SEK`, `NOK`, `DKK`).

:::note Dauerhafte Sperre der Heimatwährung (`BASE CURRENCY 🔒 LOCKED`)
Unmittelbar nach dem Erstellen eines leeren Arbeitsbereichs kannst du deine Währung in den Settings prüfen. **Sobald dein Arbeitsbereich jedoch Transaktionen, Bestellungen oder Events erfasst hat, wird deine Home Currency dauerhaft gesperrt (`LOCKED`)**, damit historische Abrechnungen, Lager-COGS-Bewertungen und Stripe-Auszahlungen niemals durch einen Währungswechsel mitten auf Tour verfälscht werden können.

**BandMath führt keine Multi-Währungs-Unterkonten:** Alle Ledger-Zahlen arbeiten `1:1` in deiner gesperrten Home Currency. Wenn du über Grenzen hinweg tourst, lies **[Multi-Currency Touring](../Advanced_Workflows/02_Multi_Currency_Touring.md)**!
:::

## Währungsformatierung bei Eingaben

BandMath formatiert deine Finanzeingaben und Kennzahlen automatisch mit deinem gesperrten Währungssymbol (und füllt z. B. `€` in **Add Transaction** sowie in den Einkaufs-/Verkaufspreisfeldern unter **Merch Warehouse → `ADD STOCK`** vorab aus), um Tippfehler in dunklen Backstage-Räumen zu vermeiden.

![Currency Formatting in Merch Warehouse](./assets/currency-formatting.png)

## Einheitliche Einstellungen (`BAND` / `VENUE SETTINGS` vs. `USER SETTINGS`) & `Switch Workspace`

Öffne oben rechts das **Menu Drawer (`≡`)**:
* **Jederzeit Arbeitsbereich wechseln (`Switch Workspace`):** Springe blitzschnell zwischen mehreren **Artist (Band)**-, **Promoter**-, **Venue**- und **Tour Manager**-Profilen unter einem einzigen Login.
* **Settings → `BAND SETTINGS` / `VENUE SETTINGS`:** Verwalte Organisationsdaten, **`Current Roster`**, **`DEFAULT TAX RATE (%)`**, **Stripe Payouts** sowie **`Ledger CSV`**- / **`Fan Emails`**-Exporte.
* **Settings → `USER SETTINGS`:** Sieh **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`)**, verwalte deine E-Mail-Adresse, lies **Terms of Service** & **Privacy Policy**, starte den **App Orientation Guide** erneut oder löse **Delete Account** aus.
* **Support:** Sende Nachrichten inklusive Screenshots direkt aus der App an unser Team.
