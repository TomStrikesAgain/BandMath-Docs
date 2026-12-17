---
sidebar_position: 5
sidebar_label: Arkusz Rozliczeń Wielozespołowych
---
# Jak Rozliczyć Wielozespołowy Arkusz Koncertu (Gwarancja vs. Podział z Bramki)

Rozliczanie wieczoru koncertowego z kilkoma zespołami nie powinno oznaczać kłótni nad pobazgraną serwetką albo zepsutym arkuszem o 2:00 w nocy. Niezależnie od tego, czy jesteś **Promotorem**, **Klubem (Venue)**, **Tour Managerem**, czy **Zespołem**, **Closing Room** w BandMath (`Event Details` → **`DEAL SHEET`**) działa jak kalkulator rozliczenia koncertu i podziału bramki na żywo—zamieniając sprzedaż biletów, gwarancje stałe, wynajem sali, prowizje od merchu i wspólne napiwki w jeden zweryfikowany **Arkusz Rozliczenia (Deal Sheet)**.

![Główny Arkusz Deal Sheet Promotora](./assets/closing-room-deal-sheet.png)

:::tip
Każdy podstawowy przepływ Closing Room i rozliczeń Deal Sheet w BandMath jest **Darmowy na Zawsze (`€0`)**—sprawdź pełne zestawienie funkcji na [itsbandmath.com/features](https://itsbandmath.com/features) oraz szczegóły planów na [itsbandmath.com/pricing](https://itsbandmath.com/pricing).
:::

---

## 1. Wybór Struktury Umowy: Gwarancja vs. Procent z Bramki vs. Hybryda

Wewnątrz **`DEAL SHEET`** organizatorzy konfigurują dokładne warunki rozliczenia dla każdego zespołu lub umowy klubowej za pomocą czterech obsługiwanych struktur:

* **Gwarancja (`$ FLAT FEE`):** Stała minimalna wypłata obiecana przez **Klub** lub **Promotora** niezależnie od frekwencji (z szybkimi presetami lub własną kwotą). Najlepsza, gdy koncertujący zespół potrzebuje przewidywalnego pokrycia kosztów busa, ekipy i noclegów.
* **Podział z Bramki (`%`):** Procentowy udział w przychodach netto z biletów i kasy na bramce (po odliczeniu skonfigurowanych podatków biletowych i prowizji Stripe). Idealny na wspólne składy, lokalne showcase'y i noce z dzielonym ryzykiem.
* **Hybryda Gwarancja + Procent z Bramki:** Łączy stałą podłogę **`$ FLAT FEE`** z dodatkowym udziałem procentowym po przekroczeniu ustalonego progu rentowności bramki.
* **Stały Wynajem Sali (Flat Room Rent):** Odlicza stały koszt wynajmu klubu od przychodów brutto/netto z kasy przed podziałem reszty między promotora i występujące zespoły.

![Arkusz Warunków Gwarancji Stałej](./assets/flat-deal-term.png)

---

## 2. Uwzględnianie Prowizji Klubu od Merchu i Okien Czasowych Merchu

W przeciwieństwie do ręcznych arkuszy, gdzie utargi z merchu mieszają się z wielodniowym stanem trasowym, BandMath automatycznie łączy merch z wieczoru koncertowego:

1. **Przypisanie przez Okno Merchu (`Merch Window`):** Każdy koncert definiuje **`Merch Window`** (domyślnie `3:00 PM – 4:00 AM` lub ustawione indywidualnie na koncerty popołudniowe i festiwale). Każda sprzedaż merchu **`Cash`** lub **`Card`** zapisana w tym oknie trafia prosto do **`MERCH BREAKDOWN`** koncertu.
2. **Matematyka Netto Prowizji od Merchu:** Gdy **Promotor**, **Klub** lub **Tour Manager** skonfiguruje **`MERCH CUTS`** w **`DEAL SHEET`**, BandMath oblicza procent klubu/promotora od przychodu netto z merchu—z wyłączeniem podatku VAT (`VAT Bank`) i prowizji Stripe—dzięki czemu zespoły nigdy nie płacą prowizji klubowej od podatku należnego urzędowi skarbowemu.

![Arkusz Prowizji od Merchu Klubu](./assets/venue-merch-cuts-sheet.png)

![Szczegółowe Zestawienie Merchu Koncertu](./assets/event-merch-breakdown.png)

---

## 3. Dodanie „The Hat” (Wspólna Pula Koncertowa i Napiwki od Fanów)

Gdy podczas koncertu zbierane są wspólne napiwki od fanów lub wspólna pula **Donations** (**The Hat**), BandMath trzyma pieniądze z napiwków oddzielnie od opodatkowanych podziałów biletowych i kieruje udział każdego zespołu czysto na jego **`DEAL SHEET`**, bez zniekształcania wyliczeń VAT.

![Panel Księgi i Rozliczeń Promotora](./assets/promoter-ledger-hub.png)

---

## 4. Prywatny Widok Zespołu, Blokady i E-maile z Podsumowaniem Zamknięcia

* **Główny Arkusz Organizatora vs. Prywatny Widok Zespołu:** Promotorzy, Kluby i Tour Managerowie mogą przełączać się przyciskiem **`SWITCH`** między arkuszami poszczególnych zespołów i odhaczać **`Settlement Checklist`**. Każdy połączony zespół widzi wyłącznie swój własny **`PRIVATE DEAL VIEW`** (`Web Ticket Sales`, `Door Sales`, `Venue Merch Cut` oraz **`TOTAL DEAL PAYOUT`**), utrzymując prywatne gwarancje innych grup w poufności.
* **Blokady Bezpieczeństwa i `UNMARK / REVERT`:** Po oznaczeniu strony jako **`SETTLED`** edycje finansowe zostają zablokowane, aby zapobiec przypadkowym rozbieżnościom po wypłacie—z jawnym zabezpieczeniem **`UNMARK / REVERT`**, jeśli korekta jest naprawdę konieczna.
* **Oficjalne Zestawienia Zamknięcia:** Dotknij **`SEND CLOSING STATEMENTS`**, aby wysłać e-mailem szczegółowe podsumowania/PDF rozliczeń do każdego połączonego i niepołączonego zespołu z listy.

![Prywatny Widok Deal Sheet Zespołu](./assets/band-deal-sheet.png)

Aby zobaczyć instrukcję krok po kroku w interfejsie, przejdź do [Wielozespołowego Closing Roomu i Rozliczeń Nocnych](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md), lub porównaj plany na [itsbandmath.com/pricing](https://itsbandmath.com/pricing).
