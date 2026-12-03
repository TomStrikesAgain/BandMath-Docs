# Analizator Sprzedaży (The Sales Analyzer)

Dane to siła. **Sales Analyzer** dostarcza głębokich, ograniczonych wybranym przedziałem czasowym statystyk wyników Waszego stoiska z merchem — dzięki czemu widzisz realny zysk po kosztach produkcji, podział na płatności kartą i gotówką, pobrany podatek oraz najlepiej sprzedające się pozycje przed kolejną trasą.

![Sales Analyzer Dashboard](./assets/merch-analyzer-dashboard.png)

## Statystyki merchu w przedziale czasu i Trofea (`Trophies`)

Ustaw dowolny zakres **`Start Time`** oraz **`End Time`** na górze **Sales Analyzer**, aby sprawdzić:
* **Trofea (`Trophies`):** Automatycznie wyróżnia pozycje **`Most Popular`** (najpopularniejsza), **`Top Grossing`** (najwyższy przychód) oraz **`Highest Margin`** (najwyższa marża) w wybranym oknie czasowym.
* **Statystyki merchu (`Merch Stats`):** Rozbija **`Total Profit`**, **`Gross Revenue`**, **`Cost of goods sold`**, **`Average order value`**, **`Cash vs. Card`**, **`Total orders`**, **`Total Items Sold`**, **`Total tips`**, **`Total discounts`** oraz **`Total tax`**.
* **Tabela sprzedanych pozycji (`Items Sold`):** Pokazuje dokładne **`Qty`**, **`Income`**, **`Cost`** i **`Profit`** wiersz po wierszu dla każdego produktu i rozmiaru.

## Rekomendacje uzupełniania stanów (`Merch Warehouse → STOCK`)

Nigdy nie zostańcie bez bestsellerów w połowie trasy. Automatyczne ostrzeżenia o tempie sprzedaży i alerty uzupełniania zapasów znajdują się w **`Menu (≡)` → `Merch Warehouse` → `STOCK`** w sekcji **`Recommendations`**, gdzie ustawiasz własny bufor **`Shows until stock alert`**:

1. **Wyliczenie tempa na koncert:** Dzieli liczbę sztuk sprzedanych dla każdego SKU/rozmiaru w ostatnich koncertach ze sprzedażą merchu przez liczbę tych koncertów.
2. **Prognoza pozostałych koncertów:** Dzieli bieżący fizyczny stan magazynowy przez tempo sprzedaży na koncert, aby przewidzieć, na ile koncertów wystarczy jeszcze towaru przed wyprzedaniem.
3. **Wyzwolenie konkretnych ostrzeżeń:** Alarmuje w **`Merch Warehouse → STOCK`** za każdym razem, gdy dany rozmiar spadnie poniżej progu **`Shows until stock alert`**.
