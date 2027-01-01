---
sidebar_position: 5
sidebar_label: Terminale bramkowe, kasy i Tryb Bramkarza
---
# POS biletów bramkowych, kasy biletowe i Tryb Bramkarza

Gdy otwierają się drzwi klubu lub festiwalu, fani z kolejki kupują **bilety na bramce (Door Tickets)**, podczas gdy posiadacze biletów z przedsprzedaży mają skanowane swoje **bilety QR**. BandMath zapewnia promoterom, klubom, tour managerom i zespołom kompletny wielotelefonowy system kasy biletowej i skanera wejściowego — bez ujawniania ksiąg finansowych zaplecza.

---

## 1. Wieloopiekunowy POS biletów bramkowych (`ADD TICKET`)

Na koncercie organizator, który prowadził przedsprzedaż online, nie zawsze jest tą samą osobą, która przyjmuje gotówkę lub karty przy wejściu. Każdy uprawniony uczestnik wydarzenia może nabijać bilety z wejścia na własne połączone konto sprzedawcy (Merchant Account) lub do kasy `Cashbox`:

1. Stuknij sprzedaż wybranej puli biletowej na koncercie (otwierając **`ADD TICKET`**), wybierz ilość i zdecyduj, czy od razu wpuścić fana na salę (**`Check in immediately (Walk-up door entry)`**), czy zostawić pole odznaczone dla **sprzedaży stacjonarnej z wyprzedzeniem** *(która wysyła e-mailem aktywny, niezeskanowany bilet QR na wieczór koncertowy)*.

![Add Door Ticket Sheet](./assets/door-add-ticket.png)

2. Otwórz **`SHOPPING CART`** i rozlicz fana metodą **`Card`** (**Tap to Pay**), **`Cash`** lub **`Pay by QR Code`**.
3. Jeśli fan otrzymuje przepustkę QR na e-mail, pobierz jego adres na ekranie **`Sold! Send QR Tickets`** (z opcjonalną zgodą GDPR **`Join Mailing List`**) — a przy natychmiastowym wejściu z bramki (`Check in immediately`) wyślij paragon lub stuknij **`Skip Receipt`** na ekranie **`Sold! Email Receipt?`**, aby kolejka przy drzwiach szła błyskawicznie!

![Sold! Send QR Tickets](./assets/email-qr-tickets.png)

![Sold! Email Receipt with Skip Option](./assets/email-receipt-skip.png)

4. **Automatyczna kompensacja na stole rozliczeniowym:** W [Closing Room](/pl/docs/Events_and_Closing_Room/Multi_Band_Closing_Room) BandMath rozdziela `Web Sales Net` od `Door Sales Net` według opiekunów i automatycznie potrąca zebraną gotówkę z końcowych wypłat.

---

## 2. Personel i kasy biletowe (`6-Character Till Codes` i parowanie terminali QR)

Większe sale i festiwale obsługują jednocześnie kilka telefonów na wejściu. W swojej przestrzeni Promoter, Venue lub Tour Manager otwórz 3. dolną zakładkę — **`Staff & Box Office Tills`** — aby zarządzać każdym operatorem bramki:

![Staff & Box Office Tills Hub](./assets/promoter-staff-tills.png)

* **Paruj i nazywaj dedykowane urządzenia bramkowe (`PAIR AS DOOR / BOUNCER TERMINAL`):** Nowe terminale automatycznie otrzymują unikalne, kolejno numerowane nazwy (np. `Door 1`, `Door 2`), a klikając ikonę ołówka **`Rename Terminal`** przy dowolnym wierszu w **`Staff & Box Office Tills`**, możesz nadać im czytelną etykietę (np. `Main Gate Scanner` lub `VIP Door`). Stuknij **`QR / RE-PAIR`** przy wierszu **`HARDWARE TERMINAL`**, aby wyświetlić jednorazowy kod QR do parowania oraz **6-znakowy Terminal Pairing Code**. Na ekranie logowania telefonu na bramce stuknij **`PAIR AS DOOR / BOUNCER TERMINAL`** i **zeskanuj kod QR** albo **wpisz ręcznie 6-znakowy Terminal Pairing Code** — podpinając urządzenie natychmiast do Twojego konta sprzedawcy bez wpisywania hasła admina.
* **Podłącz osobiste konto pracownika (`JOIN ORGANIZATION WITH TILL CODE`):** Zatrudniony personel bramki posiadający własny login BandMath może również otworzyć **`Settings` → `USER SETTINGS`** i wpisać **6-znakowy Till Code** w sekcji **`JOIN ORGANIZATION WITH TILL CODE`**, aby działać w ograniczonej roli **`DOOR & BOX OFFICE STAFF`**.

![Terminal QR Pairing Sheet](./assets/terminal-qr-pairing-sheet.png)

---

## 3. Aktywne pogotowia kasowe i raporty zmianowe (`SHIFT REPORTS`)

Każda zmiana na kasie biletowej śledzi niezależnie swoje pogotowie kasowe (cash float), sprzedaż kartą oraz sprzedaż gotówkową, dzięki czemu wieczory z wieloosobową obsługą rozliczają się co do grosza:

* **Stuknij `CHECK OUT TERMINAL & START SHIFT` na urządzeniu bramkowym:** Zanim zaczniesz skanować lub sprzedawać bilety na wejściu, operator bramki wpisuje swoje imię oraz opcjonalne początkowe pogotowie kasowe na ekranie **`STANDBY / READY FOR SHIFT`**, aby otworzyć rejestrowaną zmianę.
* **Podgląd bieżących sum zmian, przepustowości i zamykanie zmiany (`SHIFT REPORTS` a Terminal Bramkowy):** Sparowane **Terminale Bramkowe (Door Terminals)** pozostają ograniczone wyłącznie do sprzedaży biletów i skanowania QR (nie wyświetlają przycisku **`SHIFT REPORTS`** przeznaczonego dla organizatora). Organizatorzy kontrolują bieżącą gotówkę brutto, sprzedaż kartą oraz otwarte i zamknięte zmiany w dowolnym momencie w **`Event Details` → `TICKETS` → `SHIFT REPORTS`** lub w **`Staff & Box Office Tills` → `CHECK IN / CASH DROP`**. Raport zawiera podsumowanie **`LIVE DOOR THROUGHPUT (15M)`** pokazujące liczbę skanów z każdego terminala w ciągu ostatnich 15 minut (`scans/min` + łączna liczba skanów) oraz zamówienia i sprzedaż na bramce z ostatnich 15 minut, sortuje terminale **`ACTIVE SHIFT`** nad zmianami **`CLOSED`** oraz śledzi `Tickets Scanned`, `Card / Tap to Pay Sales`, `Starting Cash Float`, `Cash Tickets / Orders Sold`, `Expected Total in Pouch`, `Expected Net Cash Drop` oraz **`Actual Cash Dropped`** z automatycznym statusem **`EXACT MATCH`** lub oznaczeniem rozbieżności.

![Terminal Shift Check-Out Screen](./assets/terminal-shift-checkout.png)

![Terminal Shift Reports Sheet](./assets/end-shift-cash-drop-modal.png)

---

## 4. Tryb Bramkarza (Bouncer Mode), Lista Gości i Blokada Przekazania Telefonu

### Skanowanie QR na żywo i ochrona przed złym koncertem
Otwórz **Bouncer Mode** i włącz **Bouncer Safety Lock** przed przekazaniem telefonu osobie na bramce lub wolontariuszowi:

![Bouncer Scanner Live](./assets/bouncer-scanner-live.png)

* **Natychmiastowa walidacja QR i alert złej daty:** Weryfikuje bilety kupujących w ułamku sekundy z wibracją haptyczną i wyświetla wyraźne ostrzeżenie **Wrong Show Date**, jeśli fan zeskanuje bilet na inną noc wielodniowej rezydencji.
* **Wyjście chronione biometrią / kodem:** Próba wyjścia z Bouncer Mode do `Standings`, `Ledger` lub `Settings` wymaga uwierzytelnienia urządzeniem (Face ID, Touch ID lub kod blokady ekranu).

![Bouncer Wrong Show Date Guard](./assets/bouncer-wrong-show-date.png)

### Lista gości na żywo i anulowania gotówkowe na bramce (`Guest List`)
W **`Event Details` → `TICKETS`** (przewiń na dół) lub bezpośrednio w trybie bramki otwórz **`Guest List`**, aby śledzić postęp wejść na żywo (`116 / 191 checked in`), sprawdzać adresy e-mail kupujących i liczbę biletów (`1 Ticket`, `Scanned`, `All Scanned`), ręcznie wpuszczać uczestników, którym rozładował się telefon, albo **anulować/zwrócić omyłkowe gotówkowe zamówienia biletów na bramce**, tak aby liczniki wejść i rozliczenie gotówki w kasie zgadzały się co do grosza.

![Event Guest List Sheet](./assets/guest-list-sheet.png)

### Blokada gestu wyjścia do pulpitu: Przypinanie aplikacji na Androidzie i Dostęp nadzorowany na iOS

**Bouncer Safety Lock** w BandMath blokuje personelowi bramki przełączanie zakładek wewnątrz aplikacji. Połącz ją z systemową blokadą kiosku w telefonie, aby zablokować także **gest powrotu do ekranu głównego / przełącznik aplikacji**:

#### Na Androidzie (App Pinning / Przypinanie aplikacji)
1. **Konfiguracja jednorazowa:** Otwórz **Ustawienia (Settings)** Androida → **Bezpieczeństwo i prywatność (Security & privacy)** (lub **Security**) → **Więcej ustawień zabezpieczeń (More security & privacy)** (lub **Advanced**) → **Przypinanie aplikacji (App pinning)** *(na Samsung One UI nazywa się to **Przypnij okna / Pin windows**)*, włącz opcję (**On**) i zaznacz **Pytaj o PIN przed odpięciem (Ask for PIN before unpinning)**.
2. **Przypnij BandMath:** Włącz **Bouncer Safety Lock** w BandMath, następnie otwórz **Przegląd (Overview)** *(ekran ostatnich aplikacji / App Switcher w Androidzie)*:
   * **Nawigacja gestami:** Przesuń palcem powoli w górę od dolnej krawędzi i **przytrzymaj**, aż pojawią się karty aplikacji.
   * **Nawigacja 3-przyciskowa:** Stuknij **kwadratowy (`■`) przycisk ostatnich aplikacji**.
3. Stuknij **ikonę aplikacji BandMath** nad kartą podglądu, a następnie wybierz **Przypnij (Pin)** (lub **Pin this app**).
4. **Aby odpiąć:** Przesuń w górę i **przytrzymaj** *(lub przytrzymaj **Wstecz (`◀`) + Ostatnie (`■`)** w trybie 3 przycisków)* i odblokuj PIN-em / biometrią.

#### Na iPhonie i iPadzie (Dostęp nadzorowany / Guided Access)
1. **Konfiguracja jednorazowa:** Otwórz w iOS **Ustawienia (Settings)** → **Dostępność (Accessibility)** → **Dostęp nadzorowany (Guided Access)** → **Włącz (On)** i ustaw **Ustawienia kodu (Passcode Settings)** / **Face ID / Touch ID**.
2. **Zablokuj w BandMath:** Włącz **Bouncer Safety Lock**, **kliknij trzykrotnie przycisk boczny** *(lub przycisk Początek)* i stuknij **Start**.
3. **Aby wyjść:** **Kliknij trzykrotnie przycisk boczny** *(lub dwukrotnie z Face ID / Touch ID)*, uwierzytelnij się i stuknij **Koniec (End)**.

:::note Wymagany aparat mobilny do skanowania QR na żywo
Skanowanie biletów QR kamerą na żywo w **Bouncer Mode** jest dostępne w aplikacjach mobilnych **iOS i Android**. W przeglądarkach internetowych korzystaj z podglądu **Guest List** na żywo do ręcznego sprawdzania uczestników.
:::
