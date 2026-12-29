---
sidebar_position: 4
sidebar_label: Podatki na trasie i rozliczenia nocne
---

# Podatki na trasach koncertowych, VAT na bilety i rozliczenia nocne (UE i USA)

Gdy po bisach zapalają się światła i wszyscy zbierają się na zapleczu, aby rozliczyć koncert, najszybszym sposobem, w jaki zespół, promotor lub klub może przypadkowo stracić pieniądze, jest podział wpływów **Brutto** bez wcześniejszego odliczenia podatku konsumenckiego.

Niezależnie od tego, czy masz do czynienia z **podatkiem od wartości dodanej (VAT)** w Unii Europejskiej i Wielkiej Brytanii, czy z **podatkiem od sprzedaży (Sales Tax)** między stanami w USA, podatek pobrany od fanów na bramce lub przy stoliku z merchem **nie jest** przychodem z koncertu — to pieniądze przetrzymywane w zaufaniu dla państwa.

Ten poradnik wyjaśnia, jak podatki w muzyce na żywo działają w praktyce w Europie i Ameryce Północnej, dlaczego podatek od biletów i podatek od merchu niemal nigdy nie mają tej samej stawki oraz jak **Dwupoziomowy Model Podatkowy (Two-Tier Tax Model)** BandMath chroni każdy zespół, tour managera i klub przy stole rozliczeniowym.

---

## 1. Dlaczego podatek ma znaczenie przy nocnym rozliczeniu koncertu

Każdy bilet lub koszulka sprzedana fanowi w jurysdykcji objętej podatkiem zawiera część należną urzędowi skarbowemu. Aby wyznaczyć prawdziwy **Przychód Netto (Net Revenue)** ze sprzedaży zawierającej podatek, dzielisz cenę brutto przez `1 + Stawka Podatku`:

```text
Net Revenue = Gross Receipts / (1 + Tax Rate)
Tax Set-Aside = Gross Receipts - Net Revenue
```

### Pułapka „podziału od brutto”

Wyobraź sobie, że klub przetwarza **€5,350** ze sprzedaży biletów w kraju z **7% stawką VAT na bilety** (`€5,000` przychodu netto + `€350` VAT):
* **Jeśli podzielicie brutto (`80% / 20%` z €5,350):** Zespół wychodzi z €4,280, a klub zatrzymuje €1,070. Na koniec kwartału klub (jako sprzedawca rejestrowy, który przetworzył te płatności) nadal jest winien urzędowi pełne **€350** podatku VAT — co zostawia klubowi zaledwie €720 (`14.4%` zamiast `20%`).
* **Jeśli podzielicie netto (`80% / 20%` po odliczeniu 7% VAT):** Rezerwa podatkowa **€350** zostaje u sprzedawcy, który przetworzył bilety, aby mógł zapłacić podatek państwu. Pozostała **pula netto z biletów €5,000** dzieli się czysto: **€4,000** dla zespołu i **€1,000** dla klubu.

### Prowizje klubu od merchu (`15%–25%`)

Dokładnie ta sama zasada obowiązuje, gdy klub pobiera procent od sprzedaży merchu zespołu (tzw. „venue merch cut” lub „hall fee”):
* Ponieważ zespół jest prawnym sprzedawcą na własnym **Merch Standzie**, to zespół odpowiada prawnie za odprowadzenie VAT-u lub Sales Tax od każdej sprzedanej koszulki oraz za pokrycie opłat transakcyjnych Stripe za płatności kartą.
* Standardem branżowym jest wyliczanie prowizji klubu od merchu **po odliczeniu podatku i opłat za przetwarzanie kart (Net of Tax and Card Processing Fees)**. W przeciwnym razie zespół płaciłby klubowi 20% prowizji od podatku należnego państwu oraz od prowizji już zatrzymanych przez Stripe!

:::tip
W BandMath każde wyliczenie rozliczenia — zarówno dla **Pul Biletowych (Ticket Pools)**, jak i **Prowizji Klubu od Merchu (Venue Merch Cuts)** — automatycznie najpierw odlicza należną rezerwę podatkową i opłaty za płatności kartą, dając pewność, że ani zespół, ani klub nigdy nie zapłaci prowizji od pieniędzy podatkowych.
:::

---

## 2. Jak działają podatki na trasach w Unii Europejskiej (UE i UK)

Zgodnie z prawem VAT w UE, koncerty na żywo i sprzedaż merchu na miejscu podlegają **zasadzie miejsca świadczenia / dostawy (Place of Supply Rule)**: zarówno wstęp na wydarzenie (bilety), jak i towary fizyczne sprzedawane fanom na miejscu (merch) są opodatkowane według stawek kraju, w którym fizycznie znajduje się klub.

Podczas trasy po Europie na niemal każde rozliczenie koncertu wpływają dwie kluczowe realia podatkowe:

### Kluczowy niuans UE #1: VAT na bilety ≠ VAT na merch

Niemal każde państwo członkowskie UE traktuje wstęp na koncert na żywo jako chronioną działalność kulturalną z **obniżoną stawką VAT**, jednocześnie opodatkowując fizyczny merch (koszulki, bluzy, winyle, czapki) **standardową stawką na towary**:

| Kraj | VAT na bilety koncertowe (obniżona stawka kulturalna) | VAT na fizyczny merch (standardowa stawka towarowa) |
| :--- | :--- | :--- |
| **Niemcy** | `7%` | `19%` |
| **Francja** | `5.5%` *(lub `2.1%` dla kwalifikujących się pierwszych występów)* | `20%` |
| **Holandia** | `9%` | `21%` |
| **Belgia** | `6%` | `21%` |
| **Hiszpania** | `10%` | `21%` |
| **Austria** | `13%` | `20%` |
| **Polska** | `8%` | `23%` |

Z powodu tej różnicy jedna wspólna „stawka podatku koncertowego” nigdy nie rozliczy poprawnie zarówno kasy biletowej, jak i stolika z merchem w Europie.

### Kluczowy niuans UE #2: Headlinerzy będący podatnikami VAT vs. supporty zwolnione z VAT (`0%` MŚP)

Na koncercie z kilkoma zespołami na tej samej scenie różne kapele mają często zupełnie inny status podatkowy:
* **Zespoły i kluby zarejestrowane jako podatnicy VAT:** Ugruntowane zespoły koncertujące i kluby będące płatnikami VAT muszą odliczać `19%–21%` VAT od sprzedaży swojego merchu.
* **Zespoły indie i supporty zwolnione z VAT (`0%`):** Młode zespoły działające w ramach krajowego zwolnienia dla małych firm (jak niemieckie *Kleinunternehmerregelung*, francuskie *Franchise en base de TVA* czy **unijna procedura SME dla małych przedsiębiorstw**) są prawnie **zwolnione z VAT (`0%`)**. Nie naliczają VAT-u od swojego merchu i nie mogą odliczać VAT-u naliczonego.

Gdyby rozliczenie narzucało płaską stawkę `20%` VAT od merchu supportowi zwolnionemu z VAT, sztucznie zaniżyłoby jego wynik netto przed wyliczeniem prowizji klubu. Z kolei narzucenie `0%` headlinerowi będącemu płatnikiem VAT sprawiłoby, że headliner przepłaciłby prowizję klubu kosztem własnego zobowiązania VAT.

---

## 3. Jak działa podatek od sprzedaży (Sales Tax) na trasach w USA

W Stanach Zjednoczonych nie ma federalnego podatku VAT. Zamiast niego sprzedaż detaliczna podlega stanowym, hrabskim i miejskim podatkom **Sales Tax** (oraz lokalnym podatkom od wstępu / rozrywki — **Admissions / Amusement Taxes** — na bilety w wybranych miastach i stanach).

### Fizyczna obecność podatkowa (Physical Presence Nexus) w trasie

Gdy zespół rozkłada stolik z merchem w klubie w innym stanie, sprzedaż fizycznych towarów na miejscu zazwyczaj tworzy tymczasowy **physical presence nexus** w tej jurysdykcji na noc koncertu:
* **Lokalne różnice stawek:** Wtorkowy koncert w Austin w Teksasie (`8.25%` łącznego podatku stanowego i miejskiego) ma zupełnie inną stawkę niż czwartkowy koncert w Portland w Oregonie (`0%` stanowego podatku od sprzedaży).
* **Zwolnienia produktowe:** Kilka stanów USA zwalnia z podatku codzienną odzież (np. koszulki i bluzy) poniżej określonego progu kwotowego, nadal opodatkowując winyle, plakaty i akcesoria (przykładowo Pensylwania, New Jersey, Massachusetts oraz Nowy Jork poniżej `$110`).

### Równe ceny zawierające podatek przy stoliku z merchem

Żaden zespół nie chce wydawać reszty w drobniakach w ciemnym klubie tylko dlatego, że koszulka za `$30` nabiła się z podatkiem na `$32.48`. Zespoły w całych USA wyceniają merch w czystych, okrągłych kwotach **zawierających podatek** (`$30 T-Shirt`, `$40 Vinyl`).

Podczas koncertu fani płacą równe, okrągłe ceny. Na koniec nocy BandMath stosuje matematykę „w stu” (`$30 / 1.0825 = $27.71 Net`, `$2.29 Tax Set-Aside`), aby przekierować dokładną część podatkową do Twojego [VAT Banku](../Team_Management/06_The_VAT_Bank.md) i wyliczyć prowizję klubu wyłącznie od Twojego przychodu netto `$27.71`.

---

## 4. Jak BandMath modeluje to czysto: przejrzystość dwupoziomowa

Aby obsłużyć zarówno unijne zasady obniżonego VAT-u na bilety i standardowego na merch, jak i koncerty wielozespołowe o mieszanym statusie podatkowym, BandMath rozdziela opodatkowanie koncertu na dwa przejrzyste, niezależne poziomy:

### Poziom 1: Ujednolicona stawka podatku od biletów wydarzenia

Podatek od biletów dotyczy wstępu na konkretne wydarzenie w konkretnym klubie, więc jest ujednolicony dla całego koncertu:
1. **Ustawiany z góry na wydarzeniu:** Organizator wydarzenia (klub, tour manager lub zespół zakładający wydarzenie) ustawia **Event Ticket Tax Rate** podczas tworzenia lub edycji koncertu.
2. **Widoczny w nagłówku wydarzenia:** Każdy uczestnik wydarzenia widzi aktywną plakietkę podatku od biletów (np. **`[ TICKET TAX 7% ]`**) bezpośrednio w nagłówku wydarzenia, a organizator może ją skorygować przed zablokowaniem końcowego rozliczenia.
3. **Chroni każdego sprzedawcę biletów:** Każdy bilet sprzedany na to wydarzenie — czy to w przedsprzedaży online, czy jako Door Ticket nabity gotówką lub przez Tap to Pay przez klub, tour managera albo dowolny zespół — używa tej jednej uzgodnionej stawki **Event Ticket Tax Rate**. Ktokolwiek przetworzył sprzedaż biletu, zatrzymuje dokładną rezerwę podatkową na własnym koncie, dzięki czemu nigdy nie zabraknie mu środków przy rozliczeniu z urzędem, a **Pula Netto z Biletów (Net Ticket Pool)** trafia do pokoju rozliczeniowego (Closing Room) do podziału.

### Poziom 2: Stawka podatku od merchu dla każdego zespołu i przejrzystość na Deal Sheet

Ponieważ każdy zespół jest prawnym sprzedawcą własnego merchu, każdy zespół sam kontroluje swoją stawkę **Merch Tax Rate** w **Band Settings** (lub bezpośrednio z karty **Show Call Sheet**):
1. **Automatyczne kierowanie do VAT Banku:** Za każdym razem, gdy zespół sprzedaje merch w **Merch Standzie** na koncercie, skonfigurowana stawka Merch Tax Rate automatycznie odkłada zobowiązanie podatkowe do [VAT Banku](../Team_Management/06_The_VAT_Bank.md) zespołu w **Standings**.
2. **Przejrzystość na Call Sheet i Deal Sheet:** W pokoju rozliczeniowym z wieloma zespołami klub lub promotor nigdy nie powinien zgadywać, dlaczego dwa zespoły o podobnym utargu brutto z merchu mają różne kwoty netto. BandMath drukuje zadeklarowaną stawkę Merch Tax Rate każdego zespołu bezpośrednio na:
   * Ich karcie **Show Call Sheet Info Card** (widocznej dla osoby rozliczającej oraz zespołu).
   * Każdej pozycji prowizji od merchu na **Deal Sheet** — pokazując dokładne wyliczenie czarno na białym (np. `15% of €228.77 (Net of 19% VAT & Stripe)` dla headlinera będącego podatnikiem VAT albo `15% of €142.50 (0% VAT · Net of Stripe)` dla supportu zwolnionego z VAT).

:::note
Musisz zmienić stawkę Merch Tax Rate zespołu po przekroczeniu granicy w trasie? Zaktualizuj stawkę w **Band Settings** przed otwarciem Merch Standu na dany wieczór, a BandMath zastosuje nową stawkę do sprzedaży i arkusza Deal Sheet z tego wieczoru, nie zmieniając żadnych wcześniejszych koncertów!
:::
