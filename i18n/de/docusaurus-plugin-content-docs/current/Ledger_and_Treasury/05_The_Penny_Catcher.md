# Der Penny-Catcher-Algorithmus

Eine Buchhaltungssoftware ist nur so gut wie ihre Fähigkeit, ein Ledger exakt auszugleichen. Während die meisten Apps einfache Grundrechenarten problemlos beherrschen, scheitern sie oft bei ungeraden Aufteilungen und Cent-Bruchteilen – was zu Büchern führt, die dauerhaft um 0,01 $ oder 0,02 $ danebenliegen.

BandMath löst dieses Problem mit unserem proprietären **Penny Catcher Algorithmus**.

## Das Problem mit Prozentwerten

Stell dir vor, deine Band hat 3 Mitglieder mit einer gleichmäßigen Gewinnaufteilung von je 33,33 %.

Ihr verkauft eine CD für 10,00 $.
* Mitglied A erhält 3,333333... $
* Mitglied B erhält 3,333333... $
* Mitglied C erhält 3,333333... $

Da physisches Geld nicht in Drittel-Cents aufgeteilt werden kann, runden herkömmliche Tabellenkalkulationen diese Beträge jeweils auf 3,33 $ ab.

Allerdings gilt: 3,33 $ + 3,33 $ + 3,33 $ = 9,99 $.

Wo ist der verbleibende 0,01 $ geblieben? In einer normalen Tabelle geht dieser Cent komplett verloren. Über eine Tour mit 30 Konzerten und Tausenden von Transaktionen summieren sich diese verlorenen Cents, sodass das digitale Ledger immer weiter vom tatsächlich vorhandenen Bargeld auf dem Bankkonto abweicht.

## So funktioniert der Penny Catcher

BandMath lässt niemals Restbeträge unter den Tisch fallen. Tritt eine ungerade Aufteilung auf, fängt der Penny-Catcher-Algorithmus den verbleibenden Cent-Bruchteil ab, bevor er verloren gehen kann.

Anschließend weist er diesen einzelnen Cent algorithmisch einem Bandmitglied zu, damit die Transaktion auf den Cent genau aufgeht.

1. **Transaktion 1 (10,00 $ aufgeteilt auf 3 Personen):**
   * Mitglied A erhält: 3,34 $ (Der Penny Catcher vergibt hier den zusätzlichen Cent)
   * Mitglied B erhält: 3,33 $
   * Mitglied C erhält: 3,33 $
   * *Gesamt: 10,00 $*

2. **Transaktion 2 (10,00 $ aufgeteilt auf 3 Personen):**
   * Mitglied A erhält: 3,33 $
   * Mitglied B erhält: 3,34 $ (Der Penny Catcher vergibt hier den zusätzlichen Cent)
   * Mitglied C erhält: 3,33 $
   * *Gesamt: 10,00 $*

Durch dieses Rotationsprinzip (Round-Robin) stellt der Algorithmus sicher, dass das Ledger mathematisch perfekt bleibt und sich diese einzelnen Cents über die Zeit hinweg vollkommen fair und gleichmäßig auf alle Bandmitglieder verteilen.