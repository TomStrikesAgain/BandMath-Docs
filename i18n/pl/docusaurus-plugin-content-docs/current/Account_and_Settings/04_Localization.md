# Lokalizacja i waluta

Ponieważ BandMath powstał z myślą o koncertujących zespołach i organizatorach na całym świecie, każda przestrzeń robocza formatuje pola kwot pod wybraną walutę, dając jednocześnie osobom o wielu rolach natychmiastowe przełączanie między przestrzeniami.

## Ustawianie i zmiana waluty bazowej (`Base Currency` / `Home Currency`)

BandMath obsługuje 13 walut dziesiętnych (`EUR €`, `USD $`, `GBP £`, `CAD CA$`, `MXN MX$`, `AUD A$`, `NZD NZ$`, `CHF`, `PLN zł`, `CZK Kč`, `SEK`, `NOK`, `DKK`):
* **Przestrzenie Zespołu (`Artist / Band`):** Wybierz swoją **walutę domową (`Home Currency`)** przy [tworzeniu przestrzeni zespołu](/pl/docs/Getting_Started/Creating_a_Band) albo zmień ją w **`Menu (≡)` → `Settings` → `BAND SETTINGS`**.
* **Przestrzenie `Promoter`, `Venue` i `Tour Manager`:** Nowe przestrzenie `Promoter`, `Venue` i `Tour Manager` domyślnie startują w **`EUR (€)`** podczas początkowego onboardingu. Aby zmienić **`Base Currency`**, otwórz **`Menu (≡)` → `Settings` → `PROMOTER SETTINGS` / `VENUE SETTINGS`** i wybierz docelową walutę przed zapisaniem pierwszego wydarzenia lub transakcji.

:::note Trwała blokada waluty domowej (`BASE CURRENCY 🔒 LOCKED`)
Zaraz po utworzeniu pustej przestrzeni roboczej możesz jeszcze przejrzeć ustawienia waluty w Settings. Jednak **z chwilą zapisania jakichkolwiek transakcji, zamówień lub wydarzeń Twoja waluta domowa zostaje trwale zablokowana (`LOCKED`)**, dzięki czemu historyczne rozliczenia, wyceny kosztów magazynu (COGS) i wypłaty Stripe nigdy nie zostaną uszkodzone przez zmianę waluty w połowie trasy.

**BandMath nie prowadzi wielowalutowych subksiąg:** wszystkie wartości w księdze działają `1:1` w zablokowanej walucie domowej. Gdy przekraczasz granice, sprawdź **[Trasy wielowalutowe](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**!
:::

## Formatowanie pól kwotowych

BandMath automatycznie formatuje pola finansowe i wskaźniki przy użyciu symbolu Twojej zablokowanej waluty domowej (np. wstępnie wypełniając `€` w polach cen zakupu i detalicznych w **Add Transaction** oraz **Merch Warehouse → `ADD STOCK`**), aby zapobiec pomyłkom przy wpisywaniu kwot na ciemnym zapleczu klubu.

![Currency Formatting in Merch Warehouse](./assets/currency-formatting.png)

## Zunifikowane ustawienia (`BAND` / `VENUE SETTINGS` a `USER SETTINGS`) i `Switch Workspace`

Otwórz **Menu Drawer (`≡`)** w prawym górnym rogu:
* **Przełączaj przestrzenie w dowolnym momencie (`Switch Workspace`):** Przeskakuj błyskawicznie między wieloma profilami **Artist (Band)**, **Promoter**, **Venue** i **Tour Manager** na jednym loginie.
* **Settings → `BAND SETTINGS` / `VENUE SETTINGS`:** Zarządzaj danymi organizacji (w tym opcjonalnym **logo zespołu (`Band Logo`)** dla Setlist PDF), listą **`Current Roster`**, sekcją **`Financial Settings`** (**`Base Currency`** i **`DEFAULT TAX RATE (%)`** — dostępnymi dla **wszystkich zespołów w planie Free**, jak i płatnych kont Merchant Account), kontem **Stripe Payouts** *(Merchant Account)* oraz eksportami **`Ledger CSV` / `Fan Emails`**.
* **Settings → `USER SETTINGS`:** Sprawdzaj sekcję **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`)**, zarządzaj adresem e-mail, przeczytaj **Terms of Service** i **Privacy Policy**, uruchom ponownie **App Orientation Guide** albo wywołaj **Delete Account**.
* **Support:** Wysyłaj wiadomości i załączaj zrzuty ekranu bezpośrednio do naszego zespołu prosto z aplikacji.

## Obsługiwane języki i kraje z pełną funkcjonalnością

Aplikacja BandMath, portale webowe, kasa biletowa dla fanów oraz Baza Wiedzy są w pełni zlokalizowane w **6 językach**: **English (`EN`)**, **Français (`FR`)**, **Español (`ES`)**, **Deutsch (`DE`)**, **Polski (`PL`)** i **Italiano (`IT`)**.

Pełne konta handlowe Stripe (Tap to Pay, kody QR Stripe i sprzedaż biletów online) są obsługiwane w **37 krajach**: **USA (`US`)**, **Kanadzie (`CA`)**, **Meksyku (`MX`)**, **29 krajach UE/EOG**, **Wielkiej Brytanii (`UK`)**, **Szwajcarii (`CH`)**, **Australii (`AU`)** i **Nowej Zelandii (`NZ`)** *(Brazylia, Chile i Argentyna nie są obecnie obsługiwane)*.
