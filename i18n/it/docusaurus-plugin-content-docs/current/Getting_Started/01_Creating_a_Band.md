---
sidebar_position: 2
sidebar_label: Tipi di account e creazione di una Band
---
# Scegliere il tipo di account e creare una Band

Benvenuto su BandMath! Che tu suoni in una band DIY in tour, organizzi serate nei club locali, gestisca un locale di musica indipendente o coordini tour multi-band, BandMath adatta il tuo workspace al tuo ruolo esatto durante la serata.

## 1. Accesso (Email OTP senza password, Google, Password e Abbinamento Terminale)

Quando apri l'app BandMath (o visiti **[account.itsbandmath.com](https://account.itsbandmath.com)** per la fatturazione web), puoi accedere utilizzando:
* **Verifica email senza password:** Inserisci il tuo indirizzo email e tocca **`Continue`** per autenticarti tramite codice di verifica email / OTP — ideale durante un load-in rumoroso.
* **Accedi con Google:** Accesso OAuth con un tocco collegato al tuo indirizzo email.
* **Email + Password:** Accesso espandibile con password tramite **`Login with Password`**.
* **`PAIR AS DOOR / BOUNCER TERMINAL`:** Abbinamento hardware istantaneo tramite QR per telefoni del botteghino e tablet all'ingresso, senza dover digitare credenziali personali.

![Accesso / Registrazione](./assets/login-screen.png)

## 2. Workspace e Tipi di Account (`Artist`, `Promoter`, `Venue`, `Tour Manager`)

BandMath supporta quattro ruoli di workspace organizzativi — oltre all'accesso mirato per **Staff Ingresso / Botteghino**:
* **Band / Artist (Predefinito):** Sblocca il workspace completo per band a 5 schede (**Standings**, **Transaction Feed**, **Add Transaction**, **Merch Store**, **Events**), più il Menu Hamburger (`≡`) con **Merch Warehouse**, **Setlist Organizer**, **Settings** e **Switch Workspace**.
* **Promoter:** Sblocca un workspace dedicato a 3 schede per botteghino e chiusure serali (**Ledger**, **Shows Calendar**, **Staff & Box Office Tills**) per gestire cartelloni, fissare cachet garantiti, incassare al botteghino, gestire i terminali all'ingresso abbinati ed emettere i rendiconti finali della serata.
* **Venue:** Sblocca lo stesso hub snello a 3 schede per chiusure e gestione ingressi, pensato per calendari dei concerti del locale, costi sala / percentuali merch del locale e conteggi serali.
* **Tour Manager:** Sblocca il workspace a 3 schede per chiusure e avanzamento date, pensato per gestire le schede tecniche/avanzamenti, amministrare il fondo condiviso dello show tra più band in cartellone e verificare i pagamenti.

### Scegliere il proprio ruolo (`Which are you?`)
Subito dopo la registrazione, scegli **`A Band`**, **`A Venue`**, **`A Promoter`**, **`A Tour Manager`** oppure **`Join with Invite Code (Band or Staff)`**.

![Selezione ruolo in onboarding (Which are you?)](./assets/onboarding-which-are-you.png)

### Configurazione organizzazione esterna (`Venue`, `Promoter`, `Tour Manager`)
Selezionando **`A Venue`**, **`A Promoter`** o **`A Tour Manager`** si apre una schermata rapida di configurazione dell'organizzazione (nome dell'organizzazione, il tuo nome e contatto telefonico facoltativo per il giorno dello show) prima di entrare nel tuo hub a 3 schede.

![Configurazione account Venue](./assets/onboarding-venue-setup.png)

### Percorso Band (`Creating a new band` vs. `Joining an existing band`)
Selezionando **`A Band`** puoi avviare un nuovo workspace band da zero oppure unirti a una band esistente tramite un codice invito a 6 caratteri.

![Scelta percorso onboarding Band](./assets/onboarding-band-choice.png)

:::tip Cambia workspace in qualsiasi momento (`Switch Workspace`)
Ricopri più ruoli nella scena musicale locale — ad esempio suoni il basso in due band e organizzi serate nei club nel weekend? Apri il **Menu a scomparsa (`≡`)** in alto a destra e tocca **`Switch Workspace`** per passare senza interruzioni tra i tuoi profili **Artist**, **Promoter**, **Venue** e **Tour Manager** con un unico accesso. Consulta la [Guida rapida per Promoter, Venue e Tour Manager](/it/docs/Getting_Started/Venues_and_Tour_Managers) per i flussi dedicati alle organizzazioni esterne.
:::

## 3. Configurare il profilo della Band (Onboarding in 2 passaggi e Logo Band)

Quando crei un nuovo workspace **Band** (in fase di registrazione o tramite **Create new band**), BandMath ti guida attraverso un rapido **wizard in 2 passaggi**:

### Passaggio 1: Dettagli Band, Valuta principale e Logo Band
Inserisci il nome della band, il tuo nome visualizzato come membro, scegli la **Valuta base** (`EUR €`, `USD $`, `GBP £`, ecc.) e, se vuoi, tocca **`ADD LOGO`** per caricare un **Logo della Band** (`PNG`, `JPG` o `WebP`). Il tuo logo compare automaticamente in cima ai **PDF della scaletta (Setlist PDF)** stampabili su 1 pagina della band — e puoi caricarlo, sostituirlo o rimuoverlo in qualsiasi momento in **`Menu (≡)` → `Settings` → `BAND SETTINGS` → `Band Details`**.

![Onboarding Band e caricamento logo](./assets/onboarding-new-band.png)

### Passaggio 2: Configurazione Roster e Statuto della Band
Aggiungi subito i compagni di band come [Shadow Profile](/it/docs/Team_Management/Shadow_Profiles) (ciascuno con un codice invito a 6 caratteri) e rivedi le regole dello [Statuto della Band](/it/docs/Getting_Started/The_Band_Charter) — inclusa la partecipazione o meno di specifici membri alla ripartizione del merch.

![Configurazione Statuto della Band](./assets/band-charter-sheet.png)

:::note La Valuta principale si blocca permanentemente dopo la prima attività (`BASE CURRENCY 🔒 LOCKED`)
BandMath gestisce tutti i registri `1:1` in centesimi interi esatti nella **Valuta principale** scelta. Finché una nuova band è vuota puoi rivedere le impostazioni della valuta prima di iniziare, ma **una volta registrata qualsiasi transazione, ordine di merch o evento, la Valuta base si blocca permanentemente (`LOCKED`)** per proteggere la contabilità storica, la base costi dell'inventario e i pagamenti Stripe. Quando vai in tour all'estero, consulta **[Touring multivaluta](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**.
:::

## 4. I conti di sistema predefiniti

Ogni nuovo workspace Band crea automaticamente tre conti di sistema integrati nel roster per alimentare la contabilità in partita doppia:
1. **[Il Band Bank](/it/docs/Ledger_and_Treasury/The_Band_Bank):** Rappresenta il denaro comune custodito nel conto corrente condiviso della band.
2. **[La Cassa Contanti (`Cashbox`)](/it/docs/Ledger_and_Treasury/The_Cash_Box):** Traccia le banconote fisiche presenti nella cassetta del merch o nella custodia dei conteggi serali prima che vengano depositate o riconciliate.
3. **[La VAT Bank (`VAT RES.`)](/it/docs/Ledger_and_Treasury/The_VAT_Bank):** Accantona automaticamente l'IVA o l'imposta sulle vendite riscossa dai fan, così non rischi mai di spendere per errore i soldi delle tasse.

Questi conti di sistema non possono essere eliminati e sono esclusi automaticamente dalle ripartizioni delle spese tra i membri.

## 5. Passare tra Band e Organizzazioni (`Switch Workspace`)

BandMath supporta più workspace con un unico accesso! Puoi appartenere a qualsiasi combinazione di band (come membro attivo o Admin per un massimo di 5 band create) insieme a workspace Promoter, Venue e Tour Manager.

Per cambiare workspace attivo in qualsiasi momento:
1. Apri il **Menu a scomparsa (`≡`)** in alto a destra.
2. Tocca **`Switch Workspace`**.
3. Scegli uno qualsiasi dei workspace elencati (contrassegnati chiaramente come **`ARTIST`**, **`PROMOTER`**, **`VENUE`** o **`TOUR MANAGER`**).

![Pannello Switch Workspace](./assets/band-dropdown.png)

## Prossimi passi

Una volta creato il workspace della band, ti viene assegnato automaticamente il ruolo di **Admin**. Ora completa il roster [invitando i membri della tua band](/it/docs/Getting_Started/Inviting_the_Band).