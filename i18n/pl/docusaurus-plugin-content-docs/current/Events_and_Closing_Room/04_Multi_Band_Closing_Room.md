---
sidebar_position: 6
sidebar_label: Closing Room i rozliczenie
---
# Wielozespołowy Closing Room i rozliczenie koncertu

Pod koniec nocy rozliczenie składu nie powinno wymagać popsutego arkusza kalkulacyjnego ani bazgrołów na paragonach. **Closing Room** w BandMath (`Event Details` → **`DEAL SHEET`**) łączy **Promotera**, **Klub (Venue)**, **Tour Managera** oraz każdy **Zespół (Band)** ze składu w jednej wspólnej, matematycznie zweryfikowanej księdze rozliczeniowej.

![Promoter Master Deal Sheet](./assets/closing-room-deal-sheet.png)

---

## 1. Arkusz główny Organizatora/Klubu a prywatny widok Zespołu

Nie każda strona musi widzieć stawkę gwarantowaną innego zespołu:
* **Arkusz Organizatora / Główny (Promoter, Venue, Tour Manager):** Zawiera rozwijaną listę **`SWITCH`** (`Deal sheet 5 of 6`) do przełączania między podsumowaniem Promotera/Klubu a arkuszem rozliczeniowym dowolnego zespołu, umożliwia ustawianie gwarancji **`$ FLAT FEE`**, sprawdzanie szczegółowych prowizji klubu od merchu (Venue Merch Cuts), odhaczanie **`Settlement Checklist (Nightly Closeout)`**, edycję **`Merch Window`**, dopisywanie pozycji **`CASHBOX & NIGHTLY CLOSEOUT`** (`+ INCOME`) oraz wysyłkę zestawień końcowych.
* **Prywatny widok zespołu (Band Privacy View):** Wyświetla nagłówek **`PRIVATE DEAL VIEW • MANAGED BY ...`**, pokazując przejrzyste podziały Waszego zespołu (`Web Ticket Sales`, `Door Sales`, `Venue Merch Cut`), **`TOTAL DEAL PAYOUT`**, status rozliczenia (**`SETTLED`**) i aktywne okno **`Merch Window`**, jednocześnie utrzymując prywatne stawki innych wykonawców w tajemnicy.

![Band Private Deal Sheet View](./assets/band-deal-sheet.png)

---

## 2. Gwarancje, wspólna pula koncertu, datki (`Donations`) i prowizje klubu od merchu

W zakładce **`DEAL SHEET`** organizatorzy czysto łączą podziały z biletów, stawki stałe, wspólne koszty, **datki (`Donations`)** od publiczności i prowizje od merchu:

* **Stałe gwarancje i wynajem sali (`$ FLAT FEE`):** Wybierz szybkie presety (`€100`, `€200`, `€300`, `€500` lub `Custom`) i wskaż, czy wypłaca **Venue**, czy **Promoter**.

![Flat Guarantee Term Sheet](./assets/flat-deal-term.png)

* **Wspólne koszty produkcji (proces w 2 krokach):**
  1. Otwórz **`BILL & INFO`** → stuknij **`+ ADD`** → **`Sound / Crew`**, aby dodać realizatora dźwięku, ochronę lub członka ekipy produkcyjnej do koncertu.
  2. Otwórz **`DEAL SHEET`** → stuknij **`SWITCH`**, aby przełączyć się na arkusz tego realizatora/ekipy → stuknij **`FLAT PAY`** → wybierz **`Shared Across Bands`**, aby równo podzielić koszt produkcji pomiędzy zespoły ze składu (z automatycznym zaokrąglaniem co do centa przez **[Penny Catcher](/pl/docs/Ledger_and_Treasury/The_Penny_Catcher)** oraz przeliczaniem na żywo, jeśli któryś zespół dołączy w trakcie wieczoru).
* **Wspólna pula koncertu, `EXTRA PAY` i `Donations` (`1/N`, `%`, Fixed):** Podziel wspólne koszty produkcji lub wspólne przychody — w tym **`Donations`** (gotówkowe/kartowe datki i zbiórki „co łaska” rejestrowane przez **`+ INCOME`**) — pomiędzy zespoły ze składu z automatycznym zaokrąglaniem co do centa przez **[Penny Catcher](/pl/docs/Ledger_and_Treasury/The_Penny_Catcher)** oraz przeliczaniem na żywo, jeśli któryś zespół dołączy w trakcie wieczoru. W **`DEAL SHEET`** chip **`EXTRA PAY`** (plus skrót bonusu barowego na karcie artysty) otwiera **`ADD SHOW POT INCOME`** z kalkulatorem procentowym, suwakiem i auto-bilansowaniem.
* **Arkusz podziału biletów (`TICKET SPLIT` — `WEB SALES` i `DOOR SALES`):** Widoczny zawsze w **`DEAL SHEET`** tuż po **`MERCH CUTS`**, pozwala jednym ruchem podzielić pulę biletów online i z bramki:
  * **Zakładki `WEB SALES` i `DOOR SALES`:** Przełączaj się między przedsprzedażą online a sprzedażą na bramce z podglądem liczby biletów i sum Net/Gross.
  * **Podstawa puli (`Net of VAT` / `Gross` + `Deduct Stripe`):** Wybierz, czy podział liczy się przed czy po podatku od biletów oraz czy najpierw odliczyć prowizje Stripe.
  * **`SHOW FORMULA PRESETS`:** **`100% Own Links`** *(Web Sales: każdy zatrzymuje 100% sprzedaży ze swojego **[linku atrybucyjnego](/pl/docs/Events_and_Closing_Room/Online_Ticketing_and_Promoter_Links)**)*, **`Split Evenly`** *(równy podział)*, **`Pro-Rata by Sales`** *(proporcjonalnie do sprzedaży z linków, lub równo przy 0 sprzedaży z linków)* oraz **`Custom`** *(własne procenty; powyżej 100% przycisk zmienia się w **`BALANCE`**)*.
  * **`House Remainder` i `✓ APPLY DEALS`:** Włączaj/wyłączaj uczestników, sprawdzaj **`Assigned`** vs. **`House Remainder`** i stuknij **`✓ APPLY DEALS`**, aby zapisać warunki na wszystkich arkuszach.

![Arkusz Ticket Split](./assets/ticket-split-sheet.png)
* **Prowizje klubu od merchu (Hall Fees) i zestawienia (`MERCH CUTS`):** **Promoterzy**, **Kluby (Venues)** i **Tour Managerowie** mają pełną konfigurację **`MERCH CUTS`** bezpośrednio w **`DEAL SHEET`** *(uwaga: sekcja `MERCH CUTS` odblokowuje się automatycznie po dołączeniu do składu co najmniej jednego zespołu posiadającego kategorie merchu)*. Ustawiaj gotowe lub własne stawki procentowe klubu (**`10%`**, **`15%`**, **`20%`**, **`25%`**, **`Custom`**), przełączaj opcje **`Net of Tax`** oraz **`Less Stripe`** i wybieraj dokładnie, które kategorie merchu podlegają prowizji dla danego zespołu w **`VENUE MERCH CUTS (HALL FEES)`**. BandMath zbiera zamówienia POS z merchu ze skonfigurowanego okna **Merch Window** i weryfikuje dokładne sumy sztuk, kosztów zakupu (COGS) oraz zysku w **`MERCH BREAKDOWN`**.

![Venue Merch Cuts Sheet](./assets/venue-merch-cuts-sheet.png)

![Event Merch Breakdown Sheet](./assets/event-merch-breakdown.png)

---

## 3. Wieloopiekunowa kompensacja i zapis w księdze

Ponieważ bilety mogą być sprzedawane online przez jednego organizatora, a na bramce przez wielu opiekunów, arkusze Deal Sheet automatycznie wyliczają końcowe koperty rozliczeniowe netto — uznając udziały z biletów i gwarancje, a potrącając wspólne koszty produkcji, prowizje klubu od merchu oraz wszelką gotówkę i płatności kartowe z bramki już zebrane przez daną stronę.

Gdy pozycja rozliczeniowa zostanie oznaczona jako rozliczona:
* **Śledzenie opieki (`Cash` vs. `Bank Transfer` / płatność mieszana):** Wskaż, czy środki trafiły do **`Band Bank`**, **`Cashbox`**, czy do kieszeni konkretnego aktywnego członka zespołu.
* **Natychmiastowa synchronizacja z księgą zespołu:** **Transaction Feed** i **Standings** Twojego zespołu aktualizują się automatycznie (`Show Payout` + `Cashbox` / opieka członka), eliminując podwójne wpisywanie danych.

---

## 4. Wysyłka końcowych rozliczeń jednym stuknięciem

Gdy **`Settlement Checklist`** jest gotowa, osoba zamykająca noc stuknie **`Email Final Closing Receipts`** na dole **`DEAL SHEET`**:
* BandMath wysyła prywatnościowo wydzielone, gotowe dla księgowości zestawienia końcowe HTML na e-mail do Klubu (`Venue`), `Promoter`, `Tour Manager` oraz każdego Zespołu ze składu (włącznie z niepodpiętymi slotami offline posiadającymi adres e-mail).
* Jeśli po wysłaniu podsumowań zmienią się warunki rozliczenia, pozycje puli lub statusy wypłat, BandMath wyświetla **znacznik nieaktualnego potwierdzenia**, przypominając o ponownej wysyłce.

:::tip Zespoły koncertujące za granicą (inna waluta domowa)
Ponieważ wielozespołowy Closing Room działa w jednej wspólnej walucie, zagraniczne zespoły korzystające z innej waluty domowej pozostają na arkuszu Organizatora jako **sloty offline / niepodpięte (offline/unlinked slots)** z własnym adresem e-mail. Mimo to otrzymują pełny, szczegółowy raport **Event Closing Statement** w lokalnej walucie koncertu i zapisują przeliczoną wypłatę w swojej księdze w walucie domowej! Zobacz **[Trasy wielowalutowe](/docs/Touring_Playbooks/cross-border-touring-one-home-currency#b-foreign-venue-closing-rooms-vs-diy-headline-shows-abroad)**.
:::
