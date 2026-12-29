# Zakup członka zespołu „po kosztach” (`At Cost`)

**Scenariusz:**
Członek zespołu chce wziąć jedną z koszulek zespołu dla siebie, ale chce zapłacić jedynie koszt hurtowy produkcji (np. wydruk koszulki kosztuje `$5`, a w sprzedaży detalicznej kosztuje `$25`). Chce zabrać koszulkę, dopilnować, aby stan magazynowy pozostał dokładny, oraz uczciwie zwrócić reszcie zespołu koszt zakupu.

**Koszmar:**
W arkuszu kalkulacyjnym trzeba by ręcznie odjąć sztukę z magazynu, policzyć koszt własny, a potem jakoś dopisać temu konkretnemu członkowi `$5` długu bez sztucznego zawyżania przychodów ze sprzedaży detalicznej.

**Rozwiązanie BandMath (kasa POS w trybie „At Cost”):**
Ponieważ BandMath płynnie obsługuje magazyn i księgowanie podwójnym zapisem, obsługuje się to dokładnie tak samo jak zwykłą sprzedaż dla fana, ale z użyciem wbudowanego przełącznika „At Cost”.

1. Przejdź do **Point of Sale (POS)** i dodaj koszulkę do koszyka.
2. Pod sumą **Merch Total** przełącz selektor cen z **Retail** na **At Cost**. To automatycznie obniży sumę koszyka do dokładnego kosztu hurtowego produktów.
3. Stuknij **Cash**, upewnij się, że aktywny członek zespołu jest ustawiony na osobę zabierającą koszulkę, i stuknij **Go!**, aby sfinalizować.
*Uwaga: żadna fizyczna gotówka nie musi faktycznie przechodzić z ręki do ręki.*

![Przełącznik At Cost w POS](./assets/pos-at-cost-toggle.png)

**Dlaczego to działa bezbłędnie:**
* **Magazyn i analityka:** System POS automatycznie odejmuje koszulkę ze stanu magazynowego i zapisuje sprzedaż na kwotę `$5`. Dzięki temu wskaźniki ROI i marże zysku w **Sales Analyzer** pozostają w 100% dokładne (nie wygląda to tak, jakby koszulka „zginęła” lub została skradziona).
* **Kierowanie rozliczeń:** Algorytm rejestruje, że członek zespołu „odebrał” `$5` w gotówce. Ponieważ żadna prawdziwa gotówka nie trafiła do kasetki, to ten członek osobiście trzyma owe `$5`. Algorytm automatycznie podzieli ten przychód `$5` między zespół, co oznacza, że ten członek efektywnie „odda” reszcie zespołu ich część ze swojego udziału, idealnie zwracając grupie koszt koszulki!
