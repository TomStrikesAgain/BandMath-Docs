# Die fehlerhafte Merch-Transaktion

**Das Szenario:** 
Ein Bandmitglied war am Merch-Tisch in Eile und hat versehentlich den falschen Artikel oder die falsche Größe abkassiert (z. B. ein Shirt in M statt in L gebucht). Ein paar Minuten später fällt der Fehler auf und muss korrigiert werden.

**Die Lösung: Manuelle Bestandskorrektur**
Egal, ob der Fan bar oder per Kreditkarte bezahlt hat – du **solltest die Transaktion nicht löschen**, wenn der berechnete Gesamtbetrag korrekt war. Das Löschen einer per Kreditkarte bezahlten Transaktion in BandMath löst bei deinem Zahlungsanbieter (wie Stripe oder Square) keine automatische Rückerstattung aus, und du willst den Fan wegen eines einfachen Erfassungsfehlers sicher nicht bitten, noch einmal die Karte aufzulegen oder Bargeld zurückzugeben.

So behebst du den Fehler:
1. Lass die Transaktion im Ledger einfach unangetastet. Der Geldbetrag stimmt exakt mit dem Geld in eurer Kasse oder auf dem Bankkonto überein.
2. Ein Admin navigiert zur Seite **Merch Inventory** und drückt lange (**long press**) auf den jeweiligen Artikel.
3. Passe die Bestandszahlen manuell an die Realität an (z. B. manuell +1 beim Shirt in M hinzufügen und -1 beim Shirt in L abziehen).

Damit sind deine physischen Bestandszahlen für den Rest der Tour sofort wieder korrekt, ohne dass ein unübersichtliches Chaos aus gelöschten Transaktionen in deinem Finanz-Ledger entsteht.