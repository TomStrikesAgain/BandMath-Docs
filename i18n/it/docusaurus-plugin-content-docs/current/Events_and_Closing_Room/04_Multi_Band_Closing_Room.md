---
sidebar_position: 6
sidebar_label: Closing Room e chiusura conti
---
# La Closing Room multi-band e la chiusura serale

A fine serata, chiudere i conti non dovrebbe richiedere un foglio di calcolo rotto o scontrini scarabocchiati. La **Closing Room** di BandMath (`Event Details` → **`DEAL SHEET`**) collega il **Promoter**, il **Locale**, il **Tour Manager** e ogni **Band** in cartellone in un unico registro di chiusura condiviso e verificato matematicamente.

![Master Deal Sheet del Promoter](./assets/closing-room-deal-sheet.png)

---

## 1. Master Deal Sheet dell'organizzatore vs. Vista privacy della band

Non tutte le parti hanno bisogno di vedere il cachet garantito di un'altra band:
* **Organizer / Master Deal Sheet (Promoter, Locale, Tour Manager):** include un menu a discesa **`SWITCH`** (`Deal sheet 5 of 6`) per passare dal riepilogo Promoter/Locale al deal sheet individuale di qualsiasi band, gestire i cachet garantiti **`$ FLAT FEE`**, controllare nel dettaglio le percentuali merch del locale, spuntare la **`Settlement Checklist (Nightly Closeout)`**, modificare **`Merch Window`**, registrare le voci **`CASHBOX & NIGHTLY CLOSEOUT`** (`+ INCOME`) e inviare i riepiloghi di chiusura.
* **Vista privacy della band:** mostra **`PRIVATE DEAL VIEW • MANAGED BY ...`** con le ripartizioni trasparenti della tua band (`Web Ticket Sales`, `Door Sales`, `Venue Merch Cut`), **`TOTAL DEAL PAYOUT`**, stato della chiusura (**`SETTLED`**) e **`Merch Window`** attiva, mantenendo riservati i compensi privati degli altri artisti.

![Vista privata Deal Sheet della band](./assets/band-deal-sheet.png)

---

## 2. Cachet garantiti, fondo condiviso dello show, donazioni e percentuali merch del locale

Dentro **`DEAL SHEET`**, gli organizzatori combinano in modo pulito quote biglietti, compensi fissi, spese condivise, **Donazioni (Donations)** dei fan e commissioni sul merch:

* **Cachet fissi garantiti e affitto sala (`$ FLAT FEE`):** imposta preset rapidi (`€100`, `€200`, `€300`, `€500` o `Custom`) e specifica se il pagamento è a carico del **Locale** o del **Promoter**.

![Scheda termine Flat Guarantee](./assets/flat-deal-term.png)

* **Costi di produzione condivisi (flusso in 2 passaggi):**
  1. Apri **`BILL & INFO`** → tocca **`+ ADD`** → **`Sound / Crew`** *(fonico, sicurezza o crew di produzione)* per aggiungere il tecnico o membro della crew allo show.
  2. Apri **`DEAL SHEET`** → tocca **`SWITCH`** per selezionare il deal sheet di quel membro della crew → tocca **`FLAT PAY`** *(compenso fisso)* → scegli **`Shared Across Bands`** *(ripartito tra le band)* per dividere il costo di produzione in parti uguali su tutta la lineup (con arrotondamento automatico dei centesimi tramite **[Penny Catcher](/it/docs/Ledger_and_Treasury/The_Penny_Catcher)** e ribilanciamento in tempo reale se una band si unisce a serata iniziata).
* **Fondo condiviso dello show, `EXTRA PAY` e `Donations` (`1/N`, `%`, Fisso):** dividi spese di produzione condivise o entrate condivise — incluse le **`Donations`** (mance in contanti/carta allo show e offerte libere all'ingresso registrate tramite **`+ INCOME`**) — su tutta la lineup con arrotondamento automatico dei centesimi tramite **[Penny Catcher](/it/docs/Ledger_and_Treasury/The_Penny_Catcher)** e ribilanciamento live se una band si unisce a metà serata. Dentro **`DEAL SHEET`**, **`EXTRA PAY`** (oltre alla scorciatoia bar bonus nella scheda artista) apre **`ADD SHOW POT INCOME`** con calcolatore live delle percentuali, cursore e bilanciamento automatico.
* **Scheda Ripartizione Biglietti (`TICKET SPLIT` — `WEB SALES` e `DOOR SALES`):** sempre visibile in **`DEAL SHEET`** subito dopo **`MERCH CUTS`**, **`TICKET SPLIT`** permette di suddividere prevendite online e ingressi alla porta in un solo passaggio:
  * **Schede `WEB SALES` e `DOOR SALES`:** passa tra prevendita online e biglietteria alla porta con conteggio live e totali Net/Gross.
  * **Base di Calcolo (`Net of VAT` / `Gross` + `Deduct Stripe`):** scegli se calcolare le quote al netto o al lordo dell'imposta sui biglietti e se detrarre le commissioni Stripe prima della ripartizione.
  * **`SHOW FORMULA PRESETS`:** **`100% Own Links`** *(Web Sales: ogni partecipante mantiene il 100% dei biglietti venduti tramite il proprio **[link di attribuzione](/it/docs/Events_and_Closing_Room/Online_Ticketing_and_Promoter_Links)**)*, **`Split Evenly`** *(divisione equa)*, **`Pro-Rata by Sales`** *(in proporzione alle vendite dai link, o divisione equa finché non ci sono vendite da link)* e **`Custom`** *(percentuali personalizzate; oltre il 100% il pulsante passa a **`BALANCE`**)*.
  * **`House Remainder` e `✓ APPLY DEALS`:** attiva o disattiva i partecipanti, controlla **`Assigned`** vs. **`House Remainder`** e tocca **`✓ APPLY DEALS`** per applicare i termini su tutti i Deal Sheet.

![Scheda Ticket Split](./assets/ticket-split-sheet.png)
* **Percentuali merch del locale (Hall Fees) e dettagli (`MERCH CUTS`):** Promoter, Locali e Tour Manager hanno tutti la configurazione completa **`MERCH CUTS`** direttamente dentro **`DEAL SHEET`** *(nota: il controllo `MERCH CUTS` si sblocca automaticamente non appena almeno una band con categorie merch si è unita al cartellone)*. Imposta percentuali predefinite o personalizzate (**`10%`**, **`15%`**, **`20%`**, **`25%`**, **`Custom`**), attiva/disattiva **`Net of Tax`** e **`Less Stripe`** e seleziona le singole categorie merch partecipanti per ciascuna band in **`VENUE MERCH CUTS (HALL FEES)`**. BandMath aggrega gli ordini merch POS nella **Merch Window** configurata e verifica totali esatti di articoli/COGS/profitto dentro **`MERCH BREAKDOWN`**.

![Scheda Venue Merch Cuts](./assets/venue-merch-cuts-sheet.png)

![Scheda Event Merch Breakdown](./assets/event-merch-breakdown.png)

---

## 3. Compensazione multi-custode e registrazione a libro mastro

Poiché i biglietti possono essere venduti online da un organizzatore e all'ingresso da più custodi, i Deal Sheet calcolano automaticamente gli importi netti di chiusura: accreditano le quote biglietti e i garantiti, deducendo al tempo stesso i costi di produzione condivisi, le percentuali merch del locale e gli eventuali contanti/carte già incassati all'ingresso da quella parte.

Quando una voce di chiusura viene contrassegnata come saldata:
* **Tracciamento della custodia (`Cash` vs. `Bank Transfer` / pagamento misto):** assegna se gli incassi sono confluiti in **`Band Bank`**, **`Cashbox`** o nelle tasche di un singolo membro attivo della band.
* **Sincronizzazione istantanea del registro della band:** il **Transaction Feed** e le **Standings** della tua band si aggiornano automaticamente (`Show Payout` + `Cashbox` / custodia del membro), eliminando il doppio inserimento dati.

---

## 4. Email di chiusura finale con un tocco

Una volta completata la **`Settlement Checklist`**, il responsabile della chiusura tocca **`Email Final Closing Receipts`** in fondo a **`DEAL SHEET`**:
* BandMath invia via email riepiloghi di chiusura HTML pronti per il commercialista e filtrati per privacy al Locale, al Promoter, al Tour Manager e a ogni Band in cartellone (inclusi gli slot band offline/non collegati dotati di email di contatto).
* Ogni beneficiario esterno (**Venue**, **Promoter**, **Tour Manager**) e ogni **Band** riceve un'intestazione di dettaglio specifica per ruolo (es. `VENUE SETTLEMENT BREAKDOWN — <NAME>`) con gli importi formattati dalla prospettiva positiva (`+`) del destinatario e l'omissione delle righe di spesa condivisa a `€0.00`.
* Se condizioni dell'accordo, voci del fondo show o stati di saldo cambiano dopo l'invio dei riepiloghi, BandMath mostra un **badge di ricevuta di chiusura non aggiornata** che ricorda al responsabile della chiusura di inviare nuovamente le ricevute aggiornate.

:::tip Band internazionali in tour (valuta principale diversa)
Poiché una Closing Room multi-band opera in un'unica valuta condivisa, le band internazionali ospiti che usano una valuta principale diversa restano come **slot offline/non collegati** sul Deal Sheet dell'organizzatore con il loro indirizzo email. Ricevono comunque l'email completa e dettagliata dell'**Event Closing Statement** nella valuta locale dello show e registrano il pagamento convertito nel proprio registro nella loro valuta principale! Consulta **[Tour multivaluta](/docs/Touring_Playbooks/cross-border-touring-one-home-currency#b-foreign-venue-closing-rooms-vs-diy-headline-shows-abroad)**.
:::
