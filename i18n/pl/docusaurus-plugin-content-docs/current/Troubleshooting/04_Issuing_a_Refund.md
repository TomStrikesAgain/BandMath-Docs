# Wystawianie zwrotu (zwroty merchu i paragony)

**Scenariusz:**
Fan kupuje koszulkę po koncercie, orientuje się, że wziął zły rozmiar, i prosi o zwrot — albo musisz cofnąć błędnie nabite zamówienie merchu i przywrócić sztuki na stan magazynu.

## Pełne zwroty merchu (`PROCESS REFUND`)

BandMath automatycznie obsługuje zarówno zwrot środków na kartę klienta (jeśli zapłacono przez Stripe), jak i porządkowanie księgowości oraz magazynu zespołu bezpośrednio z ekranu **Modify Merch Transaction**:

1. Otwórz zakładkę **Transaction Feed** i stuknij oryginalny wpis **Merch Sale**, aby otworzyć **Transaction Detail**.
2. Przewiń w dół i stuknij **`Modify / Delete`**, aby otworzyć **Modify Merch Transaction** *(gdzie można także bezpośrednio edytować opiekuna `Received by` oraz członków podziału `Split by` przyciskiem `SAVE CHANGES`)*.

![Modify Merch Transaction Screen](./assets/modify-merch-transaction.png)

3. Stuknij **`PROCESS REFUND`** na dole ekranu i potwierdź przyciskiem **`Confirm Refund`** w oknie dialogowym **Process Refund**.

![Process Refund Confirmation Sheet](./assets/process-refund-sheet.png)

### Co `PROCESS REFUND` robi automatycznie
* **Zwroty na kartę przez Stripe:** Jeśli zamówienie zostało opłacone przez **Tap to Pay** lub **Pay by QR Code**, BandMath zleca automatyczny zwrot na kartę klienta za pośrednictwem Stripe (pokrywany bezpośrednio z **`Band Bank`**). Przy zamówieniach gotówkowych po prostu oddaj fanowi gotówkę do ręki.
* **Wyrównanie księgi:** Cofa transakcję merchową oraz wszystkie udziały członków w zyskach w **The Ledger**, dzięki czemu salda wracają czysto do stanu wyjściowego.
* **Automatyczny powrót na magazyn i czyste statystyki:** Zwraca każdy oddany rozmiar z powrotem na stan **Merch Warehouse** i usuwa anulowane zamówienie ze statystyk ROI oraz tempa sprzedaży.

## Ponowne wysłanie paragonu fanowi (`Resend Customer Receipt`)

Zapomniałeś zebrać adres e-mail fana przy stoisku albo fan popełnił literówkę? Otwórz zamówienie merchowe w **Transaction Feed** i stuknij **`Resend Customer Receipt`** na samym dole ekranu **Transaction Detail**!

## Wystawianie zwrotu częściowego

Jeśli musisz zwrócić tylko część kwoty zamówienia (np. policzyłeś fanowi o `€3` za dużo z powodu nieaktualnego cennika), użyj połączonego **Panelu Stripe (Stripe Dashboard)**:
1. Zaloguj się na połączone konto Stripe → **Payments**.
2. Otwórz płatność, kliknij **Refund** i wpisz dokładną kwotę częściowego zwrotu (`€3.00`).

Aby włączyć automatyczne e-maile Stripe z potwierdzeniem płatności/zwrotu, zaznacz **Customer emails → Successful refunds** w **Stripe Dashboard → Settings → Business settings**. Zobacz [Przewodnik po zwrotach Stripe](https://support.stripe.com/questions/how-to-issue-a-refund).
