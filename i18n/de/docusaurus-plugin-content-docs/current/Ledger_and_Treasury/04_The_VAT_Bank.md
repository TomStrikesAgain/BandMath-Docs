# Die VAT Bank

Wenn die [Band Bank](/de/docs/Ledger_and_Treasury/The_Band_Bank) ein Stellvertreter für euer gemeinsames Geschäftskonto ist, dann ist die **VAT Bank** ein Stellvertreter für das Finanzamt.

Sie ist ein unsichtbares, automatisch bereitgestelltes Shadow Profile, das zur Verwaltung von Steuerschulden dient. Sie steht nicht für ein echtes Bankkonto oder eine physische Geldkassette – sie bildet schlicht die Realität ab, dass am Ende der Toursaison jemand eine Überweisung an das Finanzamt tätigen muss.

## Das Gegenstück zur Band Bank

Die VAT Bank funktioniert innerhalb unserer objektbasierten Buchhaltung (Entity-Based Accounting) als exaktes Gegenstück zur Band Bank:

* **Band Bank:** Die *Bank* verwahrt das physische Geld, was bedeutet, dass die Bank den einzelnen Bandmitgliedern ihre jeweiligen Anteile **schuldet**.
* **VAT Bank:** Die *Mitglieder* verwahren das physische Geld (eingenommen am Merch-Tisch), aber ein Prozentsatz dieses Geldes gehört gar nicht ihnen. Daher **schulden** die Mitglieder dieses Geld der VAT Bank.

## So funktioniert es in der Praxis

Wenn ihr Konzerte in Regionen spielt, in denen ihr Umsatzsteuer (MwSt./VAT) oder Sales Tax abführen müsst, zieht ihr diese Steuer im Auftrag des Staates von den Fans ein.

1. **Steuer einziehen:** Sobald ihr Transaktionen erfasst oder abendliche Merch-Verkäufe abrechnet, wird die vereinnahmte Steuer dem Profil der VAT Bank zugewiesen.
2. **Schulden verbuchen:** Da das physische Bargeld vom Konzert an die Bandmitglieder ausgezahlt (oder auf das Geschäftskonto eingezahlt) wurde, hält das Ledger fest, dass die Mitglieder der VAT Bank nun diese vereinnahmte Steuer *schulden*.
3. **Steuer abführen:** Im Laufe der Tour sammelt die VAT Bank unter **Standings** ein positives Guthaben an (weil ihr alle ihr Geld schuldet). Wenn ihr am Ende des Quartals oder der Tour eure Steuererklärung macht, erfasst die Person, die die Zahlung an das Finanzamt leistet, einfach einen **Transfer** über den Steuerbetrag und wählt die VAT Bank als **Payee** (Empfänger).

Kommt das Geld für die Steuerzahlung vom gemeinsamen Geschäftskonto, wird die Band Bank als **Payer** (Zahler) eingetragen. Zahlt ein Mitglied (wie etwa Charlie) die Steuer aus eigener Tasche, wird Charlie als **Payer** eingetragen. Dadurch wird der Saldo der VAT Bank sofort auf null gesetzt, und wer auch immer gezahlt hat, bekommt die Begleichung der gemeinsamen Steuerschuld über das automatische Schuldenausgleichs-System korrekt gutgeschrieben.

## Deinen Steuersatz konfigurieren

Du kannst den aktiven Steuersatz deiner Band jederzeit unter **Band Settings** im Bereich **Financial Settings** aktualisieren.

* Wenn du deinen Steuersatz auf **0%** belässt, musst du dich nie mit der VAT Bank befassen – sie bleibt einfach inaktiv.
* Wenn du die VAT Bank zur Verfolgung deiner Steuerschulden nutzen möchtest, trage dort einfach deinen lokalen Steuersatz ein. BandMath berechnet und verbucht die entsprechenden Beträge dann automatisch.

## Die Alternative: Stripe Tax

Wenn ihr hauptsächlich digitale Zahlungen abwickelt, habt ihr die Möglichkeit, die integrierten Steuerfunktionen von Stripe zu nutzen. [Stripe Tax](https://stripe.com/docs/tax) berechnet, erhebt und meldet Umsatzsteuer und Sales Tax automatisch anhand des Standorts eurer Kundinnen und Kunden.

Bevor du Stripe Tax aktivierst, solltest du jedoch Folgendes beachten:

* **Bartransaktionen:** Stripe Tax überwacht ausschließlich digitale Transaktionen, die über das Stripe-Terminal laufen. Es kann keine Steuerschulden für Barverkäufe berechnen oder erfassen, die am Merch-Tisch gebucht werden.
* **Doppelte Besteuerung im Ledger:** Wenn du Stripe Tax in deinem Händlerkonto aktivierst *und* gleichzeitig einen Steuersatz in BandMath hinterlegst, werden deine Bücher im Grunde „doppelt besteuert“. BandMath zieht die Steuer für die VAT Bank ab, während Stripe separat die Steuer für sein eigenes Compliance-System abführt.
* **Keine Verknüpfung zum Schuldenausgleich:** Steuerschulden, die komplett auf Seiten von Stripe berechnet werden, fließen nicht nativ in den internen Schuldenausgleichs-Algorithmus von BandMath zurück.

**Unsere Empfehlung:** Entscheide dich für ein System. Wenn du Steuerschulden für Barverkäufe erfassen möchtest oder alles sauber in eurem internen Band-Schuldenausgleich abgebildet haben willst, nutze die **VAT Bank** (indem du euren Satz in den Band Settings einstellst). Wenn Stripe komplexe Compliance-Anforderungen über mehrere Regionen hinweg übernehmen soll und euch Bar-Steuern nicht wichtig sind, könnt ihr **Stripe Tax** verwenden – dann müsst ihr euren Steuersatz in BandMath aber zwingend auf **0%** setzen, um eine doppelte Erfassung zu vermeiden.

:::tip Grenzüberschreitend touren & mit Venues abrechnen
Du fragst dich, wie Ticket-MwSt. vs. Merch-MwSt. in der EU funktioniert, wie sich die US Sales Tax auf runde Merch-Preise auswirkt oder wie BandMath Steuern herausrechnet, bevor der Venue Merch Cut berechnet wird? Lies unseren ausführlichen Leitfaden zu [Tour-Steuern, Ticket-MwSt. & Abendabrechnungen](/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe).
:::