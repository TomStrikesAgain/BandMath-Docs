# Il Libro Mastro (The Ledger)

Il Libro Mastro è il cuore di BandMath. È un sistema di contabilità in partita doppia progettato appositamente per le esigenze e le complessità delle band in tour.

## Il Feed delle Transazioni e la Registrazione dei Movimenti

Tutta l'attività finanziaria vive nel tuo **Feed delle Transazioni** (seconda scheda nella barra inferiore della Band). Puoi cercare le transazioni per titolo o filtrare per **`ALL`**, **`INFLOW`**, **`EXPENSE`**, **`MERCH`** o **`TRANSFER`**, e attivare **`Group Daily Sales`** per raggruppare i singoli ordini al banco merch in comodi totali giornalieri.

![Feed delle Transazioni](./assets/transaction-feed.png)

Tocca la scheda centrale **`+` (`Add Transaction`)** nella barra di navigazione inferiore per passare tra **`EXPENSE`**, **`INCOME`** e **`TRANSFER`**:

### Entrate (`INCOME`)
Qualsiasi incasso, dai compensi serali dei locali alla percentuale sul bar fino ai cachet garantiti, assegnato in modo chiaro a **Band Bank**, **Cashbox** o a un membro della band.

![Aggiungi Entrata](./assets/add-modify-and-delete-transactions_02.png)

### Spese (`EXPENSE`)
Carburante per il furgone, hotel, fonico, riparazioni dell'attrezzatura o pasti in viaggio, con allegati fotografici opzionali tramite **`+ Add Receipt`** e anteprime istantanee della suddivisione per persona (`WHO OWES?`).

![Aggiungi Spesa](./assets/add-modify-and-delete-transactions_01.png)

### Trasferimenti (`TRANSFER`)
Spostamento di denaro tra **Band Bank**, **Cashbox**, **VAT Bank (`VAT RES.`)** o singoli membri della band (ad esempio per preparare il fondo cassa iniziale del merch o consegnare i contanti dopo un concerto).

![Aggiungi Trasferimento](./assets/add-modify-and-delete-transactions_03.png)

### Modifica ed Eliminazione
Ogni voce standard del libro mastro include controlli completi di ispezione e modifica tramite **Modify / Delete** (`SAVE CHANGES` o `DELETE`), così i tuoi conti rispecchiano sempre la realtà.

![Modifica Transazione](./assets/shared-expenses-credits_01.png)

### Transazioni Ricorrenti (`Repeat Transaction`)
Smetti di reinserire ogni mese l'affitto della sala prove, il noleggio del furgone, il box di deposito, l'assicurazione o gli abbonamenti ricorrenti della band:
* **Attiva `Repeat Transaction`:** Quando registri una voce **`EXPENSE`**, **`INCOME`** o **`TRANSFER`** in **Add Transaction**, attiva **`Repeat Transaction`** per aprire il selettore di cadenza (**`Daily`**, **`Weekly`**, **`Every 2 Weeks`**, **`Monthly`**, **`Quarterly`** o **`Yearly`**), l'adattamento automatico a fine mese (es. 31 gen → 28/29 feb → 31 mar), l'anteprima della prossima esecuzione e una **End Date** opzionale. BandMath registra automaticamente ogni occorrenza programmata nel Libro Mastro alla data prevista.

![Aggiungi Transazione con Repeat Transaction Attivo](./assets/add-transaction-recurring.png)

### Gestione di `RECURRING SCHEDULES`
* **Gestisci le Pianificazioni (`RECURRING SCHEDULES`):** Tocca **`RECURRING SCHEDULES`** nell'intestazione del **Feed delle Transazioni** per visualizzare tutte le pianificazioni attive o in pausa insieme alla data della prossima esecuzione. Da un'unica schermata puoi mettere in pausa (**`PAUSE`**) / riprendere (**`RESUME`**), modificare (**`EDIT`**) la frequenza o la data di fine, oppure eliminare (**`DELETE`**) le pianificazioni.

![Gestione Pianificazioni Ricorrenti](./assets/recurring-schedules-sheet.png)

### Interrompere o Eliminare le Occorrenze Future
* **Badge Ricorrente e Interruzione:** Le transazioni registrate automaticamente mostrano un badge ricorrente in **Transaction Detail**. Quando modifichi una voce ricorrente in **Modify Transaction**, puoi interrompere la serie in modo pulito, eliminando questa e tutte le occorrenze future programmate tramite un'apposita finestra di conferma, senza cancellare le voci storiche dal libro mastro.

![Finestra Interrompi Ripetizione / Elimina Transazioni Future](./assets/stop-repeating-transaction.png)

## Spese e Crediti Condivisi

Andare in tour è un lavoro di squadra. Chiunque nella band può pagare una spesa e suddividerla tra qualsiasi combinazione di membri attivi (`Split by`). Allo stesso modo, chiunque può incassare un pagamento in contanti da un locale e accreditare l'intera band per la rispettiva quota, mentre BandMath traccia con precisione chi detiene il denaro in **Transaction Detail**.

![Dettaglio Transazione](./assets/shared-expenses-credits_02.png)

## Regolamento Automatico dei Debiti (`Standings` → `Settle Up`)

Questa è la vera magia di BandMath. Invece di creare un groviglio di "chi deve cosa a chi" (es. il batterista deve i soldi della benzina al cantante, mentre il cantante deve al chitarrista la caparra dell'hotel), BandMath analizza i saldi netti di tutti su ogni conto nella schermata **Standings**.

Tocca la riga di un membro o il tuo banner personale per aprire **`Settle Up`**:
* **Saldo Ottimizzato dei Pagamenti:** Mostra l'unico trasferimento minimo necessario per pareggiare i conti (`es. Kika OWES Band Bank €25`) insieme a tutti i **Direct Balances** (`Band Bank`, `Cashbox`, `VAT Bank` e singoli compagni di band) più i saldi di gruppo comprimibili.

:::note Schede Conto a Saldo Zero su Standings
Su una band appena creata o ogni volta che il saldo è `0` (`€0` o `0` in qualsiasi Valuta Principale), le schede **Band Bank** e **VAT Bank** (`VAT RES.`) si nascondono automaticamente nella dashboard **Standings** per mantenere la vista pulita, e riappaiono automaticamente non appena viene registrata un'attività diversa da zero.
:::

![Panoramica Settle Up](./assets/automated-debt-settlement_01.png)

* **Registra un Pagamento (`Make a payment`):** Tocca **`RECORD PAYMENT`** per registrare data, **`Payment From`**, **`Pay to`**, **`Amount`** e **`Payment Method`** (**`Cash`**, **`Card`** o **`Bank Transfer`**) con un solo tocco.

![Effettua un Pagamento](./assets/make-payment.png)

## Suddivisione Avanzata dei Profitti (The Penny Catcher)

Quando una spesa o un'entrata viene divisa tra più membri, la divisione produce raramente numeri interi (`€10,00` divisi per 3 fa `€3,33333...`). Il nostro **[Algoritmo Penny Catcher](/it/docs/Ledger_and_Treasury/The_Penny_Catcher)** proprietario garantisce che le frazioni di centesimo non vadano mai perse o arrotondate via, assicurando che il libro mastro quadri al centesimo esatto.

## Chiusura Eventi e Integrazione IVA

Devi chiudere i conti di una serata multi-band, calcolare la percentuale del locale sul merch o dividere gli incassi ai botteghini e le spese condivise dello show? La [Closing Room](/it/docs/Events_and_Closing_Room/Multi_Band_Closing_Room) di BandMath gestisce l'intero regolamento serale dentro **`DEAL SHEET`** e registra l'esatto compenso o la quota di spesa della tua band direttamente nel Libro Mastro, permettendoti di specificare **`Cash`**, **`Bank Transfer`** o la custodia mista tra **Cashbox**, **Band Bank** o un membro specifico.

Quando vendi merch o biglietti, la quota fiscale configurata viene accantonata automaticamente nella **[VAT Bank](/it/docs/Ledger_and_Treasury/The_VAT_Bank)** (`VAT RES.`) così non rischi mai di spendere per errore i soldi delle tasse dovute allo Stato.

![Chiusura Evento e Sincronizzazione Libro Mastro](./assets/shared-expenses-credits_03.png)
