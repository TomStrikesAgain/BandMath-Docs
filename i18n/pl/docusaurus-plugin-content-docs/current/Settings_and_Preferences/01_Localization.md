# Lokalizacja i waluta

Ponieważ BandMath powstał z myślą o koncertujących zespołach i organizatorach na całym świecie, każda przestrzeń robocza formatuje pola kwot pod wybraną walutę, dając jednocześnie osobom o wielu rolach natychmiastowe przełączanie między przestrzeniami.

## Ustawianie waluty domowej (Home Currency)

Gdy po raz pierwszy [tworzysz przestrzeń zespołu](../Getting_Started/01_Creating_a_Band.md) (albo przestrzeń Promoter / Venue / Tour Manager), wybierasz swoją **Walutę domową (Home Currency)** spośród 12 obsługiwanych walut dziesiętnych w BandMath (`EUR €`, `USD $`, `GBP £`, `CAD CA$`, `AUD A$`, `NZD NZ$`, `CHF`, `PLN zł`, `CZK Kč`, `SEK`, `NOK`, `DKK`).

:::note Trwała blokada waluty domowej (`BASE CURRENCY 🔒 LOCKED`)
Zaraz po utworzeniu pustej przestrzeni roboczej możesz jeszcze przejrzeć ustawienia waluty w Settings. Jednak **z chwilą zapisania jakichkolwiek transakcji, zamówień lub wydarzeń Twoja waluta domowa zostaje trwale zablokowana (`LOCKED`)**, dzięki czemu historyczne rozliczenia, wyceny kosztów magazynu (COGS) i wypłaty Stripe nigdy nie zostaną uszkodzone przez zmianę waluty w połowie trasy.

**BandMath nie prowadzi wielowalutowych subksiąg:** wszystkie wartości w księdze działają `1:1` w zablokowanej walucie domowej. Gdy przekraczasz granice, sprawdź **[Trasy wielowalutowe](../Advanced_Workflows/02_Multi_Currency_Touring.md)**!
:::

## Formatowanie pól kwotowych

BandMath automatycznie formatuje pola finansowe i wskaźniki przy użyciu symbolu Twojej zablokowanej waluty domowej (np. wstępnie wypełniając `€` w polach cen zakupu i detalicznych w **Add Transaction** oraz **Merch Warehouse → `ADD STOCK`**), aby zapobiec pomyłkom przy wpisywaniu kwot na ciemnym zapleczu klubu.

![Currency Formatting in Merch Warehouse](./assets/currency-formatting.png)

## Zunifikowane ustawienia (`BAND` / `VENUE SETTINGS` a `USER SETTINGS`) i `Switch Workspace`

Otwórz **Menu Drawer (`≡`)** w prawym górnym rogu:
* **Przełączaj przestrzenie w dowolnym momencie (`Switch Workspace`):** Przeskakuj błyskawicznie między wieloma profilami **Artist (Band)**, **Promoter**, **Venue** i **Tour Manager** na jednym loginie.
* **Settings → `BAND SETTINGS` / `VENUE SETTINGS`:** Zarządzaj danymi organizacji, listą **`Current Roster`**, stawką **`DEFAULT TAX RATE (%)`**, kontem **Stripe Payouts** oraz eksportami **`Ledger CSV` / `Fan Emails`**.
* **Settings → `USER SETTINGS`:** Sprawdzaj sekcję **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`)**, zarządzaj adresem e-mail, przeczytaj **Terms of Service** i **Privacy Policy**, uruchom ponownie **App Orientation Guide** albo wywołaj **Delete Account**.
* **Support:** Wysyłaj wiadomości i załączaj zrzuty ekranu bezpośrednio do naszego zespołu prosto z aplikacji.
