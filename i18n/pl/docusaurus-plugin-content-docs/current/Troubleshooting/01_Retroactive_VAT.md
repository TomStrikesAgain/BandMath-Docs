# Wsteczna korekta podatku VAT

**Scenariusz:**
Zespół rejestruje całą noc sprzedaży merchu za pomocą systemu Point-of-Sale (POS). Pod koniec wieczoru orientuje się, że stawka podatku zespołu była ustawiona nieprawidłowo. W efekcie `VAT Bank` zebrał za dużo lub za mało środków z puli zysków w kilkudziesięciu transakcjach.

**Koszmar:**
W tradycyjnym arkuszu kalkulacyjnym zespół musiałby ręcznie edytować każdą pozycję z osobna i przeliczać podział dla każdego członka zespołu.

**Rozwiązanie BandMath („Wielka Korekta”):**
Zespół nie musi usuwać ani jednej transakcji ani poprawiać stanów magazynowych merchu. Dzięki algorytmowi podwójnego zapisu można naprawić cały wieczór w kilka sekund za pomocą jednej ręcznej transakcji.

Najpierw oblicz łączną różnicę (np. „Zebraliśmy `$100` na podatek, a powinno być `$150`. Brakuje nam `$50`”).

### Scenariusz A: VAT był za NISKI (brakuje `$50`)
Jeśli zespołowi brakuje `$50` podatku, oznacza to, że członkowie zespołu przypadkowo zabrali do podziału `$50` zysku, który prawnie należy do urzędu skarbowego.
1. Przejdź do księgi i kliknij **Add Transaction**.
2. Utwórz ręczny wydatek (**Expense**) na kwotę **`$50`** i nazwij go „Korekta VAT” (`VAT Correction`).
3. W polu **Paid By** ustaw **VAT Bank**.

*Efekt:* Algorytm natychmiast rejestruje, że VAT Bank pokrył wydatek `$50` za grupę. Automatycznie odejmuje odpowiedni udział z sald każdego aktywnego członka i kieruje te pieniądze bezpośrednio na saldo VAT Banku.

### Scenariusz B: VAT był za WYSOKI (nadpłacono `$50`)
Jeśli VAT Bank przypadkowo pobrał o `$50` za dużo, oznacza to, że VAT Bank przetrzymuje `$50` należnego zespołowi zysku.
1. Przejdź do księgi i kliknij **Add Transaction**.
2. Utwórz ręczny przychód (**Income**) na kwotę **`$50`** i nazwij go „Zwrot VAT” (`VAT Refund`).
3. W polu **Collected By** ustaw **VAT Bank**.

*Efekt:* Algorytm widzi, że VAT Bank właśnie zebrał `$50` przychodu zespołu. Natychmiast zmusza VAT Bank do oddania tych pieniędzy i równomiernie rozdziela je z powrotem na salda członków zespołu.
