# Kasa gotówkowa (The Cash Box)

Gdy zakładasz zespół w BandMath, automatycznie otrzymujesz stałe konto systemowe znane jako **Cash Box (`Cashbox`)**.

Podczas gdy **[Band Bank](/pl/docs/Ledger_and_Treasury/The_Band_Bank)** reprezentuje środki cyfrowe na wspólnym koncie firmowym, **Cash Box** oznacza **prawdziwe, fizyczne banknoty i monety** znajdujące się w Waszej kasetce z merchem lub saszetce koncertowej — wyraźnie widoczne w **`BAND TREASURY` → `CASHBOX`** na ekranie **Standings**.

:::danger Nigdy nie twórz Shadow Profile dla swojej kasy gotówkowej
Wbudowany **`Cashbox`** jest kontem systemowym automatycznie wykluczonym z podziału wydatków i zysków członków zespołu. **Nigdy** nie twórz [Shadow Profile](/pl/docs/Team_Management/Shadow_Profiles) o nazwie *„Merch Cashbox”* — BandMath traktuje Profile cienia jak żywych członków zespołu, co obciążyłoby metalową kasetkę udziałem `1/N` za każdy bak paliwa i przyznało jej udział w zyskach z merchu!
:::

---

## Po co nam Cash Box?

Gdy sprzedajecie merch lub bilety na bramce za gotówkę, pieniądze te leżą fizycznie w saszetce aż do momentu wpłaty lub podziału:
* Przypisanie sprzedaży gotówkowej bezpośrednio do członka zespołu oznacza, że BandMath zakłada, iż ta osoba schowała gotówkę do własnej kieszeni.
* Wybór **`Cashbox`** w polu **`SELECT PAYEE` / `Received by`** utrzymuje stan kasetki oddzielony od prywatnych kieszeni członków zespołu aż do momentu zdeponowania lub przekazania fizycznych banknotów.

---

## Jak korzystać z Cash Box

### 1. Zasilenie drobnych na wydawanie reszty (`The Merch Float`)
Przed otwarciem drzwi, jeśli członek zespołu (**Alice**) wrzuci do saszetki `€100.00` w drobnych na resztę, otwórz **Add Transaction (`+`) → `TRANSFER`** i zapisz **`Alice` → `Cashbox`** na kwotę `€100.00`. Alice od razu dostaje `+€100.00` uznania w **Standings**, a `Cashbox` pokazuje `€100.00`.

### 2. Przyjmowanie sprzedaży gotówkowej i płacenie drobnych wydatków przy stoliku
* **Sprzedaż gotówkowa:** W **Merch Store** lub Door POS wybierz **`Cash`** → **`Cashbox`**.
* **Wydatki gotówkowe:** Gdy wyjmujesz fizyczną gotówkę z kasetki na opłacenie technicznych, realizatora czy bramek autostradowych, otwórz **Add Transaction (`+`) → `EXPENSE`** i wybierz **`Paid by: Cashbox`**.

:::note Prawo fizyki: Cash Box nie może zejść poniżej zera (`>= 0`)
Ponieważ fizyczna kasetka nie może pomieścić ujemnej liczby banknotów, BandMath blokuje każdy **Expense** lub **Transfer** (`Paid by: Cashbox`) przekraczający aktualne saldo `Cashbox`. Zawsze najpierw zasil swój **Merch Float** (`Transfer → Cashbox`) lub zapisz sprzedaż gotówkową — albo wskaż członka zespołu, który założył pieniądze z własnej kieszeni!
:::

### 3. Przeliczenie kasy i wpłata jednym stuknięciem (`Standings` → `RECONCILE`)
Na koniec nocy (albo po wymianie obcej waluty na trasie zagranicznej) stuknij **`RECONCILE`** bezpośrednio na karcie **Cashbox** w **Standings**, aby otworzyć **`COUNT & RECONCILE PHYSICAL TILL`**:

![Count & Reconcile Physical Till Sheet](./assets/reconcile-cashbox.png)

1. **Wpisz `COUNTED CASH VALUE`:** Podaj dokładną kwotę fizycznej gotówki policzonej w kasetce (lub przeliczonego utargu w walucie domowej). BandMath na żywo wyliczy **Variance** (`Balanced`, nadwyżkę lub manko).
2. **Wpłać / przekaż z kasy (`DEPOSIT ALL`):** Stuknij **`DEPOSIT ALL`** (lub wpisz częściową wpłatę, pozostawiając początkową rezerwę na resztę w **`Ending Cashbox Balance (Retained Float)`**) i wybierz, kto przejął gotówkę (`Band Bank` lub konkretny członek zespołu).
3. **Dodaj opcjonalną notatkę i zapisz:** BandMath atomowo zapisuje transfer wyjściowy ORAZ ewentualną korektę różnicy kasowej `"FX & Till Reconciliation"` pomiędzy członków z udziałem w merchu jednym stuknięciem!

:::tip Trasa za granicą z obcą gotówką?
Wbudowany **`Cashbox`** działa również jako koperta na obcą walutę — pozwalając nabijać produkty z katalogu w walucie domowej przy jednoczesnym zbieraniu banknotów `£ GBP`, `CHF` lub `PLN` przy stoisku. Przeczytaj **[Trasy wielowalutowe](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**, aby poznać wszystkie 3 ścieżki zamknięcia kasy po trasie!
:::
