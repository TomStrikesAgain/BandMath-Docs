---
sidebar_position: 4
sidebar_label: Bilety online i linki promocyjne
---
# Bilety online, blokada po 1. sprzedaży i linki atrybucyjne

Na trasach DIY i niezależnych osoba zakładająca wydarzenie w kalendarzu nie zawsze jest podmiotem przetwarzającym przedsprzedaż biletów online. Czasem przedsprzedaż prowadzi **Promoter**, czasem kasę obsługuje **Venue (Klub)**, a przy lokalnym koncercie sprzedaż biletów bierze na siebie **Headliner**.

BandMath obsługuje każdy z tych scenariuszy czysto i bez tarcia dzięki **3-stanowemu przejęciu biletów online (3-State Online Ticketing Claim)**, panelowi **Tickets Dashboard** na żywo oraz **ulotkom QR z atrybucją**.

![Fan Ticketing WebCheckout](./assets/fan-ticketing-checkout.png)

---

## 1. 3-stanowe przejęcie biletów online i blokada pierwszej sprzedaży (`🔒`)

Każde wydarzenie z pulami biletowymi przechodzi w zakładce **`TICKETS`** przez trzy stany:

### Stan 1: Nieprzejęte (darmowa konfiguracja)
Dowolna darmowa przestrzeń **Band**, **Promoter**, **Venue** lub **Tour Manager** może utworzyć wydarzenie oraz ustawić pule biletów, ceny, limity pojemności i [Stawkę podatku od biletów koncertowych](/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe) zanim zostanie przypisany sprzedawca biletów.

### Stan 2: Przejęte i zmienne (`0` sprzedanych biletów)
Każdy podpięty uczestnik posiadający aktywną subskrypcję Merchant i połączone konto Stripe — **Promoter**, **Venue**, **Tour Manager** lub **Band** — może przejąć sprzedaż biletów online, dopóki sprzedano **`0` biletów**. Dopóki nie sprzedano ani jednego biletu, własność sprzedaży nadal można przekazać innemu uczestnikowi.

### Stan 3: Trwale zablokowane po Bilecie #1 (`🔒`)
W chwili sprzedaży **pierwszego biletu online** BandMath blokuje obsługę biletów online (znaczek `ONLINE TICKETING LOCKED` na górze zakładki **`TICKETS`**):
* Sprzedawcy biletów online **nie można już zmienić** w trakcie kampanii, dzięki czemu wszystkie prowizje Stripe, odpisy VAT i wpływy z przedsprzedaży uzgadniają się w ramach jednego podmiotu rozliczeniowego (Merchant of Record).

![Event Tickets Dashboard](./assets/event-tickets-tab.png)

### Pule biletów, podział Web vs. Door i raporty zmianowe
W **`Event Details` → `TICKETS`** możesz na żywo śledzić liczby dla **`WEB SALES`**, **`DOOR SALES`** oraz **`CHECK-IN`** (`Scanned / Total`), sprawdzać **`TICKET TIERS & NET REVENUE`** (`DETAILS` → **`TICKET BREAKDOWN`** pokazujący porównanie gotówki/karty na bramce z wpływem Web netto po podatku i Stripe), a także stuknąć **`SHIFT REPORTS`**, aby skontrolować zrzuty gotówki z kasy biletowej.

![Event Ticket Breakdown Sheet](./assets/event-ticket-breakdown.png)

---

## 2. Linki atrybucyjne per zespół (`Share Ticket Link`)

Gdy na jednym koncercie grają cztery zespoły z promoterem, wszyscy chcą przejrzystych liczb z przedsprzedaży: **„Ile biletów w przedsprzedaży przyciągnął faktycznie każdy zespół?”**

![Share Ticket Link Sheet](./assets/share-ticket-link.png)

1. Stuknij **`Share`** na wydarzeniu, aby otworzyć arkusz **`Share Ticket Link`**.
2. Wybierz **`ATTRIBUTION LINK TARGET`** (`My Link`, albo wygeneruj link w imieniu podpiętego **Promotera**, **Tour Managera** lub **Klubu (Venue)**).
3. Stuknij **`Copy Link`**, **`Share Black QR Code`** *(ciemny kod na jasne plakaty)* lub **`Share White QR Code`** *(biały kod z przezroczystym tłem na ciemne grafiki koncertowe)*!
4. Każda sprzedaż zrealizowana przez ten link zalicza się bezpośrednio na konto właściwej strony w sekcji **`WEB TICKET LINK ATTRIBUTION`** w zakładce **`TICKETS`** — bez potrzeby dublowania pul biletowych.
5. Te liczby sprzedaży z linków zasilają bezpośrednio presety **`100% Own Links`** i **`Pro-Rata by Sales`** w **`DEAL SHEET` → `TICKET SPLIT`** w **[Closing Room i rozliczenie](/pl/docs/Events_and_Closing_Room/Multi_Band_Closing_Room)**.

![Arkusz Ticket Split](./assets/ticket-split-sheet.png)

---

## 3. Ranking poleceń `TOP SHARES` i polecenia fanów

Obok atrybucji zespołów i promoterów, kupujący i aktywni fani z promocji ulicznej, którzy udostępniają swój własny link polecający z WebCheckout, pną się w tabeli **`TOP SHARES`** na żywo w zakładce **`TICKETS`** — dzięki czemu organizatorzy mogą nagradzać najlepszych promotorów darmowym merchem lub awansem na listę gości.
