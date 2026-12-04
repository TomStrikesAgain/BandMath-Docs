# Stoisko z merchem i Merch Warehouse

BandMath dostarcza kompletny, gotowy do pracy w trasie ekosystem zarządzania merchem i sprzedaży POS, zbudowany wokół dwóch połączonych przestrzeni: **Merch Warehouse** (wewnątrz menu hamburgerowego **`≡`** w prawym górnym rogu, gdzie zarządzasz wyceną magazynu, dostawami i katalogiem) oraz **Merch Store / Merch Stand** (czwarta zakładka na dolnym pasku nawigacji, w której obsługujesz fanów na koncercie).

## 1. Merch Warehouse (`STOCK`, `ADD STOCK` i `CATALOG`)

Otwórz **`Menu (≡)` → `Merch Warehouse`**, aby zarządzać całym zapleczem merchowym w trzech dedykowanych zakładkach:

* **`STOCK` (Wycena magazynu i alerty braków):** Przeglądaj łączną wartość magazynu (**Stock Value**), potencjalny zysk (**Potential Profit**), łączną liczbę sztuk (**Total Units**), spodziewany zwrot z inwestycji (**ROI**), rozkład typów merchu i rozmiarów (**Merch Type & Size Distributions**) oraz automatyczne rekomendacje (**Recommendations**) oznaczające szybko schodzące pozycje (`Shows until stock alert`). Zobacz pełny [Przewodnik po Merch Warehouse i Analizatorze Magazynu](./04_Inventory_Analyzer.md).
* **`ADD STOCK` (Historyczne wyliczanie kosztu partii):** Ponieważ dotłoczenie winyli lub sitodruk koszulek zmienia cenę między partiami, BandMath zapisuje dokładną cenę jednostkową (**Unit price**) i cenę detaliczną (**Retail price**) każdej dostawy w rozmiarach **`XS`, `S`, `M`, `L`, `XL`, `XXL`** oraz **`N/A`** (dla czapek, plakatów, wlepek czy winyli), dzięki czemu metryki ROI pozostają w 100% historycznie precyzyjne.
* **`CATALOG` (Własne kategorie i wzory):** Twórz nielimitowane typy merchu (**`+ Create Your First Merch Type` / `+ Edit Types`** → **Merch Types** / **Modify Merch Types**), wgrywaj kwadratowe grafiki dla każdego wzoru, zmieniaj nazwy lub przechodź od razu do **`+ STOCK`** przy wybranym produkcie.

## 2. Merch Store (System Point-of-Sale)

Gdy gasną światła na sali i pod stoisko z merchem podchodzi pięćdziesięciu fanów naraz, liczy się szybkość:

* **Dynamiczny koszyk jednym stuknięciem:** Filtruj po kategorii (`T-SHIRT`, `HAT`, `LIGHTER` itd.) lub wyszukuj po nazwie wzoru. **Stuknij dowolny przycisk ceny**, aby dodać wybrany rozmiar do aktywnego koszyka — albo **przytrzymaj dowolny wiersz**, aby błyskawicznie skorygować stan magazynowy prosto ze stoiska.
* **Pływający przycisk koszyka (Floating Cart Badge):** Stuknij niebieski pływający przycisk **Cart** w prawym dolnym rogu, gdy wszystko jest gotowe do rozliczenia fana.
* **Atomowa rezerwacja stanów magazynowych:** W chwili wrzucenia produktu do aktywnego koszyka BandMath rezerwuje tę sztukę, dzięki czemu dwóch członków zespołu obsługujących fanów na dwóch telefonach jednocześnie nigdy nie sprzeda podwójnie ostatniej koszulki M.
* **Płatność kartą (`Tap to Pay`), gotówką (`Cash`) i `Pay by QR Code`:** Przyjmuj płatności przez [Tap to Pay na iPhone i Androida](../Accept_Payments/01_Tap_to_Pay.md), [Kody QR Stripe](../Accept_Payments/02_Stripe_QR_Codes.md) (idealne na trasy zagraniczne) lub [Fizyczną gotówkę](../Accept_Payments/03_Accepting_Cash.md) z jawnym wskazaniem opiekuna gotówki (`Cashbox` lub konkretny członek zespołu).
* **Zakupy członków po kosztach, napiwki i rabaty:** Przełączaj między ceną detaliczną (**Retail**) a kosztem zakupu (**At Cost**) przy zakupach członków zespołu, wpisuj własne rabaty (**Discount**) lub dopisuj napiwki od fanów (**Tips**) przy kasie.
* **Paragony e-mail dla klientów (`Resend Customer Receipt`):** Zbieraj adresy e-mail klientów przy kasie (wraz z opcjonalną zgodą **Join Mailing List**) albo wyślij paragon ponownie później bezpośrednio ze strony **Transaction Detail** danego zamówienia merchowego.

![POS Checkout Cart](./assets/pos-checkout-cart.png)

## 3. Przypisywanie gotówkowej i kartowej sprzedaży merchu do koncertu (Event Merch Windows)

**Nie** musisz ręcznie przypinać każdej sprzedaży merchu do wydarzenia: każda sprzedaż gotówkowa (**Cash**) lub kartowa (**Card**) nabita w **Merch Store** (z opieką nad gotówką przypisaną do **`Cashbox`** lub członka zespołu) w trakcie koncertowego **Merch Sales Time Window** (domyślnie `Evening (3 PM – 4 AM)`, z możliwością wyboru gotowych presetów takich jak `Show Day (12 AM – 4 AM)`, `Full Day (24h)` i `Weekend Festival (48h)`) jest automatycznie łączona i przypisywana do tego koncertu w [Multi-Band Closing Room](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md) — gotowa do wyliczenia prowizji klubu netto (po podatku i prowizji Stripe) bez ręcznego zliczania w arkuszach.
