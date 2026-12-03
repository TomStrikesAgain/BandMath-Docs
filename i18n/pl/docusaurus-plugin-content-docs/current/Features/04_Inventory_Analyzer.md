# Merch Warehouse i Analizator Magazynu

Dostępna bezpośrednio z **Menu Drawer (`≡`) → `Merch Warehouse`** w prawym górnym rogu, zakładka **STOCK** pełni rolę Twojego **Analizatora Magazynu (Inventory Analyzer)** w czasie rzeczywistym — wyliczając wagę finansową, potencjał zysku i pilność uzupełnienia towaru w kartonach z merchem.

![Merch Warehouse Stock View](./assets/merch-warehouse-stock.png)

## Najważniejsze wskaźniki (`INVENTORY SUMMARY`)

Na górze zakładki **Merch Warehouse → `STOCK`** BandMath wylicza bieżące globalne podsumowanie Waszych zapasów koncertowych:

* **Wartość magazynu (`STOCK VALUE`):** Łączny koszt hurtowy zapłacony za produkcję lub druk sztuk znajdujących się obecnie na stanie.
* **Potencjalny zysk (`POT. PROFIT`):** Łączny czysty zysk, jaki zarobicie po sprzedaniu każdej sztuki z obecnego magazynu w ustalonej cenie detalicznej.
* **Łączna liczba sztuk (`TOTAL UNITS`):** Suma wszystkich fizycznych sztuk na stanie we wszystkich kategoriach i rozmiarach.
* **Zwrot z inwestycji (`ROI`):** Spodziewany zwrot z kapitału na podstawie bieżącego kosztu i ceny detalicznej (np. `112.6%` oznacza, że każde `€100` zamrożone w towarze przynosi `€112.60` zysku ponad koszt produkcji).

## Rozkład typów merchu i rozmiarów

Bezpośrednio pod podsumowaniem finansowym BandMath rozbija stany ilościowe na:
* **Merch Type Distribution:** Łączna liczba sztuk dla każdego typu produktu (np. `T-shirt: 173 · Lighter: 19 · Hat: 4`).
* **Size Distribution (Units):** Zsumowane ilości odzieży w poszczególnych rozmiarach (`XS`, `S`, `M`, `L`, `XL`, `XXL`), abyście przed zapakowaniem busa od razu zauważyli braki w M-kach lub L-kach.

## Rekomendacje uzupełniania stanów (`Recommendations`)

Panel **`Recommendations`** monitoruje tempo sprzedaży z ostatnich koncertów i ostrzega przed pozycjami zagrożonymi wyprzedaniem (np. *„Zostały tylko 4 sztuki. Towar skończy się za 1 koncert!”*). Dostosuj próg **`Shows until stock alert`** bezpośrednio w karcie do czasu realizacji w Waszej drukarni.

## Rozbicie na wzory i szybka edycja (`UPDATE INVENTORY DETAILS`)

Dolna sekcja **`STOCK`** prezentuje każdy aktywny wzór i wariant rozmiarowy z dokładną liczbą sztuk, ceną detaliczną i łączną wartością sprzedaży dla danego rozmiaru.

Jeśli doliczycie dodatkową koszulkę w pudle albo potrzebujecie skorygować ceny w połowie trasy, **stuknij dowolny wiersz produktu**, aby wysunąć panel **`UPDATE INVENTORY DETAILS`** — natychmiast aktualizując ilość (**Quantity**), cenę detaliczną (**Retail Price**) lub koszt jednostkowy (**Unit Cost**) przyciskiem **`SAVE UPDATES`**.

![Update Inventory Details Sheet](./assets/merch-update-qty.png)
