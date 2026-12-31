# Tour multi-valuta

Quando la tua band attraversa un confine internazionale — che si tratti di una band francese (`€ EUR`) diretta nel Regno Unito (`£ GBP`), in Svizzera (`CHF`) o in Polonia (`PLN`), oppure di una band statunitense (`$ USD`) in tour in Canada (`CA$`) e in Europa — gestire contanti stranieri, tassi di cambio variabili e terminali POS esteri può trasformarsi rapidamente in un mal di testa contabile.

BandMath risolve i tour internazionali con una regola fondamentale: **la legge dell'unica valuta principale (One Home Currency Law)**.

Non avrai **mai** bisogno di creare un secondo workspace per la band, cambiare il simbolo della valuta base o mantenere registri secondari multi-valuta. Non appena il tuo workspace ha registrato una qualsiasi transazione, ordine o evento, la tua **Valuta Principale (Home Currency) viene bloccata in modo permanente (`🔒 HOME CURRENCY LOCKED`)** per garantire l'integrità del registro contabile. Poiché il conto corrente della band, le fatture di stampa del merch e i regolamenti dei debiti tra membri avvengono tutti nella tua **Valuta Principale**, ogni transazione estera in tour entra nel registro di BandMath nella tua Valuta Principale attraverso **4 semplici canali**.

---

## Canale 1: Denaro digitale (Carte, Stripe QR e bonifici bancari)

Circa il 90% delle transazioni moderne in tour è digitale — e **Stripe e la tua banca convertono già ogni singola operazione in centesimi esatti nella tua Valuta Principale**. Non dovrai mai calcolare un tasso di cambio per il denaro digitale.

### 1. Vendere merch con carta all'estero (`Stripe QR Codes`)

A causa delle normative bancarie internazionali e antiriciclaggio, le funzioni hardware **Tap to Pay su iPhone** e **Tap to Pay su Android** sono strettamente limitate geograficamente al paese in cui è registrato il conto bancario dei tuoi accrediti Stripe. Se provi a usare Tap to Pay in un paese estero, Stripe bloccherà la lettura NFC hardware.

Per accettare carte, Apple Pay e Google Pay senza intoppi all'estero, passa a **[Codici QR Stripe](../Accept_Payments/02_Stripe_QR_Codes.md)**:

1. Prepara il carrello del fan nello **Stand Merch** come al solito.
2. Seleziona **Card** e tocca **`Show QR Code`**.
3. Il fan inquadra il codice QR con la fotocamera del proprio smartphone e paga tramite **Apple Pay**, **Google Pay** o carta su una pagina Stripe Checkout.
4. Poiché la transazione ha origine sul dispositivo del fan anziché sul tuo hardware NFC, aggira il blocco geografico di Tap to Pay.
5. **Conversione automatica nella tua Valuta Principale:** Per impostazione predefinita, **Stripe addebita la carta del fan nella tua Valuta Principale** (es. `€25.00 EUR`, `£` o `$`), e la **rete della carta del fan converte automaticamente l'importo** al momento del pagamento (a meno che tu non attivi esplicitamente *Stripe Adaptive Pricing* nella tua Dashboard Stripe). Stripe deposita poi il ricavo esatto nella tua **Valuta Principale** direttamente nella **[Banca della Band](../Team_Management/04_The_Band_Bank.md)**.

:::tip Consiglio per il Wi-Fi nei locali sotterranei
A differenza della registrazione offline dei contanti, **i codici QR Stripe richiedono che sia il tuo telefono sia quello del fan abbiano accesso a Internet** (dati mobili o Wi-Fi). Quando suoni in club sotterranei all'estero dove il roaming internazionale non prende, scrivi il nome della rete Wi-Fi ospiti del locale e la password direttamente sul cartello del merch!
:::

### 2. Pagare le spese del tour con carta (carburante, hotel, traghetti e pedaggi)

Quando un membro della band paga carburante, un traghetto o un hotel in valuta estera usando una carta di debito/credito personale o della band, **non inserire mai in BandMath l'importo straniero stampato sullo scontrino cartaceo**.

Poiché il registro di BandMath opera `1:1` nella tua Valuta Principale, inserire uno scontrino svedese di carburante da `1,200 SEK` come `1200` in un workspace in `€ EUR` farebbe credere al registro che hai speso `€1,200.00` per un solo pieno!

**La regola dell'estratto conto bancario:**
1. Apri l'app della tua banca (Wise, Revolut o la notifica push della tua banca) subito dopo aver pagato con la carta.
2. Leggi l'**importo esatto in sospeso o contabilizzato nella tua Valuta Principale** (es. `€105.42`).
3. Registra la **Spesa** in BandMath per **`€105.42`**, scatta una foto allo scontrino cartaceo da `1,200 SEK` e scrivi `"1,200 SEK"` nella nota descrittiva.

### 3. Cachet garantiti pagati tramite bonifico bancario

Quando un promoter o festival estero invia il compenso dello show (`£500 GBP` o `2,000 PLN`) tramite bonifico sull'IBAN o sul conto corrente della band, attendi che il trasferimento arrivi (o controlla la notifica di conversione in entrata) e registra l'**importo esatto accreditato nella tua Valuta Principale** (`€588.40`) nella **Banca della Band**.

---

## Canale 2: Il banco merch all'estero e le tasse transfrontaliere

Quando cinquanta fan si riversano al banco merch dopo il concerto in un club buio, nessuno vuole fare calcoli sui tassi di cambio dal vivo o dare il resto in monete straniere.

### 1. Controlla l'aliquota fiscale del merch prima dell'apertura delle porte

Prima di aprire il tuo **Stand Merch** in un nuovo paese o stato, controlla la **Merch Tax Rate** (Aliquota Fiscale Merch) nelle **Impostazioni della Band**:
* Se la tua band è **esente da IVA all'estero** (ad esempio, una band UE che suona uno show extra-UE nel Regno Unito o in Svizzera, una band indipendente che opera sotto l'esenzione transfrontaliera PMI UE allo `0%`, o una band USA che attraversa il confine entrando in uno stato senza sales tax allo `0%` come l'Oregon), imposta la tua **Merch Tax Rate allo `0%`** prima dell'apertura delle porte in modo che BandMath non accantoni per errore il 20% di IVA nazionale nella tua **[Banca IVA](../Team_Management/06_The_VAT_Bank.md)**.
* Se sei registrato e tenuto a riscuotere l'imposta locale in quella giurisdizione, imposta l'aliquota locale per quella serata e riportala al valore abituale al tuo rientro. La modifica dell'aliquota fiscale nelle Impostazioni della Band si applica solo alle nuove vendite future e non altera mai gli show passati. Per un'analisi completa delle regole UE e USA, consulta **[Tasse sui tour dal vivo e regolamenti serali](./04_Touring_Tax_and_Nightly_Settlements.md)**.

### 2. Esponi prezzi locali in contanti puliti sul cartello fisico

Mantieni invariato il catalogo digitale del tuo **Magazzino Merch** nella tua Valuta Principale (es. T-Shirt `€25`, Vinile `€35`).

Sul cartello di cartone fisico al banco merch, scrivi **prezzi puliti in banconote locali, senza monetine**:
* **A Londra (`£ GBP`):** Scrivi **`£20`** (oppure **`£20 Cash / €25 Card`** così i fan che inquadrano il codice QR Stripe sanno perché sul loro telefono compare `€25`).
* **A Varsavia (`PLN`):** Scrivi **`100 PLN`**.
* **A Zurigo (`CHF`):** Scrivi **`CHF 25`**.

### 3. Registra ogni vendita in contanti normalmente nella `Cashbox` integrata

:::danger Non creare mai un Profilo Ombra per la tua Cashbox
Ogni workspace BandMath include già una **[Cassa Contanti (`Cashbox`)](../Team_Management/05_The_Cash_Box.md)** di sistema integrata, che è automaticamente esclusa dalle ripartizioni di spese e profitti tra membri. **Non creare mai** un Profilo Ombra chiamato *"Merch Cashbox"* — BandMath tratta i Profili Ombra come membri umani della band, il che addebiterebbe alla tua cassetta metallica una quota `1/N` di ogni pieno di benzina e le assegnerebbe una quota dei profitti del merch!
:::

Ogni volta che un fan ti porge banconote straniere (`£20` o `100 PLN`) per una maglietta:
1. Tocca la normale **T-Shirt da `€25`** nello **Stand Merch**.
2. Seleziona **`Cash` → Received by: `Cashbox`**.
3. Metti le banconote straniere fisiche nella tua busta con cerniera o cassetta di sicurezza.

Registrando il normale articolo merch nella Valuta Principale, la tua **Matrice Inventario** scala la taglia esatta della maglietta (`M`, `L`, `XL`), i costi unitari di produzione (COGS) restano precisi in `€ EUR`, e la tua **`Cashbox`** tiene traccia di un **"valore contabile atteso"** progressivo nella tua Valuta Principale. Non devi preoccuparti se `£20` (`~€23.80`) o `100 PLN` (`~€23.20`) non equivalgono esattamente a `€25.00`: quella differenza viene riconciliata automaticamente con un solo tocco alla fine del tour!

---

## Canale 3: Il fondo cassa merch e la spesa di contanti esteri in viaggio

Durante la leg estera del tour, tratta la **`Cashbox`** integrata come un'unica busta autonoma per tutte le banconote straniere fisiche: fondo cassa iniziale (**Merch Float**), vendite merch in contanti, cachet in contanti e spese in contanti lungo la strada.

### 1. Preparare il resto (`Merch Float`) e la legge della cassa non negativa
Quando arrivi nel paese estero, supponiamo che **Alice** prelevi `£100 GBP` da un bancomat locale da usare come resto al banco merch (**Merch Float**). La sua app bancaria mostra che sul suo conto personale sono stati addebitati **`€120.00 EUR`**.
* **In BandMath:** Registra un **Trasferimento (Transfer)** da **`Alice` → `Cashbox`** per **`€120.00`**.
* *Risultato:* Alice viene immediatamente accreditata di `+€120.00` in **Classifica / Saldi (Standings)**, e la `Cashbox` ora detiene `€120.00` di valore contabile.

:::note Legge fisica: la `Cashbox` non può andare in negativo (soglia `>= 0`)
Poiché un borsello fisico per contanti non può contenere un numero negativo di banconote, BandMath impedisce rigorosamente a qualsiasi **Spesa** o **Trasferimento** (`Paid by: Cashbox`) di superare il saldo attuale della `Cashbox`. Carica sempre il **Merch Float** iniziale (`Transfer → Cashbox`) o registra le vendite in contanti prima di registrare spese in contanti prelevate dalla cassa — oppure, se un membro ha pagato di tasca propria, seleziona quel membro come pagante!
:::

### 2. Aggiungere cachet garantiti in contanti
Se un promoter estero ti consegna **`£300 GBP`** in banconote fisiche a fine serata e tu metti quei soldi nella busta della `Cashbox`:
* **In BandMath:** Controlla il cambio indicativo su Google (`£300 ≈ €355`) e registra un'**Entrata (Income)** (`"London Show Guarantee"`, **Paid to: `Cashbox`**) per **`€355.00`**.

### 3. Spendere contanti esteri lungo la strada
Le band in tour più accorte non accumulano contanti esteri per due settimane solo per perdere l'8–12% a un cambiavalute in aeroporto: **spendono i contanti esteri sul posto** per carburante, pedaggi autostradali, parcheggi dei locali, fonici locali e diarie della band!

Ogni volta che prelevi banconote straniere dalla busta per pagare una spesa condivisa della band (es. `£50 GBP` in contanti per il fonico locale o il parcheggio del locale):
* **In BandMath:** Registra una **Spesa (Expense)** (`"Sound Engineer"`, **Paid by: `Cashbox`**) con una stima rapida nella tua Valuta Principale (es. **`€60.00`**) e scatta una foto alla ricevuta. (BandMath mostra in tempo reale il saldo `"Available in Cashbox"` direttamente nella schermata della Spesa e applica il limite non negativo `>= 0`, quindi carica sempre prima il **Merch Float** o registra le vendite in contanti!).

:::tip Come si riconciliano le stime di metà tour della `Cashbox` a fine tour
Non devi stressarti per i tassi di cambio giornalieri esatti quando spendi contanti comuni del tour dalla `Cashbox`:

* **Qualsiasi piccolo scarto di stima confluisce nella rettifica `[ COUNT / RECONCILE TILL ]` di fine tour:** Supponiamo che un pagamento in contanti di `£50` valesse `€58.50` e tu lo abbia registrato come **`€60.00`**. Registrare `€60.00` riduce oggi il saldo contabile della `Cashbox` di `€1.50` in più, il che riduce esattamente degli stessi `€1.50` la rettifica finale `"FX & Till Reconciliation"` a fine tour.
* **Quando usare il cambio rapido su Google (3 secondi) invece di una stima approssimativa:** Poiché `"FX & Till Reconciliation"` viene ripartita tra i **destinatari della quota merch** della band (`receives_merch_cut = true`), in qualsiasi band in cui tutti i membri in tour condividono il merch quelle piccole differenze si compensano equamente tra le stesse persone. Tuttavia, se nel tour hai **membri che non partecipano alla quota merch** (come un fonico assunto o un turnista che divide solo spese di carburante/hotel) o se un membro preleva banconote straniere dalla busta per spese **personali** (`Transfer: Cashbox → Member`), controlla rapidamente il tasso su Google in modo che la quota di ogni membro resti esatta!
:::

---

## Canale 4: Chiusura cassa di fine tour e show all'estero

### A. `[ COUNT / RECONCILE TILL ]` in 1 tocco (3 percorsi reali di chiusura)

Supponiamo che alla fine della tua leg nel Regno Unito, la scheda **`Cashbox (Physical Till)`** in BandMath nella pagina **Saldi (Standings)** mostri un saldo contabile atteso di **`€2,220.00`**, e tu abbia in mano banconote fisiche in `£ GBP` nella tua busta. Hai tre modi per chiudere la cassa, grazie allo strumento in 1 tocco **`[ COUNT / RECONCILE TILL ]`** di BandMath:

#### Percorso 1: Cambio o versamento nella tua Valuta Principale (Riconciliazione in 1 tocco)
1. **Converti i contanti:** Cambi le banconote straniere rimanenti (a un ufficio cambio o versandole a uno sportello bancario) e ricevi **`€2,150.00 EUR`** effettivi nella tua Valuta Principale.
2. **Tocca `[ COUNT / RECONCILE TILL ]` su Standings:** Apri la scheda **Standings**, individua la card **`Cashbox (Physical Till)`** e tocca **`[ COUNT / RECONCILE TILL ]`**:
   * **Valore contato nella Valuta Principale:** Inserisci **`€2,150.00`** (quanto hai effettivamente ottenuto dai contanti fisici).
   * **Versamento / Prelievo opzionale (`[ DEPOSIT ALL ]`):** Tocca **`[ DEPOSIT ALL ]`** e scegli **`Band Bank`** (se versati sul conto aziendale) oppure **`Bob`** (se Bob mette i `€2,150.00` in contanti nello zaino).
3. **Pareggio atomico automatico:** BandMath confronta il saldo contabile atteso (`€2,220.00`) con il contante reale contato (`€2,150.00`) e registra atomicamente **sia** il trasferimento di `€2,150.00` sia una rettifica **`"FX & Till Reconciliation"` di `€70.00`** (ripartita tra i destinatari della quota merch della band, poiché gli arrotondamenti al banco come `£20 vs €25` e gli spread di cambio derivano dal banco merch).
   * Il saldo della tua **`Cashbox` scende esattamente a `€0.00`** in un solo tocco senza sottrazioni a mente!
   * *(Se la valuta estera si è rafforzata e hai ricevuto **più** del saldo contabile — ad esempio `€2,250.00` — `[ COUNT / RECONCILE TILL ]` registra automaticamente l'eccedenza di cambio di `+€30.00` come Entrata prima di trasferire fuori tutti i `€2,250.00`!)*

#### Percorso 2: Il trucco pro del "Riscatto da un compagno di band" (`0%` commissioni di cambio!)
Prima di regalare il 10% dei tuoi sudati incassi merch a un cambiavalute in aeroporto, chiedi se qualcuno nella band tornerà presto in quel paese (o vuole contanti stranieri):
1. Controlla il tasso medio di mercato su Google per le banconote straniere rimaste nella busta (es. `£500 GBP = €590.00 EUR`).
2. Tocca **`[ COUNT / RECONCILE TILL ]`** sulla card **`Cashbox (Physical Till)`**, inserisci **`€590.00`** come valore contato e seleziona **`[ DEPOSIT ALL ]` → `Alice`** (che prende le `£500` fisiche).
3. Né Alice né la band pagano un solo centesimo di commissioni bancarie o aeroportuali, e BandMath riconcilia automaticamente la differenza residua dovuta agli arrotondamenti del banco!

#### Percorso 3: Riporto al tour successivo
Se suoni regolarmente in quel paese e tieni una busta dedicata di banconote `£ GBP` o `CHF` nella cassaforte della band per il giro della stagione successiva, lascia semplicemente il saldo nella **`Cashbox`** (oppure tocca **`[ COUNT / RECONCILE TILL ]`** con `Deposit: €0` per allineare il valore contabile al tasso di cambio Google attuale mantenendo le banconote nella busta come **Merch Float** per il prossimo tour).

---

### B. Closing Room in locali esteri vs. show DIY da headliner all'estero

Cosa succede con la scheda **Eventi** e **[La Multi-Band Closing Room](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md)** quando suoni uno show in una zona con valuta estera?

#### 1. Suonare in un locale o con un promoter estero (`Resta come slot non collegato`)
Per evitare che calcoli tra valute diverse corrompano il registro di una delle parti, **tutti i workspace collegati all'interno di una Multi-Band Closing Room devono condividere la stessa Valuta Principale**. Se la tua band in `€ EUR` (o il tuo tour manager in `€ EUR`) prova a inserire un codice Show a 6 caratteri di un locale di Varsavia (`PLN`) o di Londra (`£ GBP`), BandMath blocca il collegamento degli account e ti guida al flusso corretto:

1. **Resta come slot band non collegato sul Deal Sheet del locale:** Il Locale o Promoter estero aggiunge la tua band alla lineup dell'evento come normale **slot offline/non collegato** insieme al tuo indirizzo email (`contact_email`).
2. **Ricevi il tuo rendiconto di chiusura ufficiale dettagliato via email:** A fine serata, il Locale esegue tutti i calcoli del Deal Sheet in `PLN` o `£ GBP` e tocca **`[ EMAIL FINAL CLOSING RECEIPTS ]`**. Ricevi direttamente nella tua casella di posta un **Event Closing Statement** ufficiale e dettagliato con il riepilogo completo del botteghino, le spese condivise e il compenso finale della tua band nella valuta locale.
3. **Registra il compenso nella tua Valuta Principale:**
   * **Se pagato tramite bonifico bancario:** Attendi l'arrivo del bonifico e registra l'**importo esatto accreditato nella Valuta Principale** (`Income → Band Bank`).
   * **Se pagato in contanti esteri fisici:** Metti le banconote nella tua busta e registra un'**Entrata** (`Paid to: Cashbox`, oppure al membro della band che tiene i contanti) al cambio indicativo su Google — che si riconcilierà automaticamente la prossima volta che toccherai **`[ COUNT / RECONCILE TILL ]`**!

#### 2. Organizzare il tuo show DIY da headliner all'estero (`Biglietti online e QR alla porta`)
E se la tua band in `€ EUR` affitta una sala a Londra o a Zurigo e **autopromuove il proprio concerto indipendente** (senza alcun account del locale in valuta estera collegato)?

* **Crea l'evento nel tuo workspace:** Tocca **`[ + CREATE EVENT ]`** nel tuo Band Workspace come di consueto e imposta le fasce di biglietti nella tua Valuta Principale (es. `€15.00`).
* **Vendi prevendite e biglietti QR alla porta senza intoppi:** Quando i fan locali aprono il tuo link pubblico per i biglietti o inquadrano il QR del biglietto alla porta, Stripe mostra il prezzo del biglietto di `€15.00`, la rete della loro carta converte automaticamente `€15.00` dalla loro valuta locale (`£ GBP` o `CHF`) al checkout, e Stripe deposita i proventi esatti in `€ EUR` nella tua **Band Bank**.
* **Due promemoria pro per gli show DIY all'estero:**
  1. **Chiarezza sulla locandina:** Scrivi **`"€15 Online / £15 Cash at Door"`** sul poster dello show e nei link social, così i fan locali non restano sorpresi nel vedere `€ EUR` nella pagina di checkout web.
  2. **Regole locali sulle tasse d'ingresso:** Ricorda che i biglietti d'ingresso sono generalmente tassati nel luogo in cui il locale si trova fisicamente. Per piccoli show DIY nei club al di sotto delle soglie locali di registrazione l'aliquota è tipicamente `0%`, ma per show commerciali più grandi consulta **[Tasse sui tour dal vivo e regolamenti serali](./04_Touring_Tax_and_Nightly_Settlements.md)**.
