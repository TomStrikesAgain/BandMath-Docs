# L'Algoritmo Penny Catcher

Un software di contabilità vale solo quanto la sua capacità di far quadrare il libro mastro. Mentre la maggior parte delle app gestisce bene l'aritmetica di base, spesso va in crisi con le divisioni non esatte e le frazioni di centesimo, portando a conti perennemente sballati di $0,01 o $0,02.

BandMath risolve questo problema con il nostro **Algoritmo Penny Catcher** proprietario.

## Il Problema delle Percentuali

Immagina che la tua band abbia 3 membri con una ripartizione equa dei profitti del 33,33%.

Vendi un CD a $10,00.
* Il Membro A ottiene $3,333333...
* Il Membro B ottiene $3,333333...
* Il Membro C ottiene $3,333333...

Poiché la valuta fisica non può essere divisa in terzi di centesimo, le formule dei fogli di calcolo tradizionali arrotondano questi numeri per difetto a $3,33 ciascuno.

Tuttavia, $3,33 + $3,33 + $3,33 = $9,99.

Dov'è finito il restante $0,01? In un foglio di calcolo standard, quel centesimo sparisce nel nulla. Nell'arco di un tour di 30 date con migliaia di transazioni, questi centesimi persi si accumulano, facendo divergere il libro mastro digitale dall'importo reale di denaro sul conto bancario.

## Come Funziona il Penny Catcher

BandMath non scarta mai i resti. Quando si verifica una divisione non esatta, l'algoritmo Penny Catcher intercetta il resto frazionario prima che possa andare perso.

Quindi assegna algoritmicamente quel centesimo spaiato a un membro della band per garantire che la transazione quadri al centesimo esatto.

1. **Transazione 1 ($10,00 divisi in 3):**
   * Il Membro A riceve: $3,34 (il Penny Catcher assegna qui il centesimo extra)
   * Il Membro B riceve: $3,33
   * Il Membro C riceve: $3,33
   * *Totale: $10,00*

2. **Transazione 2 ($10,00 divisi in 3):**
   * Il Membro A riceve: $3,33
   * Il Membro B riceve: $3,34 (il Penny Catcher assegna qui il centesimo extra)
   * Il Membro C riceve: $3,33
   * *Totale: $10,00*

Agendo a rotazione (round-robin), l'algoritmo garantisce che il libro mastro resti matematicamente perfetto e che la distribuzione di quei centesimi frazionari rimanga del tutto equa e bilanciata tra i membri della band nel tempo.
