# Der „At-Cost“-Kauf durch Bandmitglieder

**Das Szenario:** 
Ein Bandmitglied möchte eines der Band-Shirts für sich selbst kaufen, will aber nur den Einkaufspreis zahlen (z. B. kostet das Shirt im Druck 5 $, wird aber für 25 $ verkauft). Es möchte das Shirt mitnehmen, sicherstellen, dass der Bestand korrekt bleibt, und dem Rest der Band den Einkaufspreis sauber erstatten.

**Der Albtraum:** 
In einer Tabellenkalkulation müsstest du den Bestand manuell abziehen, die Kostenbasis berechnen und dann irgendwie eine Schuld von 5 $ für genau dieses Mitglied eintragen, ohne deine Brutto-Einzelhandelsumsätze künstlich aufzublähen.

**Die BandMath-Lösung (Der „At Cost“-POS-Checkout):**
Da BandMath Bestand und Double-Entry-Routing nahtlos abwickelt, wird dies genau wie ein normaler Fan-Verkauf verbucht – nur unter Verwendung des integrierten „At Cost“-Schalters.

1. Öffne das **Point of Sale (POS)** und lege das Shirt in den Warenkorb.
2. Schalte unter der Merch-Gesamtsumme die Preisauswahl von **Retail** auf **At Cost** um. Dadurch reduziert sich die Warenkorbsumme automatisch auf den exakten Einkaufspreis der Artikel.
3. Tippe auf **Cash**, stelle sicher, dass als aktives Bandmitglied die Person ausgewählt ist, die das Shirt nimmt, und tippe auf **Go!**, um den Checkout abzuschließen.
*Hinweis: Es muss tatsächlich kein physisches Bargeld den Besitzer wechseln.*

![POS At Cost Toggle](./assets/pos-at-cost-toggle.png)

**Warum das reibungslos funktioniert:**
* **Bestand & Analysen:** Das POS-System zieht das Shirt automatisch vom Bestand ab und verbucht den Verkauf mit 5 $. So bleiben der ROI und die Gewinnmargen im **Sales Analyzer** zu 100 % exakt (es sieht nicht so aus, als wäre ein Shirt „verloren gegangen“ oder gestohlen worden).
* **Das Abrechnungs-Routing:** Der Algorithmus registriert, dass das Bandmitglied 5 $ in bar „eingenommen“ hat. Da kein echtes Bargeld in eine Kasse gelegt wurde, hält dieses Mitglied die 5 $ persönlich. Der Algorithmus teilt diese 5 $ Einnahmen automatisch unter der Band auf, sodass das Mitglied dem Rest der Band effektiv seinen Anteil schuldet und die Kosten des Shirts perfekt an die Gruppe erstattet!