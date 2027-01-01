# Bank VAT (The VAT Bank)

Jeśli [Band Bank](/pl/docs/Ledger_and_Treasury/The_Band_Bank) jest odpowiednikiem Waszego wspólnego konta bankowego, **VAT Bank** jest odpowiednikiem urzędu skarbowego.

To niewidoczny, wbudowany profil cienia stworzony do przechowywania zobowiązań podatkowych. Nie reprezentuje fizycznego konta bankowego ani metalowej kasetki z gotówką — reprezentuje fakt, że na koniec sezonu koncertowego ktoś będzie musiał zapłacić podatek do urzędu skarbowego.

## Odwrotność Band Banku

VAT Bank działa jak dokładne przeciwieństwo Band Banku w naszym systemie księgowości opartej na podmiotach (Entity-Based Accounting):

* **Band Bank:** *Bank* trzyma fizyczną gotówkę, co oznacza, że Bank **jest winien** pieniądze poszczególnym członkom zespołu za ich odpowiednie udziały.
* **VAT Bank:** *Członkowie* trzymają fizyczną gotówkę (zebraną przy stoliku z merchem), ale określony procent tej gotówki w rzeczywistości do nich nie należy. Dlatego Członkowie **są winni** pieniądze z powrotem do VAT Banku.

## Jak to działa w praktyce

Gdy gracie koncerty w regionach wymagających odprowadzania podatku VAT lub podatku od sprzedaży (Sales Tax), pobieracie ten podatek od fanów w imieniu państwa.

1. **Pobieranie podatku:** Gdy zapisujecie transakcje lub rozliczacie wieczorną sprzedaż merchu, wszelki pobrany podatek jest przypisywany do profilu VAT Bank.
2. **Narastanie zobowiązania:** Ponieważ fizyczna gotówka z koncertu trafiła do członków zespołu (lub została wpłacona na konto bankowe), księga rejestruje, że członkowie są teraz *winni* VAT Bankowi równowartość tego pobranego podatku.
3. **Opłacenie podatku:** W trakcie trasy VAT Bank będzie gromadził dodatnie saldo w **Standings** (ponieważ wszyscy są mu winni pieniądze). Na koniec kwartału lub trasy, gdy składacie deklarację podatkową, osoba opłacająca podatek do urzędu po prostu zapisuje **Transfer** na kwotę podatku i wskazuje **VAT Bank** jako **odbiorcę (`payee`)**.

Jeśli pieniądze na zapłatę podatku pochodzą ze wspólnego konta firmowego, jako **płatnika (`payer`)** należy wskazać **Band Bank**. Jeśli któryś z członków zespołu (np. Charlie) zapłaci podatek z własnej kieszeni, jako **płatnika** należy wskazać Charliego. To natychmiast zeruje saldo VAT Banku, a osoba (lub konto), która opłaciła podatek, otrzymuje odpowiednie uznanie w standardowym, automatycznym systemie rozliczania długów.

## Konfiguracja stawki podatku

Aktywną stawkę podatku zespołu możesz zaktualizować w dowolnym momencie, przechodząc do strony **Band Settings** i otwierając sekcję **Financial Settings**.

* Jeśli zostawisz stawkę podatku ustawioną na **0%**, nie będziesz musiał zajmować się VAT Bankiem — pozostanie on uśpiony.
* Jeśli chcesz używać VAT Banku do śledzenia zobowiązań podatkowych, po prostu wpisz tam swoją lokalną stawkę podatku, a BandMath automatycznie obliczy i przekieruje odpowiednie środki.

## Alternatywa w postaci Stripe Tax

Jeśli opierasz się głównie na transakcjach bezgotówkowych, możesz skorzystać z wbudowanych usług podatkowych Stripe. [Stripe Tax](https://stripe.com/docs/tax) automatycznie oblicza, pobiera i raportuje podatek od sprzedaży oraz VAT na podstawie lokalizacji klienta.

Przed włączeniem Stripe Tax musisz jednak wziąć pod uwagę następujące kwestie:

* **Transakcje gotówkowe:** Stripe Tax monitoruje wyłącznie transakcje cyfrowe przetwarzane przez terminal Stripe. Nie potrafi obliczać ani śledzić zobowiązań podatkowych dla sprzedaży gotówkowej zapisywanej przy stoliku z merchem.
* **Podwójne opodatkowanie w księdze:** Jeśli włączysz Stripe Tax na swoim koncie sprzedawcy *i* wpiszesz stawkę podatku w BandMath, Twoje księgi zostaną w praktyce „podwójnie opodatkowane”. BandMath odliczy podatek do VAT Banku, podczas gdy Stripe osobno odliczy podatek dla własnego systemu rozliczeń.
* **Brak powiązania z rozliczeniem długów:** Zobowiązania podatkowe obliczane wyłącznie po stronie Stripe nie trafią natywnie do wewnętrznego algorytmu rozliczania długów w BandMath.

**Nasza rada:** Wybierz jeden system. Jeśli musisz śledzić zobowiązania podatkowe dla sprzedaży gotówkowej lub chcesz mieć wszystko spójnie powiązane z wewnętrznym rozliczeniem długów zespołu, używaj **VAT Banku** (ustawiając stawkę w Band Settings). Jeśli chcesz, aby Stripe obsługiwał złożone rozliczenia w wielu regionach i nie zależy Ci na podatkach od gotówki, możesz użyć **Stripe Tax** — ale musisz wtedy ustawić stawkę podatku w BandMath na **0%**, aby uniknąć podwójnego naliczania.

:::tip Trasy transgraniczne i rozliczenia z klubami
Zastanawiasz się, jak w UE działa VAT na bilety w porównaniu z VAT-em na merch, jak stanowy podatek od sprzedaży w USA wpływa na równe ceny merchu albo jak BandMath odlicza podatek przed obliczeniem prowizji klubu od merchu? Przeczytaj nasz szczegółowy poradnik: [Podatki na trasach koncertowych, VAT na bilety i rozliczenia nocne](/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe).
:::
