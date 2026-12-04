---
sidebar_position: 4
sidebar_label: Promoterzy, kluby i Tour Managerowie
---
# Szybki start dla Promoterów, Klubów i Tour Managerów

BandMath nie służy wyłącznie zespołom na scenie — został zbudowany również dla **niezależnych Promoterów (Promoters)**, **Menedżerów klubów (Venue Managers)** oraz **Tour Managerów**, którzy bukują składy, advance'ują terminy (holds), obsadzają kasy biletowe, skanują bilety QR na bramce i rozliczają noc na zapleczu.

Gdy utworzysz lub przełączysz się na przestrzeń **Promoter**, **Venue** albo **Tour Manager** (przez menu hamburgerowe **`≡` → `Switch Workspace`**), BandMath przechodzi w wyspecjalizowane **3-zakładkowe centrum kasy biletowej i rozliczeń (3-Tab Box Office & Settlement Hub)**.

---

## 1. 3-zakładkowy pasek kasy i rozliczeń

Organizacje zewnętrzne nie potrzebują matryc rozmiarów koszulek zaśmiecających ekran, gdy otwierają się drzwi klubu. Dolny pasek nawigacji daje natychmiastowy dostęp do trzech dedykowanych zakładek:

1. **Ledger (ikona listy):** Przekrojowa księga koncertów z filtrami **`OPEN`**, **`SETTLED`** i **`ALL`** (oraz wyborem zakresu dat, np. **`ALL TIME`**). Wyświetla czytelne podsumowania **`PROMOTER / VENUE / TOUR MGR TAKE-HOME`**, **`BAND PAYOUTS`**, **`CREW PAYOUTS`** oraz bieżące **`CASHBOX & ACTIVE TILLS`**, z błyskawicznym filtrowaniem i podglądem **`VIEW SETTLED LEDGER`**.

![Promoter Ledger Hub](./assets/promoter-ledger-hub.png)

2. **Calendar / Shows (ikona kalendarza):** Kodowany kolorami kalendarz miesięczny i **`2 WEEKS`** (`LIVE SHOW`, `HOLD / PRIVATE EVENT`, `OFF DAY / BLACKOUT` lub `DARK DAY`), agenda **`TODAY`** z przyciskiem **`+ ADD`** (`New Schedule Item`), wyszukiwarka nadchodzących i archiwalnych koncertów oraz bezpośrednie wejście w wielozespołowe **Event Details**.

![Promoter Shows Calendar](./assets/promoter-shows-calendar.png)

3. **Staff (`Staff & Box Office Tills` — ikona kasy fiskalnej):** Zarządzanie dostępami personelu bramki i sparowanymi terminalami (**Hardware Terminals**). Stuknij **`+ ADD TILL`**, aby dodać pracownika za pomocą `6-character Till Code`, sparować dedykowane telefony na bramce (`QR / RE-PAIR`), sprawdzić aktywne zmiany gotówkowe (**`CHECK IN / CASH DROP`**) lub w każdej chwili odłączyć urządzenie (**`UNPAIR`**).

![Promoter Staff & Box Office Tills](./assets/promoter-staff-tills.png)

---

## 2. Dedykowane konto sprzedawcy, ustawienia i `6-Character Till Codes`

Choć nie jesteś wieloosobowym zespołem, BandMath automatycznie zakłada w tle dedykowane konto **Merchant Account & Cashbox** dla każdej przestrzeni **Promoter**, **Venue** i **Tour Manager**.

Otwórz **`Menu (≡)` → `Settings`**, aby przełączać się między ustawieniami organizacji (**`VENUE SETTINGS` / `PROMOTER SETTINGS`**) a **`USER SETTINGS`** (gdzie operatorzy komercyjni mogą również wybrać swój **`Organization Role Badge`**: **`VENUE`**, **`PROMOTER`** lub **`TOUR MANAGER`**):
* **Profil i dane kontaktowe:** Zapisz nazwę organizacji, miasto/lokalizację, osobę kontaktową i numer telefonu.
* **Merchant & Billing (`Stripe Payouts Connected`):** Podłącz Stripe, aby przejąć przedsprzedaż biletów online i przyjmować zbliżeniowe płatności **Tap to Pay** na bramce z **0% prowizji platformy BandMath**. Zarządzaj planem (**`€99/mo`** Promoter / Venue / Tour Manager Merchant do 200 biletów cyfrowych/wydarzenie, **`€249/mo`** Pro dla obiektów `200+` i festiwali lub dożywotnim pakietem **`€100`** **`BOOTSTRAPPER LIFETIME`**) na `account.itsbandmath.com`.
* **`Base Currency` (`HOME CURRENCY 🔒 LOCKED`):** Blokuje się na Twojej walucie domowej po pierwszym zapisie w księdze.

![Organization Role Badge in User Settings](./assets/external-user-settings.png)

* **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`):** W zakładce **`USER SETTINGS`** zatrudniona obsługa bramki lub kasjerzy mogą wpisać **6-znakowy Till Code**, aby podpiąć własny telefon bezpośrednio jako **`DOOR STAFF / BOX OFFICE`** bez dostępu do wypłat admina i ustawień bankowych.

![Door Staff Settings & Till Code Entry](./assets/door-staff-settings.png)

:::note Darmowe tworzenie koncertów i udział w rozliczeniach
Każda darmowa przestrzeń **Promoter**, **Venue**, **Tour Manager** lub **Band** może bez żadnych opłat tworzyć koncerty, udostępniać 6-znakowe kody koncertów (Show Codes), planować rezerwacje terminów (`Holds`) i dni wolne (`Dark Days`) oraz przeprowadzać pełne wyliczenia w Closing Room. Subskrypcja Merchant oraz podłączone konto Stripe są wymagane wyłącznie przy przetwarzaniu płatności kartą na żywo (przedsprzedaż biletów online lub Tap to Pay).
:::

---

## 3. Główny workflow w dniu koncertu

### Krok 1: Utwórz rezerwacje (Holds) lub koncerty w kalendarzu
* **Advance terminu (Hold):** Stuknij **`+ ADD`** w dowolnym dniu kalendarza (`New Schedule Item`), aby dodać **`DATE HOLD`** lub **`OFF DAY`** (`DARK DAY`), ustawić cykliczność (`ONCE`, `WEEKLY`, `2 WEEKS`, `MONTHLY`) oraz zapisać kontakt do klubu/agenta i notatki produkcyjne.
* **Tworzenie koncertu i zapraszanie zespołów / klubów:** Utwórz Live Show bezpośrednio (ustawiając pule biletowe, stawkę podatku i skład koncertu). BandMath generuje unikalny **6-znakowy Band Invite Code** dla każdego slotu zespołu na karcie **`BILL & INFO`** (zespoły dołączają przez **`Events` → `JOIN SHOW`**), a także **`VENUE INVITE CODE`** po stuknięciu wiersza **`VENUE`** na **`BILL & INFO` → `SHOW CALL SHEET`**, jeśli żadna przestrzeń Venue nie jest jeszcze podpięta.

![Tour Manager Shows Calendar](./assets/tm-shows-calendar.png)

### Krok 2: Przydziel terminale i obsługę bramki
Sparuj dedykowany telefon bramkowy przez **`Staff & Box Office Tills` → `QR / RE-PAIR`** (na ekranie logowania urządzenia na bramce stuknij **`PAIR AS DOOR / BOUNCER TERMINAL`** i zeskanuj kod QR albo wpisz **6-znakowy Terminal Pairing Code**) lub przypisz stałego pracownika przez **`+ ADD TILL`** (`Settings` → `USER SETTINGS` → `JOIN ORGANIZATION WITH TILL CODE`). Organizatorzy kontrolują początkowe pogotowie kasowe i bieżącą sprzedaż gotówkową/kartową każdej kasy w **`Event Details` → `TICKETS` → `SHIFT REPORTS`** lub **`Staff & Box Office Tills` → `CHECK IN / CASH DROP`**.

### Krok 3: Przejmij bilety online i śledź źródła sprzedaży
Stuknij **`Claim Online Ticketing`** w zakładce **Tickets** (można zmieniać, dopóki sprzedano `0` biletów; po sprzedaży Biletu #1 przypisanie blokuje się na stałe). Udostępniaj **`Black QR Code`**, **`White QR Code`** lub śledzone linki **`?ref=`** dla poszczególnych zespołów, promotera, klubu i tour managera bezpośrednio z **`Share Ticket Link`**.

### Krok 4: Skonfiguruj arkusze rozliczeń, rozlicz salę i wyślij raporty e-mail
W zakładce **`DEAL SHEET`** w **Event Details**:
* Użyj **`SWITCH`** (`Deal sheet X of Y`), aby przełączać się między głównym widokiem Klubu/Promotera a arkuszem każdego zespołu ze składu.
* Dodaj gwarancje **`$ FLAT FEE`** lub **prowizje klubu od merchu (Venue Merch Cuts / Hall Fees)** dla wybranych kategorii merchu *(arkusz `MERCH CUTS` odblokowuje się automatycznie na arkuszach Deal Sheet dla Promotera, Klubu i Tour Managera, gdy tylko do składu dołączy co najmniej jeden zespół z kategoriami merchu)*, dostosuj okno sprzedaży merchu (**Merch Window**: `Evening 3 PM – 4 AM`, `Weekend Festival 48h` itd.) i zapisz wypłaty przez **Band Bank** lub **Cashbox (dzisiejsza fizyczna kasa)**.
* Stuknij **`Email Final Closing Receipts`**, aby rozesłać szczegółowe zestawienia końcowe z zachowaniem prywatności do Klubu (`Venue`), `Tour Manager`, `Promoter` oraz każdego zespołu ze składu.

Pełny opis mechaniki wielozespołowej znajdziesz w artykule [Tworzenie i dołączanie do wielozespołowych koncertów](../Events_and_Closing_Room/01_Creating_and_Joining_Shows.md).
