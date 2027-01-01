---
sidebar_label: Analityka Sprzedaży i Alerty Stanu
sidebar_position: 5
---

# Analityka Sprzedaży i Rekomendacje Uzupełniania Stanów

Dane to siła. BandMath wbudowuje analitykę sprzedaży, zysków i zapasów w czasie rzeczywistym bezpośrednio w dwa miejsca, w których najbardziej jej potrzebujesz: panel **`Merch Warehouse → STOCK`** oraz arkusz **`MERCH BREAKDOWN`** w zakładce **`Deal Sheet` / `Closing Room`** każdego koncertu.

## Podsumowanie Zapasów i Rekomendacje (`Merch Warehouse → STOCK`)

Otwórz **`Menu (≡)` → `Merch Warehouse` → `STOCK`**, aby w jednym miejscu sprawdzić wycenę magazynu, potencjalny zysk oraz automatyczne alerty uzupełniania stanów:

![Podsumowanie Magazynu i Rekomendacje Merch Warehouse](./assets/merch-warehouse-stock.png)

* **`INVENTORY SUMMARY`:** Śledzi na żywo **`STOCK VALUE`** (wartość po kosztach produkcji), **`POT. PROFIT`** (potencjalny zysk), **`TOTAL UNITS`**, łączny **`ROI`**, **`Merch Type Distribution`** oraz **`Size Distribution (Units)`**.
* **`Recommendations` i `Shows until stock alert`:** Nigdy nie zostańcie bez bestsellerów w połowie trasy. Ustaw własny bufor **`Shows until stock alert`**, a BandMath automatycznie:
  1. **Wylicza tempo na koncert:** Dzieli liczbę sztuk sprzedanych dla każdego produktu/rozmiaru w ostatnich koncertach ze sprzedażą merchu przez liczbę tych koncertów.
  2. **Prognozuje pozostałe koncerty:** Dzieli bieżący fizyczny stan magazynowy przez tempo sprzedaży na koncert, aby przewidzieć, na ile występów wystarczy towaru przed wyprzedaniem.
  3. **Wyzwala konkretne ostrzeżenia:** Wyróżnia w sekcji **`Recommendations`** każdy produkt lub rozmiar, którego zapas spadnie poniżej progu **`Shows until stock alert`**.

## Analityka Merchu na Koncert (`Event → MERCH BREAKDOWN`)

Aby sprawdzić dokładny zysk z konkretnego wieczoru po podatkach i kosztach produkcji, otwórz dowolne wydarzenie w **`Events`**, przejdź do **`Deal Sheet` / `Closing Room`** i stuknij **`MERCH BREAKDOWN`**:

![Arkusz Merch Breakdown Wydarzenia](./assets/event-merch-breakdown.png)

* **`Gross Merch Sales`:** Pokazuje łączną liczbę sprzedanych sztuk i zamówień, podział **`Cash` vs. `Card`** oraz średnią wartość zamówienia (**`Avg Order`**) w konfigurowalnym oknie **`Merch Sales Time Window`** danego koncertu.
* **`Less Tax Set Aside`:** Wyświetla dokładną kwotę podatku / VAT automatycznie odłożoną na **`VAT Bank`**.
* **`Net Merch Revenue (Excl. Tax)`:** Kwota netto bez podatku stanowiąca podstawę do wyliczenia prowizji klubu (**Venue Merch Cut**).
* **`Less Cost of Goods Sold (COGS)` i `MERCH PROFIT`:** Odejmuje koszt produkcji sprzedanych sztuk, pokazując rzeczywisty **`MERCH PROFIT`** (`After Tax & COGS`) wraz ze szczegółową listą **`ITEMS SOLD`** dla tego koncertu.
