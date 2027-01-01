# Kody QR Stripe (`Pay by QR Code`)

**Stripe QR Code Checkout** w BandMath to szybki i niezawodny sposób przyjmowania płatności kartą, Apple Pay i Google Pay na własnym telefonie fana — bez konieczności posiadania sprzętu z NFC. Jest to również obowiązkowy sposób przyjmowania kart podczas [Tras wielowalutowych](/docs/Touring_Playbooks/cross-border-touring-one-home-currency), gdy Twój zespół gra poza krajem rejestracji konta, ponieważ Tap to Pay działa wyłącznie w kraju Twojego banku Stripe.

## Jak to działa

Podczas nabijania zamówienia merchowego lub biletu na bramce w **`SHOPPING CART`**:
1. Zbuduj zamówienie w **Merch Store** (lub **Door Ticket POS**) i otwórz **`SHOPPING CART`**.
2. Stuknij przycisk **`Pay by QR Code`** tuż poniżej metod płatności **`Card`** i **`Cash`**.
3. BandMath wygeneruje bezpośrednio na Twoim ekranie unikalny kod QR płatności ważny przez 30 minut (wraz z opcją **`Copy Payment Link`**, jeśli chcesz wysłać fanowi link do płatności SMS-em lub w wiadomości).
4. Fan skanuje kod QR aparatem swojego smartfona (lub otwiera skopiowany link) i opłaca zamówienie na stronie Stripe Hosted Checkout za pomocą **Apple Pay**, **Google Pay** lub wpisania danych karty.

![Pay by QR Code in Shopping Cart](./assets/pos-checkout-cart.png)

## Synchronizacja w czasie rzeczywistym i realizacja zamówienia

Aplikacja BandMath nasłuchuje potwierdzeń z webhooków Stripe na żywo:
* Gdy tylko fan sfinalizuje płatność na swoim telefonie, BandMath automatycznie zamyka okno z kodem QR, zdejmuje pozycje ze stanu magazynu (lub wystawia/odbija bilety), uznaje **`Band Bank`** oraz **`VAT RES.`** i otwiera **automatyczne okno wysyłki paragonu e-mail**, abyś mógł od razu wysłać potwierdzenie.

### Ręczne sprawdzenie statusu płatności (zapasowe)

W podziemnych klubach lub piwnicach ze słabym zasięgiem Wi-Fi zdarzenie socketowe na żywo może czasem dotrzeć z opóźnieniem względem ekranu potwierdzenia u fana. Jeśli fan pokazuje Ci ekran opłaconej transakcji, wystarczy stuknąć **Check Payment Status** w oknie QR, aby pobrać status zamówienia bezpośrednio z API—po potwierdzeniu BandMath zamyka sprzedaż i otwiera **automatyczne okno wysyłki paragonu e-mail**.

## Anulowanie zamówienia

Jeśli fan zmieni zdanie lub odejdzie od stoiska przed zapłatą, zamknij okno z kodem QR. BandMath natychmiast wywoła API Stripe, aby **wyraźnie unieważnić tę sesję płatności**, dzięki czemu nikt nie opłaci porzuconego lub przeterminowanego linku QR po odejściu od stolika.
