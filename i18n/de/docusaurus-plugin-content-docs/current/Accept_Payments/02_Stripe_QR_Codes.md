# Stripe QR Codes (`Pay by QR Code`)

Der **Stripe QR Code Checkout** von BandMath bietet eine schnelle, zuverlässige Möglichkeit, Karten-, Apple-Pay- und Google-Pay-Zahlungen direkt über das Smartphone des Fans anzunehmen – ganz ohne NFC-Kartenleser. Außerdem ist dies der erforderliche Karten-Workflow für **[Multi-Currency Touring](../Advanced_Workflows/02_Multi_Currency_Touring.md)**, wenn deine Band außerhalb ihres Heimatlandes spielt, da Tap to Pay auf das Heimatland deines Stripe-Kontos beschränkt ist.

## So funktioniert's

Wenn du eine Merch-Bestellung oder ein Abendkassen-Ticket in **`SHOPPING CART`** abrechnest:
1. Stelle die Bestellung im **Merch Store** (oder **Door Ticket POS**) zusammen und öffne **`SHOPPING CART`**.
2. Tippe direkt unter den Zahlungsarten **`Card`** und **`Cash`** auf den Button **`Pay by QR Code`**.
3. BandMath erzeugt sofort einen eindeutigen, 30 Minuten gültigen Checkout-QR-Code direkt auf deinem Bildschirm.
4. Der Fan scannt den QR-Code mit der Smartphone-Kamera und schließt die Zahlung im Stripe Hosted Checkout per **Apple Pay**, **Google Pay** oder Karteneingabe ab.

![Pay by QR Code in Shopping Cart](./assets/pos-checkout-cart.png)

## Echtzeit-Abgleich & Bestätigung

Die BandMath-App wartet auf Live-Webhook-Bestätigungen von Stripe:
* Sobald der Fan auf seinem Handy bezahlt hat, schließt BandMath automatisch das QR-Fenster, bucht den Bestand ab (bzw. checkt die Tickets ein / stellt sie aus), schreibt die Beträge **`Band Bank`** und **`VAT RES.`** gut und öffnet die Belegansicht.

### Zahlungsstatus prüfen (Fallback)

In Kellerräumen oder Clubs mit schwachem WLAN kann die Live-Benachrichtigung gelegentlich hinter der Bestätigung auf dem Handy des Fans zurückbleiben. Wenn dir der Fan einen abgeschlossenen Zahlungsbildschirm zeigt, tippe im QR-Fenster einfach auf **Check Payment Status**, um den Bestellstatus direkt abzurufen.

## Eine Bestellung abbrechen

Wenn ein Fan es sich anders überlegt oder vor dem Bezahlen die Schlange verlässt, schließe das QR-Code-Fenster. BandMath ruft sofort die Stripe-API auf, um **diese Checkout-Sitzung ausdrücklich ungültig zu machen**, damit der Fan später keinen abgelaufenen oder verworfenen QR-Link mehr bezahlen kann.
