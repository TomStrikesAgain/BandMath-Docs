# Händler-Leitfaden für Tap to Pay auf iPhone und Android

![Apple Tap to Pay on iPhone Lifestyle](./assets/apple_tap_to_pay_goods.jpg)

Kontaktlose Zahlungen vor Ort anzunehmen ist mit **Tap to Pay auf dem iPhone** und **Tap to Pay auf Android** einfacher denn je.

Diese Technologien verwandeln dein normales Smartphone in ein sicheres kontaktloses Kartenlesegerät. Damit können **Bands**, **Promoter**, **Venues** und **Tour Manager** physische kontaktlose Kredit- und Debitkarten sowie digitale Wallets wie **Apple Pay** und **Google Pay** direkt auf ihrem Gerät annehmen – ganz ohne zusätzliches Kartenlesegerät oder Dongle.

:::warning Einschränkung bei Auslandstourneen
Aufgrund von Bankvorschriften funktionieren Tap to Pay auf dem iPhone und Tap to Pay auf Android **nur in deinem Heimatland** (dem Land, in dem dein Stripe-Bankkonto registriert ist). Wenn ihr im Ausland tourt, nutzt [Stripe QR Codes](/de/docs/Merch_and_Payments/Stripe_QR_Codes) (**`Pay by QR Code`** im Checkout), um Kartenzahlungen problemlos anzunehmen.
:::

## Tap to Pay einrichten

Bevor ihr am Merch-Tisch oder an der Tür Karten annehmt:
1. Öffne **`Menu (≡)` → `Settings`** (`BAND SETTINGS` oder `VENUE / PROMOTER SETTINGS` → `USER SETTINGS`) und verknüpfe dein **Stripe Payouts**-Konto.
2. Aktiviere Tap to Pay (`Welcome to Tap to Pay`), wenn du dazu aufgefordert wirst – oder aktiviere es in den Settings, falls beim Checkout **`Tap to Pay is Not Enabled`** erscheint.

![Tap to Pay Welcome Setup](./assets/ttp-welcome.png)

## Merch-Verkauf vs. Abendkassen-Tickets

Du kannst Tap to Pay in beiden Vor-Ort-Checkout-Abläufen von BandMath nutzen:
* **Im Merch Store (Bands):** Wähle Artikel und Größen im **`Merch Store`**, öffne den schwebenden **Cart** (`SHOPPING CART`) und tippe auf **`Card`**.
* **An der Abendkasse / Tür (Promoter, Venues, Tour Manager & Bands):** Öffne **`Event Details` → `TICKETS`** (oder ein gekoppeltes Hardware-Terminal), füge Abendkassen-Tickets hinzu (`ADD TICKET`) und wähle in **`SHOPPING CART`** die Option **`Card`**. Siehe [Abendkassen-POS, Terminals & Bouncer Mode](/de/docs/Events_and_Closing_Room/Door_Tickets_and_Bouncer_Mode).

![Enable Tap to Pay Prompt](./assets/enable-ttp-sheet.png)

## So nimmst du eine Zahlung an (iPhone)

![Tap to Pay Merchant Education Guide](./assets/ttp-merchant-education.png)

1. Stelle deine Bestellung in **`SHOPPING CART`** zusammen und wähle **`Card`**.
2. Halte dem Fan dein iPhone hin. Der Bildschirm zeigt Betrag, Händlername und das Kontaktlos-Symbol an.
3. Bitte den Fan, seine kontaktlose Karte waagerecht oder sein iPhone / seine Apple Watch oben an den **oberen Rand deines iPhones** über das Kontaktlos-Symbol zu halten.
4. Sobald das Häkchen erscheint, ist die Zahlung abgeschlossen!

## So nimmst du eine Zahlung an (Android)

1. Stelle deine Bestellung in **`SHOPPING CART`** zusammen und wähle **`Card`**.
2. Halte dem Fan dein Android-Smartphone hin.
3. Bitte den Fan, seine kontaktlose Karte oder sein Gerät an den **NFC-Bereich auf der Rückseite deines Smartphones** zu halten.
4. Nach der Freigabe wird die Transaktion automatisch abgeschlossen!

### PIN-Eingabe (SCA)
Falls die Bank des Kunden eine PIN verlangt (in Europa häufig üblich), wechselt die Oberfläche automatisch zu einem sicheren PIN-Feld, damit der Fan seine PIN direkt auf dem Display eingeben kann *(erfordert eine kontaktlose Karte mit Online-PIN-Unterstützung)*.

## Transaktionsgebühren {#processing-fees}

Wenn du eine Tap-to-Pay-Zahlung annimmst, wird diese über Stripe Terminal abgewickelt. Für europäische Karten setzen sich die Stripe-Gebühren wie folgt zusammen:

1. **Standard-Transaktionsgebühr (`1.4% + €0.10`):** Stripes reguläre Gebühr pro Transaktion, direkt beim Verkauf abgezogen.
2. **Terminal „Tap on Mobile“-Gebühr (`€0.10`):** Pauschalgebühr pro physischem Tap, die gesammelt und einmal täglich abgerechnet wird.
3. **Radar-Betrugsschutzgebühr (`€0.05`):** Fällt nur bei Online-/manuell eingegebenen Zahlungen an (wie QR Checkout oder eingetippten Karten), nicht bei physischem Tap to Pay.

## Sicherheit & Datenschutz

* **Ende-zu-Ende-verschlüsselt:** Alle kontaktlosen Transaktionen werden über die Hardware-Sicherheitschips von Stripe Terminal / Apple / Google verschlüsselt und verarbeitet.
* **Keine Speicherung von Kartendaten:** Kartennummern werden niemals auf deinem Telefon oder auf BandMath-Servern gespeichert.

## Geräteanforderungen

* **iPhone:** iPhone XS oder neuer mit der aktuellen iOS-Version.
* **Android:** NFC aktiviert, aktive Google Play Services und **Entwickleroptionen (Developer Options) AUSGESCHALTET** in den Android-Einstellungen (Stripe blockiert PIN-/Tap-Sicherheit, solange Entwickleroptionen aktiv sind).

<br />
<small>

[Es gelten die Nutzungsbedingungen.](/de/docs/Terms_of_Service#apple-disclaimers)

</small>
