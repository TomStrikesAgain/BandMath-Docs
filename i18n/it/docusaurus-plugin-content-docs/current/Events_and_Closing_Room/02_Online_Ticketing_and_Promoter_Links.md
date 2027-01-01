---
sidebar_position: 4
sidebar_label: Biglietteria online e link promo
---
# Biglietteria online, blocco alla prima vendita e link di attribuzione promoter

Nei tour indipendenti e DIY, chi crea l'evento sul calendario non è sempre il merchant che elabora le prevendite online dei biglietti. A volte è il **Promoter** a gestire le prevendite, altre volte il **Locale** gestisce la cassa, e altre volte ancora è l'**Headliner** a occuparsi della biglietteria per una serata locale.

BandMath gestisce tutte queste situazioni in modo pulito grazie alla **rivendicazione a 3 stati della biglietteria online**, alla dashboard live **Tickets** e ai **flyer QR di attribuzione**.

![WebCheckout biglietteria fan](./assets/fan-ticketing-checkout.png)

---

## 1. Rivendicazione a 3 stati della biglietteria online e blocco alla prima vendita (`🔒`)

Ogni evento con fasce di biglietti attraversa tre stati nella scheda **`TICKETS`**:

### Stato 1: Non rivendicata (configurazione gratuita)
Qualsiasi workspace gratuito **Band**, **Promoter**, **Venue** o **Tour Manager** può creare un evento e impostare fasce di biglietti, prezzi, capienze e l'[aliquota fiscale dei biglietti dell'evento](/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe) prima che venga assegnato un merchant per la biglietteria. Finché la biglietteria online non è rivendicata, le vendite di biglietti in **Contanti (Cash)** all'ingresso restano attive qui sotto, mentre le prevendite online e i pagamenti con carta richiedono Stripe Connect.

### Stato 2: Rivendicata e trasferibile (`0` biglietti venduti)
Solo l'**Organizzatore dell'evento (Box Office)** con un abbonamento Merchant attivo e un account Stripe collegato — **Promoter**, **Venue**, **Tour Manager** o **Band** — può toccare **`CLAIM TICKETING`** mentre sono stati venduti **`0` biglietti**. Finché risultano zero biglietti venduti, la titolarità può comunque essere riassegnata (`SWITCH TO ME`).

### Stato 3: Bloccata in modo permanente al biglietto n. 1 (`🔒`)
Nell'istante in cui viene venduto il **primo biglietto online**, BandMath blocca la biglietteria online (badge `ONLINE TICKETING LOCKED` in cima alla scheda **`TICKETS`**):
* Il merchant della biglietteria online **non può più essere sostituito** a campagna in corso, garantendo che tutte le commissioni di elaborazione Stripe, gli accantonamenti IVA e gli incassi delle prevendite quadrino all'interno di un unico Merchant of Record.

![Dashboard biglietti evento](./assets/event-tickets-tab.png)

### Fasce di biglietti, dettaglio Web vs. Ingresso e report turno
In **`Event Details` → `TICKETS`**, puoi monitorare i conteggi in tempo reale su **`WEB SALES`**, **`DOOR SALES`** e **`CHECK-IN`** (`Scanned / Total`), consultare **`TICKET TIERS & NET REVENUE`** (`DETAILS` → **`TICKET BREAKDOWN`** con il confronto tra Contanti/Carta all'ingresso e Web al netto di tasse e Stripe) oppure toccare **`SHIFT REPORTS`** per verificare i versamenti di cassa del botteghino.

![Dettaglio biglietti evento](./assets/event-ticket-breakdown.png)

---

## 2. Link di attribuzione promoter per singola band (`Share Ticket Link`)

Quando quattro band e un promoter condividono un cartellone, tutti vogliono numeri trasparenti sulle prevendite: **"Quanti biglietti in prevendita ha portato davvero ogni artista?"**

![Scheda Share Ticket Link](./assets/share-ticket-link.png)

1. Prima collega Stripe e rivendica la biglietteria online (`CLAIM TICKETING`) — **`Share Ticket Link` è protetto dalla rivendicazione della biglietteria online** così i fan non finiscono mai su un link di checkout non configurato.
2. Tocca **`Share`** sull'evento per aprire la scheda **`Share Ticket Link`**.
3. Scegli il tuo **`ATTRIBUTION LINK TARGET`** (`My Link`, oppure genera un link per conto del **Promoter**, **Tour Manager** o **Locale** collegato).
4. Tocca **`Copy Link`**, **`Share Black QR Code`** *(inchiostro scuro per poster chiari/luminosi)* oppure **`Share White QR Code`** *(inchiostro bianco con sfondo trasparente per flyer scuri)*!
5. Ogni vendita completata tramite quel link accredita direttamente la parte corrispondente sotto **`WEB TICKET LINK ATTRIBUTION`** nella scheda **`TICKETS`**, senza bisogno di duplicare le fasce di biglietti. La pagina ospitata di checkout per i fan **`tix.itsbandmath.com`** mostra inoltre automaticamente il logo caricato dall'organizzatore nell'intestazione sopra il piè di pagina **`BandMath Ticketing`**.
6. Questi conteggi delle vendite per link alimentano anche i preset **`100% Own Links`** e **`Pro-Rata by Sales`** dentro **`DEAL SHEET` → `TICKET SPLIT`** in **[Closing Room e chiusura conti](/it/docs/Events_and_Closing_Room/Multi_Band_Closing_Room)**.

![Scheda Ticket Split](./assets/ticket-split-sheet.png)

---

## 3. Classifica Top Shares e referral dei fan

Oltre all'attribuzione di band e promoter, gli acquirenti e i promoter dello street team che condividono il proprio pass referral di WebCheckout scalano in tempo reale la classifica **`TOP SHARES`** direttamente nella scheda **`TICKETS`**: così gli organizzatori possono premiare i fan più attivi con upgrade in lista ospiti o merch gratuito al banchetto.
