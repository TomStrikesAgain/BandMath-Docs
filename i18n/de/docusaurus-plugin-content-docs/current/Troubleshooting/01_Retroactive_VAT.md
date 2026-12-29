# Die rückwirkende MwSt.-Korrektur

**Das Szenario:** 
Eine Band erfasst über das Point-of-Sale-System die Merch-Transaktionen eines ganzen Konzertabends. Am Ende der Nacht fällt auf, dass der Steuersatz der Band falsch eingestellt war. Dadurch hat die `VAT Bank` über Dutzende Transaktionen hinweg entweder zu viel oder zu wenig aus dem Gewinnpool eingesammelt.

**Der Albtraum:** 
In einer herkömmlichen Tabellenkalkulation müsste die Band jede einzelne Position manuell bearbeiten und die Aufteilung für jedes Bandmitglied neu berechnen.

**Die BandMath-Lösung („Die große Anpassung“):**
Bands müssen keine einzige Transaktion löschen oder ihren Merch-Bestand anfassen. Dank des Double-Entry-Routing-Algorithmus lässt sich der gesamte Abend in Sekunden mit einer einzigen manuellen Transaktion korrigieren.

Berechne zuerst die Gesamtdifferenz (z. B. „Wir haben 100 $ Steuer eingenommen, es hätten aber 150 $ sein müssen. Uns fehlen 50 $.“).

### Szenario A: Die MwSt. war zu NIEDRIG (50 $ fehlen)
Wenn der Band 50 $ an Steuern fehlen, bedeutet das, dass die Bandmitglieder versehentlich 50 $ Gewinn eingesteckt haben, die rechtmäßig dem Finanzamt zustehen.
1. Öffne das Ledger und klicke auf **Add Transaction**.
2. Erstelle eine manuelle **Expense** über **50 $** und benenne sie mit „VAT Correction“.
3. Setze das Feld „Paid By“ auf **VAT Bank**.

*Ergebnis:* Der Algorithmus registriert sofort, dass die VAT Bank eine Ausgabe von 50 $ für die Gruppe übernommen hat. Er zieht automatisch den jeweiligen Anteil von den **Standings** jedes aktiven Mitglieds ab und leitet dieses Geld direkt in den Saldo der VAT Bank.

### Szenario B: Die MwSt. war zu HOCH (50 $ zu viel gezahlt)
Wenn die VAT Bank versehentlich 50 $ zu viel einbehalten hat, bedeutet das, dass die VAT Bank 50 $ vom rechtmäßigen Gewinn der Band zurückhält.
1. Öffne das Ledger und klicke auf **Add Transaction**.
2. Erstelle ein manuelles **Income** über **50 $** und benenne es mit „VAT Refund“.
3. Setze das Feld „Collected By“ auf **VAT Bank**.

*Ergebnis:* Der Algorithmus erkennt, dass die VAT Bank gerade 50 $ Bandeinnahmen erhalten hat. Er veranlasst die VAT Bank sofort, dieses Geld wieder abzugeben, und verteilt es gleichmäßig zurück auf die Salden der Bandmitglieder.