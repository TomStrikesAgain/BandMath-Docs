---
sidebar_position: 5
sidebar_label: Terminali ingresso, versamenti cassa e Bouncer Mode
---
# POS biglietti all'ingresso, casse del botteghino e Bouncer Mode

Quando si aprono le porte di un club o di un festival, il pubblico senza prevendita acquista i **biglietti all'ingresso (Door Tickets)** mentre chi ha già comprato online fa scansionare il proprio **biglietto QR**. BandMath offre a promoter, locali, tour manager e band un flusso completo multi-telefono per botteghino e controllo accessi, senza esporre i registri contabili di back-office.

---

## 1. POS biglietti all'ingresso multi-custode (`+ SELL` e `ADD TICKET`)

Durante uno show dal vivo, l'organizzatore che ha gestito le prevendite online non è sempre la stessa persona che incassa contanti o carte all'ingresso. Qualsiasi partecipante autorizzato allo show può battere gli ingressi sul posto direttamente sul proprio Merchant Account o Cashbox collegato:

### Passaggio 1: Apri la scheda `TICKETS` dell'evento e tocca `+ SELL`
Apri lo show di oggi dal tuo Terminale Ingresso abbinato o dal telefono dell'organizzatore, passa alla scheda **`TICKETS`** e tocca **`+ SELL`** su qualsiasi fascia di biglietti.

![Fasce biglietti POS ingresso (+ SELL)](./assets/terminal-event-tickets.png)

### Passaggio 2: Scegli quantità e check-in immediato (`ADD TICKET`)
Scegli la quantità e decidi se registrare subito l'ingresso del fan alla porta (**`Check in immediately (Walk-up door entry)`**) oppure lasciare la casella deselezionata per una **vendita anticipata di persona** *(che invia via email un biglietto QR attivo e non ancora scansionato per la sera dello show)*.

![Scheda aggiungi biglietto ingresso](./assets/door-add-ticket.png)

### Passaggio 3: Incassa il pagamento (`SHOPPING CART`)
Apri **`SHOPPING CART`** e incassa tramite **`Card`** (**Tap to Pay**), **`Cash`** o **`Pay by QR Code`**. In [The Closing Room](/it/docs/Events_and_Closing_Room/Multi_Band_Closing_Room), BandMath separa `Web Sales Net` da `Door Sales Net` per singolo custode e compensa automaticamente i contanti incassati all'ingresso rispetto ai pagamenti finali.

![Carrello POS biglietti ingresso](./assets/door-pos-cart.png)

### Passaggio 4: Invia i biglietti QR o la ricevuta via email
Se il fan riceve il pass QR via email, raccogli il suo indirizzo in **`Sold! Send QR Tickets`** (con opzione GDPR **`Join Mailing List`**) — oppure, per gli ingressi immediati alla porta (`Check in immediately`), raccogli l'email o tocca **`Skip Receipt`** in **`Sold! Email Receipt?`** per far scorrere rapidamente la fila nei momenti di punta!

![Sold! Send QR Tickets](./assets/email-qr-tickets.png)

![Sold! Email Receipt con opzione Skip](./assets/email-receipt-skip.png)

---

## 2. Staff e casse del botteghino (`6-Character Till Codes` e abbinamento terminali QR)

Le sale affollate e i festival utilizzano più telefoni contemporaneamente all'ingresso. Nel tuo workspace Promoter, Venue o Tour Manager, apri la 3ª scheda in basso — **`Staff & Box Office Tills`** — per gestire ogni operatore all'ingresso:

![Hub Staff e casse botteghino](./assets/promoter-staff-tills.png)

* **Abbina e rinomina dispositivi dedicati ingresso / sicurezza (`PAIR AS DOOR / BOUNCER TERMINAL`):** i nuovi terminali ricevono automaticamente nomi univoci incrementali (es. `Door 1`, `Door 2`), e puoi toccare l'icona matita **`Rename Terminal`** su qualsiasi riga in **`Staff & Box Office Tills`** per etichettarlo chiaramente (es. `Main Gate Scanner` o `VIP Door`). Tocca **`QR / RE-PAIR`** su una riga **`HARDWARE TERMINAL`** per mostrare il codice QR monouso e il **codice di abbinamento terminale a 6 caratteri**. Sulla schermata di login del telefono all'ingresso, tocca **`PAIR AS DOOR / BOUNCER TERMINAL`** e **scansiona il codice QR** oppure **digita direttamente il codice a 6 caratteri**, associando subito il dispositivo al tuo account merchant senza inserire alcuna password da amministratore.
* **Collega un account staff personale (`JOIN ORGANIZATION WITH TILL CODE`):** gli addetti all'ingresso che hanno già un proprio login BandMath possono aprire **`Settings` → `USER SETTINGS`** e inserire un **Till Code a 6 caratteri** sotto **`JOIN ORGANIZATION WITH TILL CODE`** per operare con permessi limitati da **`DOOR & BOX OFFICE STAFF`**.

![Scheda abbinamento QR terminale](./assets/terminal-qr-pairing-sheet.png)

---

## 3. Fondi cassa attivi e report di turno evento (`SHIFT REPORTS`)

Ogni turno al botteghino traccia in modo indipendente il proprio fondo cassa iniziale, le vendite con carta e le vendite in contanti, così le serate con più operatori quadrano senza errori:

* **Tocca `CHECK OUT TERMINAL & START SHIFT` sul dispositivo all'ingresso:** prima di scansionare o vendere biglietti sul posto, l'operatore inserisce il proprio nome e l'eventuale fondo cassa iniziale per i resti in **`STANDBY / READY FOR SHIFT`** per aprire il proprio turno tracciato.
* **Visualizzare totali live del turno, flusso ingressi e chiusura turno (`SHIFT REPORTS` vs. Terminale ingresso):** i **Terminali ingresso** abbinati restano limitati a vendita biglietti e scansione QR (non mostrano il pulsante admin `SHIFT REPORTS` dell'organizzatore). Gli organizzatori controllano in qualsiasi momento incassi lordi in contanti, vendite con carta e turni attivi/chiusi da **`Event Details` → `TICKETS` → `SHIFT REPORTS`** oppure da **`Staff & Box Office Tills` → `CHECK IN / CASH DROP`**. Il report include un riepilogo **`LIVE DOOR THROUGHPUT (15M)`** che mostra le scansioni di ogni terminale negli ultimi 15 minuti (`scans/min` + scansioni totali) e gli ordini/vendite all'ingresso negli ultimi 15 minuti, ordina i terminali **`ACTIVE SHIFT`** sopra i turni **`CLOSED`** e traccia `Tickets Scanned`, `Card / Tap to Pay Sales`, `Starting Cash Float`, `Cash Tickets / Orders Sold`, `Expected Total in Pouch`, `Expected Net Cash Drop` e **`Actual Cash Dropped`** con indicatori automatici **`EXACT MATCH`** o segnalazioni di discrepanza.

![Schermata apertura turno terminale](./assets/terminal-shift-checkout.png)

![Scheda report turno terminale](./assets/end-shift-cash-drop-modal.png)

---

## 4. Bouncer Mode, Lista Ospiti e blocco di sicurezza "Hand-Off"

### Scansione QR in tempo reale e controllo data show errata
Apri **Bouncer Mode** e attiva il **Bouncer Safety Lock** prima di consegnare il dispositivo a un addetto all'ingresso o a un volontario:

![Scanner Bouncer Mode attivo](./assets/bouncer-scanner-live.png)

* **Validazione QR istantanea e avviso show errato:** convalida i pass degli acquirenti all'istante con feedback aptico e attiva un inequivocabile avviso **Wrong Show Date** se un fan scansiona un pass valido per un'altra serata di una rassegna su più giorni.
* **Uscita protetta da biometria / codice:** qualsiasi tentativo di uscire dalla Bouncer Mode verso `Standings`, `Ledger` o `Settings` richiede l'autenticazione del dispositivo (Face ID, Touch ID o codice).

![Avviso Wrong Show Date in Bouncer Mode](./assets/bouncer-wrong-show-date.png)

### Check-in live dalla Lista Ospiti e annullamento biglietti contanti (`Guest List`)
Da **`Event Details` → `TICKETS`** (scorri fino in fondo) o dalla modalità ingresso, apri **`Guest List`** per vedere l'avanzamento dei check-in in tempo reale (`116 / 191 checked in`), controllare le email degli acquirenti e il numero di biglietti (`1 Ticket`, `Scanned`, `All Scanned`), ammettere manualmente i partecipanti con il telefono scarico oppure **annullare/rimborsare ordini errati di biglietti pagati in contanti all'ingresso** così i conteggi e il calcolo del versamento cassa restano esatti.

![Scheda Lista Ospiti evento](./assets/guest-list-sheet.png)

### Bloccare anche lo swipe Home: Blocco app su Android e Accesso guidato su iOS

Il **Bouncer Safety Lock** di BandMath impedisce allo staff all'ingresso di cambiare scheda dentro BandMath. Abbinalo al blocco chiosco del sistema operativo del telefono per bloccare anche lo **swipe Home / Selettore app**:

#### Su Android (Blocco app / App Pinning)
1. **Configurazione iniziale (una sola volta):** apri **Impostazioni** Android → **Sicurezza e privacy** (o **Sicurezza**) → **Altre impostazioni di sicurezza** (o **Avanzate**) → **Blocco app** *(chiamato **Blocca finestre** su Samsung One UI)*, attivalo (**On**) e attiva anche **Chiedi PIN prima di sbloccare**.
2. **Blocca BandMath:** attiva il **Bouncer Safety Lock** in BandMath, poi apri **Panoramica** *(la schermata **Recenti / App switcher** di Android)*:
   * **Navigazione a gesti:** scorri lentamente verso l'alto dal bordo inferiore e **tieni premuto** finché non compaiono le schede delle app.
   * **Navigazione a 3 tasti:** tocca il **tasto quadrato (`■`) Recenti**.
3. Tocca l'**icona dell'app BandMath** sopra l'anteprima, poi tocca **Blocca** (o **Blocca questa app**).
4. **Per sbloccare:** scorri verso l'alto e **tieni premuto** *(oppure tieni premuti **Indietro (`◀`) + Recenti (`■`)** in modalità a 3 tasti)* e inserisci il PIN o lo sblocco biometrico.

#### Su iPhone e iPad (Accesso guidato)
1. **Configurazione iniziale (una sola volta):** apri **Impostazioni** iOS → **Accessibilità** → **Accesso guidato** → **Attivo**, e configura **Impostazioni codice** / **Face ID / Touch ID**.
2. **Blocca dentro BandMath:** attiva il **Bouncer Safety Lock**, **premi tre volte il tasto laterale** *(o il tasto Home)* e tocca **Inizia**.
3. **Per uscire:** **premi tre volte il tasto laterale** *(o due volte con Face ID / Touch ID)*, autenticati e tocca **Fine**.

:::note Requisito fotocamera mobile per la scansione QR live
La scansione QR in tempo reale con la fotocamera in **Bouncer Mode** è disponibile sulle app mobili **iOS e Android**. Sui browser web, usa la scheda **Guest List** live per il check-in manuale.
:::
