# Die Band Bank

**The Band Bank** ist ein dauerhaftes Profil in BandMath, das als Stellvertreter für euer echtes gemeinsames Geschäftskonto fungiert.

BandMath nutzt eine **objektbasierte Buchhaltung (Entity-Based Accounting)**. Das bedeutet, es wird nicht einfach nur ein pauschaler Prozentsatz eures gesamten Kontostands berechnet (z. B. „Alice besitzt 25 % der Gesamteinnahmen“). Stattdessen wird der individuelle Anteil jedes Mitglieds *pro Transaktion* erfasst. Wenn also Geld auf die Band Bank eingeht, *schuldet* die Bank jedem einzelnen Mitglied genau seinen jeweiligen Anteil an dieser Einzahlung.

## So erfasst sie Eigentumsanteile

Anstatt bis zum Jahresende zu warten, um einen riesigen Kuchen aufzuteilen, berechnet BandMath diese Schuld sofort. Jedes Mal, wenn ein Merch-Verkauf über 100 $ auf der Band Bank eingeht, hält das Ledger fest, dass die Bank den einzelnen Bandmitgliedern nun ihren genauen Anteil an diesen 100 $ schuldet (unter Verwendung des [Penny Catcher](/de/docs/Ledger_and_Treasury/The_Penny_Catcher)-Algorithmus, um Bruchteile von Cents perfekt auszugleichen).

Die Band Bank ist kein Sparkonto, auf dem Geld einfach auf unbestimmte Zeit herumliegt. Dieses Geld gehört immer jemandem. Da sie lediglich als Behälter für das Geld dient, fließt der exakte Betrag, den sie jedem Mitglied schuldet, direkt in den allgemeinen Schuldenausgleichs-Algorithmus von BandMath ein. Der Saldo der Band Bank wird somit ganz einfach Teil der finalen Abrechnungsgleichung.

Wenn es am Ende einer Tour an der Zeit ist, die Band auszuzahlen, schaust du einfach in die **Standings** und buchst einen **Transfer** von der Band Bank an die einzelnen Mitglieder, um genau diese Schulden zu begleichen.

## Den Kontostand synchron halten

Auch wenn die Band Bank nicht digital mit eurem echten Bankkonto verknüpft ist, sollte ihr Saldo in der App immer exakt mit dem tatsächlichen Gemeinschaftsguthaben übereinstimmen, das ihr besitzt.

Das geschieht auf zwei Wegen:
1. **Automatische Auszahlungen:** Wenn ihr einen digitalen Merch-Verkauf annehmt, fließen die Gelder automatisch in den Saldo der Band Bank, sobald Stripe die Auszahlung verarbeitet.
2. **Manuelle Einnahmen:** Wenn ein Venue euch eine Gage überweist (oder eine andere Einnahme direkt auf dem Bankkonto eingeht), erfasst ihr sie manuell als **Income**-Transaktion. Indem ihr die Band Bank als Empfänger festlegt und die aktiven Mitglieder im Bereich „Split By“ auswählt, weiß die App, dass die Bank das Geld verwahrt, es aber diesen konkreten Mitgliedern schuldet.

Indem BandMath die Band als eigenes Profil behandelt, löst es elegant Szenarien, an denen Tabellenkalkulationen scheitern – etwa wenn aus der gemeinsamen Bandkasse ein lokaler Tontechniker bezahlt oder die [Cash Box](/de/docs/Ledger_and_Treasury/The_Cash_Box) ausgeglichen wird, während die persönlichen Salden aller Beteiligten mathematisch jederzeit exakt bleiben.