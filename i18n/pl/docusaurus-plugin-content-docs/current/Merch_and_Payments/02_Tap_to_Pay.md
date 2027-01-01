# Przewodnik sprzedawcy dla Tap to Pay na iPhone i Androida

![Apple Tap to Pay on iPhone Lifestyle](./assets/apple_tap_to_pay_goods.jpg)

Przyjmowanie zbliżeniowych płatności na miejscu jest prostsze niż kiedykolwiek dzięki **Tap to Pay on iPhone** oraz **Tap to Pay on Android**.

Te technologie zamieniają zwykły smartfon w bezpieczny terminal zbliżeniowy do kart. Pozwalają **Zespołom (Bands)**, **Promoterom**, **Klubom (Venues)** i **Tour Managerom** akceptować fizyczne zbliżeniowe karty kredytowe i debetowe, a także portfele cyfrowe takie jak **Apple Pay** i **Google Pay**, bezpośrednio na telefonie — bez dodatkowych czytników czy kabli.

:::warning Ograniczenie na trasach zagranicznych
Ze względu na regulacje bankowe Tap to Pay on iPhone oraz Tap to Pay on Android **działają wyłącznie w kraju Twojej rejestracji** (kraju, w którym zarejestrowane jest Twoje konto bankowe Stripe). Podczas trasy za granicą korzystaj z [Kodów QR Stripe](/pl/docs/Merch_and_Payments/Stripe_QR_Codes) (`Pay by QR Code` w koszyku Checkout), aby bezproblemowo przyjmować płatności kartą.
:::

## Konfiguracja Tap to Pay

Zanim zaczniesz przykładać karty przy stoisku z merchem lub na bramce:
1. Otwórz **`Menu (≡)` → `Settings`** (`BAND SETTINGS` lub `VENUE / PROMOTER SETTINGS` → `USER SETTINGS`) i podłącz konto **Stripe Payouts**.
2. Włącz Tap to Pay (`Welcome to Tap to Pay`), gdy pojawi się komunikat — albo włącz tę opcję w Ustawieniach, jeśli przy kasie zobaczysz komunikat **`Tap to Pay is Not Enabled`**.

![Tap to Pay Welcome Setup](./assets/ttp-welcome.png)

## Sprzedaż merchu a sprzedaż biletów na bramce

Możesz używać Tap to Pay w obu ścieżkach sprzedaży bezpośredniej w BandMath:
* **Przy stoisku z merchem (Zespoły):** Wybierz produkty i rozmiary w **`Merch Store`**, otwórz pływający koszyk **Cart** (`SHOPPING CART`) i wybierz **`Card`**.
* **W kasie biletowej / na bramce (Promoterzy, Kluby, Tour Managerowie i Zespoły):** Otwórz **`Event Details` → `TICKETS`** (lub sparowany terminal sprzętowy), dodaj bilety bramkowe (`ADD TICKET`) i wybierz **`Card`** w **`SHOPPING CART`**. Zobacz [POS biletów bramkowych, terminale i Tryb Bramkarza](/pl/docs/Events_and_Closing_Room/Door_Tickets_and_Bouncer_Mode).

![Enable Tap to Pay Prompt](./assets/enable-ttp-sheet.png)

## Jak przyjąć płatność (iPhone)

![Tap to Pay Merchant Education Guide](./assets/ttp-merchant-education.png)

1. Skompletuj zamówienie w **`SHOPPING CART`** i wybierz **`Card`**.
2. Podaj swojego iPhone'a klientowi. Ekran wyświetli kwotę do zapłaty, nazwę sprzedawcy oraz symbol zbliżeniowy.
3. Poproś klienta o przyłożenie karty zbliżeniowej poziomo albo swojego iPhone'a / Apple Watcha do **górnej krawędzi Twojego iPhone'a** nad symbolem płatności zbliżeniowej.
4. Gdy zobaczysz zielony znacznik potwierdzenia, płatność jest zakończona!

## Jak przyjąć płatność (Android)

1. Skompletuj zamówienie w **`SHOPPING CART`** i wybierz **`Card`**.
2. Podaj telefon z Androidem klientowi.
3. Poproś klienta o przyłożenie karty zbliżeniowej lub smartfona do **tylnej strefy anteny NFC Twojego telefonu**.
4. Po autoryzacji transakcja zakończy się automatycznie!

### Wprowadzanie PIN-u (SCA)
Jeśli bank klienta wymaga podania kodu PIN (częste w Europie), interfejs automatycznie przełączy się na bezpieczną klawiaturę numeryczną, umożliwiając fanowi wpisanie PIN-u na ekranie *(wymaga karty zbliżeniowej obsługującej Online PIN)*.

## Prowizje za przetwarzanie

Gdy przyjmujesz płatność Tap to Pay, jest ona przetwarzana przez Stripe Terminal. Dla kart europejskich opłaty Stripe rozkładają się przejrzyście następująco:

1. **Standardowa prowizja transakcyjna (`1.4% + €0.10`):** Podstawowa opłata Stripe za każdą transakcję potrącana w momencie sprzedaży.
2. **Opłata terminalowa „Tap on Mobile” (`€0.10`):** Stała opłata Stripe za każde zbliżenie, sumowana w paczki i rozliczana raz dziennie.
3. **Opłata ochronna Radar (`€0.05`):** Naliczana wyłącznie przy transakcjach online/wpisywanych ręcznie (np. QR Checkout lub ręcznie wpisana karta), nie przy fizycznym zbliżeniu karty.

## Bezpieczeństwo i prywatność

* **Szyfrowanie end-to-end:** Wszystkie transakcje zbliżeniowe są szyfrowane i przetwarzane przez zabezpieczenia sprzętowe Stripe Terminal / Apple / Google.
* **Zero przechowywanych danych kart:** Numery kart nigdy nie są zapisywane w pamięci Twojego telefonu ani na serwerach BandMath.

## Wymagania sprzętowe

* **iPhone:** iPhone XS lub nowszy z najnowszą wersją systemu iOS.
* **Android:** Włączone NFC, aktywne Usługi Google Play oraz **wyłączone Opcje programistyczne (Developer Options OFF)** w Ustawieniach Androida (Stripe blokuje bezpieczne wpisywanie PIN-u i płatności zbliżeniowe, gdy Opcje programistyczne są aktywne).

<br />
<small>

[Obowiązują warunki korzystania.](/pl/docs/Terms_of_Service#apple-disclaimers)

</small>
