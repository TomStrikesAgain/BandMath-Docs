# Księga Główna (The Ledger)

**The Ledger** to serce BandMath. Jest to system księgowości podwójnego zapisu zaprojektowany specjalnie pod realia koncertujących zespołów.

## Transaction Feed i rejestrowanie transakcji

Cała aktywność finansowa znajduje się w zakładce **Transaction Feed** (druga zakładka na dolnym pasku zespołu). Możesz przeszukiwać transakcje po nazwie lub filtrować po **`ALL`**, **`INFLOW`**, **`EXPENSE`**, **`MERCH`** albo **`TRANSFER`**, a także włączyć przełącznik **`Group Daily Sales`**, aby zwinąć pojedyncze zamówienia przy stoisku z merchem w przejrzyste dzienne sumy.

![Transaction Feed](./assets/transaction-feed.png)

Stuknij środkową zakładkę **`+` (`Add Transaction`)** na dolnym pasku nawigacji, aby przełączać się między **`EXPENSE`**, **`INCOME`** i **`TRANSFER`**:

### Przychody (`INCOME`)
Wszystko od nocnych wypłat z klubu, przez udział z baru, po gwarancje koncertowe — przypisane dokładnie do **Band Bank**, **Cashbox** lub konkretnego członka zespołu.

![Add Income](./assets/add-modify-and-delete-transactions_02.png)

### Wydatki (`EXPENSE`)
Paliwo do busa, hotele, realizator dźwięku, naprawy sprzętu czy posiłki w trasie — z opcjonalnym załącznikiem zdjęcia paragonu (**`+ Add Receipt`**) oraz natychmiastowym podglądem podziału na osoby (`WHO OWES?`).

![Add Expense](./assets/add-modify-and-delete-transactions_01.png)

### Transfery (`TRANSFER`)
Przesuwanie pieniędzy między **Band Bank**, **Cashbox**, **VAT Bank (`VAT RES.`)** lub poszczególnymi członkami zespołu (np. wrzucenie drobnych na wydawanie reszty jako Merch Float albo przekazanie gotówki po koncercie).

![Add Transfer](./assets/add-modify-and-delete-transactions_03.png)

### Edycja i usuwanie (`Modify / Delete`)
Każdy standardowy wpis w księdze posiada pełną kontrolę podglądu i edycji w **`Modify / Delete`** (`SAVE CHANGES` lub `DELETE`), dzięki czemu Wasze księgi zawsze odzwierciedlają rzeczywistość.

![Modify Transaction](./assets/shared-expenses-credits_01.png)

### Transakcje cykliczne i menedżer `RECURRING SCHEDULES`
Koniec z ręcznym wpisywaniem co miesiąc czynszu za salę prób, leasingu busa, magazynu, ubezpieczenia czy stałych subskrypcji zespołu:
* **Włącz `Repeat Transaction`:** Dodając **`EXPENSE`**, **`INCOME`** lub **`TRANSFER`** w **Add Transaction**, przełącz opcję **`Repeat Transaction`** i wybierz częstotliwość: **`Daily`**, **`Weekly`**, **`Every 2 Weeks`**, **`Monthly`**, **`Quarterly`** lub **`Yearly`** (z automatycznym dopasowaniem końców miesiąca — np. 31 sty → 28/29 lut → 31 mar — oraz opcjonalną datą zakończenia **End Date**). BandMath automatycznie zaksięguje każde zaplanowane wystąpienie w Twojej księdze w dniu jego wymagalności.
* **Zarządzaj harmonogramami (`RECURRING SCHEDULES`):** Stuknij **`RECURRING SCHEDULES`** w nagłówku **Transaction Feed**, aby zobaczyć wszystkie aktywne i wstrzymane harmonogramy wraz z datą następnego wykonania. Z poziomu jednego arkusza możesz użyć **`PAUSE`** / **`RESUME`**, **`EDIT`** (zmiana częstotliwości lub daty końcowej) albo **`DELETE`** (zatrzymanie powtarzania, zabezpieczone dedykowanym oknem potwierdzenia).
* **Odznaka cykliczności przy wpisach w księdze:** Automatycznie zaksięgowane transakcje mają w **Transaction Detail** oznaczenie transakcji cyklicznej i można je edytować lub zatrzymać bez usuwania historycznych wpisów z księgi.

![Menedżer harmonogramów cyklicznych](./assets/recurring-schedules-sheet.png)

## Wspólne wydatki i uznania

Trasa to gra zespołowa. Każda osoba w zespole może opłacić wydatek i rozdzielić go między dowolną kombinację aktywnych członków (`Split by`). Podobnie każdy może odebrać gotówkową wypłatę od klubu i uznać udział całego zespołu, podczas gdy BandMath precyzyjnie zapisuje, kto fizycznie trzyma pieniądze w **Transaction Detail**.

![Transaction Detail](./assets/shared-expenses-credits_02.png)

## Automatyczne rozliczanie długów (`Standings` → `Settle Up`)

To właśnie tutaj tkwi magia BandMath. Zamiast tworzyć splątaną sieć „kto komu ile wisi” (np. perkusista wisi wokaliście za paliwo, a wokalista gitarzyście za zaliczki za hotel), BandMath analizuje salda netto każdego użytkownika na wszystkich kontach w zakładce **Standings**.

Stuknij dowolny wiersz członka lub swój baner salda, aby otworzyć **`Settle Up`**:
* **Zoptymalizowana wypłata rozliczeniowa:** Pokazuje dokładnie jeden minimalny przelew potrzebny do wyrównania rachunków (np. `Kika OWES Band Bank €25`) wraz ze wszystkimi **Bezpośrednimi saldami (Direct Balances)** (`Band Bank`, `Cashbox`, `VAT Bank` i poszczególni członkowie zespołu) oraz rozwijanymi saldami grupowymi.

![Settle Up Overview](./assets/automated-debt-settlement_01.png)

* **Zapisz płatność (`Make a payment`):** Stuknij **`RECORD PAYMENT`**, aby jednym kliknięciem zapisać datę, **`Payment From`**, **`Pay to`**, **`Amount`** oraz **`Payment Method`** (**`Cash`**, **`Card`** lub **`Bank Transfer`**).

![Make a Payment](./assets/make-payment.png)

## Zaawansowany podział zysków (Algorytm Penny Catcher)

Gdy wydatek lub przychód dzieli się między kilka osób, wynik rzadko wypada w równych liczbach całkowitych (`€10.00` podzielone na 3 daje `€3.33333...`). Nasz autorski **[Algorytm Penny Catcher](/pl/docs/Ledger_and_Treasury/The_Penny_Catcher)** pilnuje, aby ułamki grosza/centa nigdy nie ginęły przy zaokrągleniach, gwarantując stuprocentową zgodność księgi co do centa.

## Rozliczanie koncertów i integracja z VAT

Potrzebujesz rozliczyć wielozespołowy koncert, policzyć prowizję klubu od merchu albo podzielić wpływy z biletów na bramce i wspólne koszty koncertu? Moduł [Closing Room](/pl/docs/Events_and_Closing_Room/Multi_Band_Closing_Room) obsługuje całe nocne rozliczenie w zakładce **`DEAL SHEET`** i zapisuje dokładną wypłatę lub udział w kosztach Twojego zespołu bezpośrednio w **The Ledger** — pozwalając wskazać **`Cash`**, **`Bank Transfer`** albo rozbicie płatności między **Cashbox**, **Band Bank** lub wybranego członka zespołu.

Gdy sprzedajesz merch lub bilety, skonfigurowana część podatkowa trafia automatycznie na konto **[VAT Bank](/pl/docs/Ledger_and_Treasury/The_VAT_Bank)** (`VAT RES.`), więc nigdy przypadkowo nie wydasz pieniędzy należnych fiskusowi.

![Event Settlement & Ledger Sync](./assets/shared-expenses-credits_03.png)
