# Brakujące stany magazynowe lub zero na stanie

**Problem:**
Patrzysz na swój **Merch Stand** i widzisz, że dany produkt pokazuje znacznie mniejszą liczbę sztuk niż masz fizycznie pod ręką, albo wręcz wyświetla `0` na stanie — mimo że na pewno masz jeszcze sztuki w skrzyni z merchem!

**Przyczyna:**
Najprawdopodobniej masz produkty umieszczone w aktywnym koszyku zakupowym.

Aby zapobiec sytuacji, w której dwóch członków zespołu przypadkowo sprzeda tę samą fizyczną koszulkę w tym samym momencie (podwójna sprzedaż), BandMath automatycznie rezerwuje towar w chwili dodania go do koszyka. Jeśli koszulka leży w aktywnym lub porzuconym koszyku, jest natychmiast odejmowana od dostępnego stanu magazynowego, nawet jeśli sprzedaż nie została jeszcze sfinalizowana.

**Rozwiązanie:**
1. Przejdź do ekranu **Checkout** lub **Cart** w aplikacji BandMath.
2. Sprawdź produkty znajdujące się aktualnie w koszyku.
3. Stuknij **Clear Cart** (lub przesuń palcem, aby usunąć pojedyncze pozycje).

Gdy tylko koszyk zostanie opróżniony, zarezerwowane sztuki są natychmiast zwalniane z powrotem do dostępnego magazynu, a stany wracają do normy!
