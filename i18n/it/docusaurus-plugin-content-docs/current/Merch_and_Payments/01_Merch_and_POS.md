# Magazzino Merch e Banco Merch (Merch Warehouse & Merch Stand)

BandMath offre un ecosistema completo di gestione del merchandising e Punto Vendita (POS) pensato per il tour, costruito attorno a due spazi collegati: il **Merch Warehouse** (nel menu ad hamburger in alto a destra **`≡`**, dove crei il catalogo, aggiungi i lotti di stock e monitori il valore dell'inventario in tempo reale) e il **Merch Store / Merch Stand** (quarta scheda della barra di navigazione inferiore, dove batti gli scontrini ai fan durante il concerto).

## 1. `CATALOG` (Creazione di Categorie e Articoli Merch)

Apri **`Menu (≡)` → `Merch Warehouse` → `CATALOG`** per impostare la linea di merchandising del tour:

* **Categorie Personalizzate Illimitate:** Crea tutti i tipi di merch che vuoi (**`+ Create Your First Merch Type`** quando è vuoto, oppure **`+ Edit Types`** → **Merch Types** / **Modify Merch Types**) per t-shirt, vinili, poster, cappellini, adesivi e altro ancora.
* **Prima i Dettagli dell'Articolo, Prezzi per Lotto:** Usa **`Create Item`** per definire i dettagli dell'articolo (nome, categoria, taglie e grafica quadrata opzionale). I prezzi vengono volutamente omessi qui perché **il prezzo al pubblico e il costo unitario medio ponderato si inseriscono durante `+ STOCK`**.
* **Accesso Rapido al Riassortimento:** Tocca **`+ STOCK`** direttamente da qualsiasi articolo in catalogo ogni volta che arriva una nuova ristampa.

![Catalogo Merch Warehouse](./assets/merch-warehouse-catalog.png)

## 2. `ADD STOCK` (Quantità dei Lotti, Prezzo al Pubblico e Costo Unitario Medio Ponderato)

Poiché stampare vinili o serigrafare magliette cambia costo tra una ristampa e l'altra, BandMath traccia lo storico dei costi per lotto nella scheda **`ADD STOCK`**:

* **Calcolo Esatto per Lotto:** Inserisci le quantità per **`XS`, `S`, `M`, `L`, `XL`, `XXL`** e **`N/A`** (per cappellini, poster, adesivi o vinili), insieme al **Retail price** (prezzo di vendita) e al **costo unitario medio ponderato** (`Unit price`) del lotto.
* **ROI Storicamente Accurato:** Ogni lotto aggiorna in modo pulito la tua base di costo, mantenendo al 100% precisi i valori di **Stock Value**, **Potential Profit** e **ROI** attraverso più ristampe.

![Aggiunta Stock Merch Warehouse](./assets/merch-warehouse-add-stock.png)

## 3. `Merch Stand` (`Merch Store` — Vendere ai Fan al Concerto)

Quando si accendono le luci in sala e cinquanta fan si precipitano al banco merch contemporaneamente, passa alla quarta scheda (**`Merch Store`**) nella barra di navigazione inferiore:

* **Carrello Dinamico a Tocco Singolo:** Filtra per categoria (`T-SHIRT`, `HAT`, `LIGHTER`, ecc.) o cerca per nome del design. **Tocca qualsiasi pulsante del prezzo** per aggiungere quella taglia al carrello attivo, oppure **tieni premuta qualsiasi riga** per regolare lo stock direttamente dal banco.
* **Pulsante Carrello Fluttuante:** Tocca il pulsante blu fluttuante **Cart** nell'angolo in basso a destra quando sei pronto a completare la vendita.
* **Prenotazione Atomica dell'Inventario:** Nell'istante in cui un articolo entra in un carrello attivo, BandMath riserva quella quantità in magazzino, così due membri della band che vendono da telefoni diversi non potranno mai vendere due volte l'ultima maglietta M.

![Dashboard Merch Stand](./assets/merch-stand-dashboard.png)

## 4. `POS Checkout Cart` (Tap to Pay, Contanti, QR Code, Al Costo, Mance e Ricevute)

Nel carrello di cassa gestisci ogni vendita in modo ordinato e senza fogli di calcolo:

* **Pagamenti con Carta (`Tap to Pay`), Contanti e `Pay by QR Code`:** Accetta [Tap to Pay su iPhone e Android](/it/docs/Merch_and_Payments/Tap_to_Pay), [QR Code Stripe](/it/docs/Merch_and_Payments/Stripe_QR_Codes) (ideali per i tour internazionali—con **`Copy Payment Link`** per condividere direttamente il link Stripe Checkout e **`Check Payment Status`** per confermare il pagamento e aprire la **finestra automatica di invio ricevuta email**) o [Contanti](/it/docs/Merch_and_Payments/Accepting_Cash) con selezione esplicita della custodia (`Cashbox` o membro della band).
* **Acquisti dei Membri al Costo, Mance e Sconti:** Passa tra **Retail** e **At Cost** per gli acquisti dei membri della band, inserisci importi personalizzati per **Discount** o registra facilmente le **Tips** (mance) dei fan al checkout.
* **Ricevute Email per i Clienti (`Resend Customer Receipt`):** Raccogli l'email del cliente (con opzione **Join Mailing List**) in fase di pagamento, oppure reinvia la ricevuta in seguito direttamente dalla pagina **Transaction Detail** dell'ordine merch.

![Carrello Checkout POS](./assets/pos-checkout-cart.png)

## 5. `STOCK` (Valore Inventario in Tempo Reale, Profitto Potenziale, ROI e Consigli di Riassortimento)

Tornando in **`Menu (≡)` → `Merch Warehouse` → `STOCK`**, BandMath funge da analizzatore di inventario in tempo reale, calcolando il peso finanziario, il potenziale di profitto e l'urgenza di riassortimento delle tue casse di merch:

* **Indicatori Chiave (`INVENTORY SUMMARY`):**
  * **Valore Stock (`STOCK VALUE`):** Il costo totale all'ingrosso che hai pagato per produrre o stampare le unità attualmente disponibili.
  * **Profitto Potenziale (`POT. PROFIT`):** Il profitto netto totale che realizzerai una volta venduto ogni articolo attualmente in stock al prezzo al pubblico impostato.
  * **Unità Totali (`TOTAL UNITS`):** Il totale delle unità fisiche in magazzino tra tutte le categorie e taglie.
  * **Ritorno sull'Investimento (`ROI`):** Il ritorno atteso sul capitale basato sul costo attuale rispetto al prezzo al pubblico (es. `112,6%` significa che ogni `€100` in stock genera `€112,60` di profitto oltre al recupero del costo).
* **Distribuzione per Tipo e Taglia:** Visualizza le unità totali per tipologia di prodotto (es. `T-shirt: 173 · Lighter: 19 · Hat: 4`) e i conteggi aggregati di abbigliamento per taglia (`XS`, `S`, `M`, `L`, `XL`, `XXL`) per individuare subito eventuali taglie M o L mancanti prima di caricare il furgone.
* **Avvisi di Scorte in Esaurimento:** Il pannello **`Recommendations`** monitora la velocità di vendita negli ultimi concerti e segnala gli articoli più richiesti a rischio esaurimento (es. *"Ti restano solo 4 pezzi. Li finirai in 1 concerto!"*). Regola la soglia **`Shows until stock alert`** direttamente nella scheda in base ai tempi di consegna del tuo stampatore.

![Vista Stock Merch Warehouse](./assets/merch-warehouse-stock.png)

## 6. `UPDATE INVENTORY DETAILS` (Modifiche in Tour) e Finestre Merch Evento

* **Dettaglio per Design e Modifiche Rapide:** La parte inferiore di **`STOCK`** elenca ogni design attivo e variante di taglia con conteggio esatto delle unità, prezzo al pubblico e valore totale al dettaglio per riga. Se trovi una maglietta in più in una scatola o devi aggiornare un prezzo a metà tour, **tocca qualsiasi riga** per aprire la scheda **`UPDATE INVENTORY DETAILS`** e modificare subito **Quantity**, **Retail Price** o **Unit Cost** (`SAVE UPDATES`).
* **Finestre Merch Evento Automatiche:** Non devi abbinare manualmente ogni singola vendita di merch a un evento: ogni vendita in **Contanti** o con **Carta** registrata nel **Merch Store** (con custodia contanti assegnata a **`Cashbox`** o a un membro della band) durante la **Merch Sales Time Window** di uno show (impostata di default su `Evening (3 PM – 4 AM)`, o personalizzabile con preset come `Show Day (12 AM – 4 AM)`, `Full Day (24h)` e `Weekend Festival (48h)`) viene collegata e attribuita automaticamente a quel concerto nella [Multi-Band Closing Room](/it/docs/Events_and_Closing_Room/Multi_Band_Closing_Room), pronta per il calcolo della percentuale del locale al netto di tasse e commissioni Stripe senza conteggi manuali.

![Scheda Aggiorna Dettagli Inventario](./assets/merch-update-qty.png)
