# Merch Warehouse i Stoisko z merchem (`Merch Stand`)

BandMath dostarcza kompletny, gotowy do pracy w trasie ekosystem zarządzania merchem i sprzedaży POS, zbudowany wokół dwóch połączonych przestrzeni: **Merch Warehouse** (wewnątrz menu hamburgerowego **`≡`** w prawym górnym rogu, gdzie budujesz katalog, dodajesz dostawy i śledzisz wycenę magazynu na żywo) oraz **Merch Store / Merch Stand** (czwarta zakładka na dolnym pasku nawigacji, w której obsługujesz fanów na koncercie).

## 1. `CATALOG` (Tworzenie typów merchu i produktów)

Otwórz **`Menu (≡)` → `Merch Warehouse` → `CATALOG`**, aby skonfigurować swoją ofertę trasową:

* **Nielimitowane własne kategorie:** Twórz dowolną liczbę typów merchu (**`+ Create Your First Merch Type`**, gdy katalog jest pusty, lub **`+ Edit Types`** → **Merch Types** / **Modify Merch Types**) dla koszulek, winyli, plakatów, czapek, wlepek i nie tylko.
* **Najpierw szczegóły produktu, cena przy dostawie:** Użyj **`Create Item`**, aby zdefiniować szczegóły produktu (nazwę, kategorię, rozmiary i opcjonalną kwadratową grafikę). Ceny nie są tu podawane celowo, ponieważ **cena detaliczna i średnioważony koszt jednostkowy wprowadza się podczas `+ STOCK`**.
* **Szybki skok do dostawy:** Przejdź od razu do **`+ STOCK`** z poziomu dowolnego produktu w katalogu, gdy dotrze nowy nakład.

![Katalog Merch Warehouse](./assets/merch-warehouse-catalog.png)

## 2. `ADD STOCK` (Ilości w partii, cena detaliczna i średnioważony koszt jednostkowy)

Ponieważ dotłoczenie winyli lub sitodruk koszulek zmienia cenę między partiami, BandMath rejestruje historyczny koszt partii w zakładce **`ADD STOCK`**:

* **Dokładny koszt partii:** Wpisz ilości dla rozmiarów **`XS`, `S`, `M`, `L`, `XL`, `XXL`** oraz **`N/A`** (dla czapek, plakatów, wlepek czy winyli), wraz z ceną detaliczną (**Retail price**) i średnioważonym kosztem jednostkowym (**`Unit price`**).
* **Historycznie precyzyjny ROI:** Każda dostawa czysto aktualizuje podstawę kosztową, dzięki czemu wskaźniki **Stock Value**, **Potential Profit** i **ROI** pozostają w 100% dokładne przy kolejnych dodrukach.

![Dodawanie zapasów Merch Warehouse](./assets/merch-warehouse-add-stock.png)

## 3. `Merch Stand` (`Merch Store` — Obsługa fanów na koncercie)

Gdy gasną światła na sali i pod stoisko z merchem podchodzi pięćdziesięciu fanów naraz, przełącz się na czwartą zakładkę (**`Merch Store`**) na dolnym pasku nawigacji:

* **Dynamiczny koszyk jednym stuknięciem:** Filtruj po kategorii (`T-SHIRT`, `HAT`, `LIGHTER` itd.) lub wyszukuj po nazwie wzoru. **Stuknij dowolny przycisk ceny**, aby dodać wybrany rozmiar do aktywnego koszyka — albo **przytrzymaj dowolny wiersz**, aby błyskawicznie skorygować stan magazynowy prosto ze stoiska.
* **Pływający przycisk koszyka (Floating Cart Badge):** Stuknij niebieski pływający przycisk **Cart** w prawym dolnym rogu, gdy wszystko jest gotowe do rozliczenia fana.
* **Atomowa rezerwacja stanów magazynowych:** W chwili wrzucenia produktu do aktywnego koszyka BandMath rezerwuje tę sztukę, dzięki czemu dwóch członków zespołu obsługujących fanów na dwóch telefonach jednocześnie nigdy nie sprzeda podwójnie ostatniej koszulki M.

![Panel Merch Stand](./assets/merch-stand-dashboard.png)

## 4. `POS Checkout Cart` (Tap to Pay, gotówka, kod QR, po kosztach, napiwki i paragony)

W koszyku kasowym rozliczysz każdą sprzedaż bez arkuszy kalkulacyjnych:

* **Płatność kartą (`Tap to Pay`), gotówką (`Cash`) i `Pay by QR Code`:** Przyjmuj płatności przez [Tap to Pay na iPhone i Androida](/pl/docs/Merch_and_Payments/Tap_to_Pay), [Kody QR Stripe](/pl/docs/Merch_and_Payments/Stripe_QR_Codes) (idealne na trasy zagraniczne—z opcją **`Copy Payment Link`** do bezpośredniego udostępnienia linku Stripe Checkout oraz **`Check Payment Status`** do potwierdzenia płatności i otwarcia **automatycznego okna wysyłki paragonu e-mail**) lub [Fizyczną gotówkę](/pl/docs/Merch_and_Payments/Accepting_Cash) z jawnym wskazaniem opiekuna gotówki (`Cashbox` lub konkretny członek zespołu).
* **Zakupy członków po kosztach, napiwki i rabaty:** Przełączaj między ceną detaliczną (**Retail**) a kosztem zakupu (**At Cost**) przy zakupach członków zespołu, wpisuj własne rabaty (**Discount**) lub dopisuj napiwki od fanów (**Tips**) przy kasie.
* **Paragony e-mail dla klientów (`Resend Customer Receipt`):** Zbieraj adresy e-mail klientów przy kasie (wraz z opcjonalną zgodą **Join Mailing List**) albo wyślij paragon ponownie później bezpośrednio ze strony **Transaction Detail** danego zamówienia merchowego.

![Koszyk POS Checkout](./assets/pos-checkout-cart.png)

## 5. `STOCK` (Wartość magazynu na żywo, potencjalny zysk, ROI i rekomendacje)

W **`Menu (≡)` → `Merch Warehouse` → `STOCK`** BandMath pełni rolę analizatora magazynu w czasie rzeczywistym — wyliczając wagę finansową, potencjał zysku i pilność uzupełnienia towaru w kartonach z merchem:

* **Najważniejsze wskaźniki (`INVENTORY SUMMARY`):**
  * **Wartość magazynu (`STOCK VALUE`):** Łączny koszt hurtowy zapłacony za produkcję lub druk sztuk znajdujących się obecnie na stanie.
  * **Potencjalny zysk (`POT. PROFIT`):** Łączny czysty zysk, jaki zarobicie po sprzedaniu każdej sztuki z obecnego magazynu w ustalonej cenie detalicznej.
  * **Łączna liczba sztuk (`TOTAL UNITS`):** Suma wszystkich fizycznych sztuk na stanie we wszystkich kategoriach i rozmiarach.
  * **Zwrot z inwestycji (`ROI`):** Spodziewany zwrot z kapitału na podstawie bieżącego kosztu i ceny detalicznej (np. `112.6%` oznacza, że każde `€100` zamrożone w towarze przynosi `€112.60` zysku ponad koszt produkcji).
* **Rozkład typów merchu i rozmiarów:** Przeglądaj łączną liczbę sztuk dla każdego typu produktu (**Merch Type Distribution**, np. `T-shirt: 173 · Lighter: 19 · Hat: 4`) oraz zsumowane ilości odzieży w poszczególnych rozmiarach (**Size Distribution (Units)**: `XS`, `S`, `M`, `L`, `XL`, `XXL`), abyście przed zapakowaniem busa od razu zauważyli braki w M-kach lub L-kach.
* **Rekomendacje uzupełniania stanów (`Recommendations`):** Panel **`Recommendations`** monitoruje tempo sprzedaży z ostatnich koncertów i ostrzega przed szybko schodzącymi pozycjami zagrożonymi wyprzedaniem (np. *„Zostały tylko 4 sztuki. Towar skończy się za 1 koncert!”*). Dostosuj próg **`Shows until stock alert`** bezpośrednio w karcie do czasu realizacji w Waszej drukarni.

![Widok Stock Merch Warehouse](./assets/merch-warehouse-stock.png)

## 6. `UPDATE INVENTORY DETAILS` (Edycje w trasie) i Okna Merchowe Koncertu

* **Rozbicie na wzory i szybka edycja:** Dolna sekcja **`STOCK`** prezentuje każdy aktywny wzór i wariant rozmiarowy z dokładną liczbą sztuk, ceną detaliczną i łączną wartością sprzedaży dla danego rozmiaru. Jeśli doliczycie dodatkową koszulkę w pudle albo potrzebujecie skorygować ceny w połowie trasy, **stuknij dowolny wiersz produktu**, aby wysunąć panel **`UPDATE INVENTORY DETAILS`** — natychmiast aktualizując ilość (**Quantity**), cenę detaliczną (**Retail Price**) lub koszt jednostkowy (**Unit Cost**) przyciskiem **`SAVE UPDATES`**.
* **Automatyczne okna merchowe koncertu (`Event Merch Windows`):** **Nie** musisz ręcznie przypinać każdej sprzedaży merchu do wydarzenia: każda sprzedaż gotówkowa (**Cash**) lub kartowa (**Card**) nabita w **Merch Store** (z opieką nad gotówką przypisaną do **`Cashbox`** lub członka zespołu) w trakcie koncertowego **Merch Sales Time Window** (domyślnie `Evening (3 PM – 4 AM)`, z możliwością wyboru gotowych presetów takich jak `Show Day (12 AM – 4 AM)`, `Full Day (24h)` i `Weekend Festival (48h)`) jest automatycznie łączona i przypisywana do tego koncertu w [Multi-Band Closing Room](/pl/docs/Events_and_Closing_Room/Multi_Band_Closing_Room) — gotowa do wyliczenia prowizji klubu netto (po podatku i prowizji Stripe) bez ręcznego zliczania w arkuszach.

![Panel Update Inventory Details](./assets/merch-update-qty.png)
