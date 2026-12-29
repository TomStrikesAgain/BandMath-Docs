# Algorytm Penny Catcher

Oprogramowanie księgowe jest tak dobre, jak jego zdolność do bilansowania księgi. Choć większość aplikacji radzi sobie z prostą arytmetyką, często wykładają się przy nierównych podziałach i ułamkach grosza lub centa, co prowadzi do ksiąg stale rozjechanych o `$0.01` lub `$0.02`.

BandMath rozwiązuje ten problem dzięki naszemu autorskiemu algorytmowi **Penny Catcher**.

## Problem z procentami

Wyobraź sobie, że Twój zespół ma 3 członków z równym podziałem zysku `33.33%`.

Sprzedajesz płytę CD za `$10.00`.
* Członek A dostaje `$3.333333...`
* Członek B dostaje `$3.333333...`
* Członek C dostaje `$3.333333...`

Ponieważ fizycznej waluty nie da się podzielić na trzecie części centa, tradycyjne formuły w arkuszach kalkulacyjnych zaokrąglą te kwoty w dół do `$3.33` dla każdego.

Jednak `$3.33 + $3.33 + $3.33 = $9.99`.

Gdzie podział się brakujący `$0.01`? W zwykłym arkuszu kalkulacyjnym ten jeden cent przepada bez śladu. W trakcie 30-koncertowej trasy z tysiącami transakcji takie zgubione grosze narastają jak kula śnieżna, powodując, że cyfrowa księga rozjeżdża się z rzeczywistą ilością fizycznej gotówki na koncie bankowym.

## Jak działa Penny Catcher

BandMath nigdy nie gubi reszty z dzielenia. Gdy pojawia się nierówny podział, algorytm Penny Catcher przechwytuje ułamkową resztę, zanim zdąży przepaść.

Następnie algorytmicznie przypisuje ten dodatkowy cent jednemu z członków zespołu, zapewniając, że transakcja bilansuje się co do joty.

1. **Transakcja 1 (`$10.00` podzielone na 3 osoby):**
   * Członek A otrzymuje: `$3.34` (Penny Catcher przyznaje tutaj dodatkowy cent)
   * Członek B otrzymuje: `$3.33`
   * Członek C otrzymuje: `$3.33`
   * *Suma: `$10.00`*

2. **Transakcja 2 (`$10.00` podzielone na 3 osoby):**
   * Członek A otrzymuje: `$3.33`
   * Członek B otrzymuje: `$3.34` (Penny Catcher przyznaje tutaj dodatkowy cent)
   * Członek C otrzymuje: `$3.33`
   * *Suma: `$10.00`*

Działając rotacyjnie (round-robin), algorytm gwarantuje, że księga pozostaje matematycznie bezbłędna, a rozkład ułamkowych centów między członkami zespołu jest w pełni sprawiedliwy i zrównoważony w czasie.
