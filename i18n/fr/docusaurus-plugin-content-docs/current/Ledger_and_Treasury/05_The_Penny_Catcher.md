# L'algorithme Attrape-Centimes (`Penny Catcher`)

Un logiciel de comptabilité ne vaut que par sa capacité à équilibrer un grand livre. Si la plupart des applications gèrent très bien l'arithmétique de base, elles montrent vite leurs limites face aux partages inégaux et aux fractions de centime, ce qui aboutit à des comptes perpétuellement décalés de 0,01 $ ou 0,02 $.

BandMath résout ce problème grâce à notre algorithme propriétaire **Attrape-Centimes (`Penny Catcher`)**.

## Le problème des pourcentages

Imaginez que votre groupe compte 3 membres avec un partage égal des bénéfices à 33,33 %.

Vous vendez un CD à 10,00 $.
* Le membre A reçoit 3,333333... $
* Le membre B reçoit 3,333333... $
* Le membre C reçoit 3,333333... $

Comme la monnaie physique ne peut pas être divisée en tiers de centime, les formules de tableur classiques arrondissent ces montants vers le bas à 3,33 $ chacun.

Or, 3,33 $ + 3,33 $ + 3,33 $ = 9,99 $.

Où est passé le 0,01 $ restant ? Dans un tableur standard, ce centime est purement et simplement perdu. Sur une tournée de 30 dates comptant des milliers de transactions, ces centimes perdus s'accumulent et finissent par créer un écart entre le grand livre numérique et l'argent physique réellement présent sur le compte en banque.

## Comment fonctionne le Penny Catcher

BandMath ne laisse jamais tomber les restes. Lorsqu'un partage tombe sur une fraction, l'algorithme `Penny Catcher` intercepte le reliquat avant qu'il ne disparaisse.

Il attribue ensuite ce centime isolé à un membre du groupe selon une règle algorithmique afin que la transaction soit équilibrée au centime près.

1. **Transaction 1 (10,00 $ partagés en 3) :**
   * Le membre A reçoit : 3,34 $ (le `Penny Catcher` lui attribue le centime supplémentaire ici)
   * Le membre B reçoit : 3,33 $
   * Le membre C reçoit : 3,33 $
   * *Total : 10,00 $*

2. **Transaction 2 (10,00 $ partagés en 3) :**
   * Le membre A reçoit : 3,33 $
   * Le membre B reçoit : 3,34 $ (le `Penny Catcher` lui attribue le centime supplémentaire ici)
   * Le membre C reçoit : 3,33 $
   * *Total : 10,00 $*

En procédant par rotation (round-robin), l'algorithme garantit que le grand livre reste mathématiquement parfait, tout en assurant une distribution totalement juste et équilibrée de ces fractions de centime entre les membres du groupe au fil du temps.