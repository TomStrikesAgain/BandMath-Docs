---
sidebar_position: 4
sidebar_label: Promoter, Venue e Tour Manager
---
# Guida rapida per Promoter, Venue e Tour Manager

BandMath non è pensato solo per le band sul palco: è costruito per **Promoter indipendenti**, **Direttori di Venue** e **Tour Manager** che curano i cartelloni, gestiscono le opzioni sulle date, organizzano le casse al botteghino, scansionano i biglietti QR all'ingresso e chiudono i conti a fine serata in ufficio.

Quando crei o passi a un workspace **Promoter**, **Venue** o **Tour Manager** (tramite Menu Hamburger **`≡` → `Switch Workspace`**), BandMath si trasforma in un **Hub Botteghino e Chiusure a 3 schede**.

---

## 1. La barra a 3 schede per Botteghino e Chiusure

Le organizzazioni esterne non hanno bisogno di matrici di taglie delle T-shirt sullo schermo mentre le porte sono aperte. La barra di navigazione inferiore ti dà accesso immediato a tre schede dedicate:

1. **Ledger (Icona elenco):** Registro finanziario trasversale a tutti i concerti, filtrabile per **`OPEN`**, **`SETTLED`** e **`ALL`** (più selettore intervallo date come **`ALL TIME`**). Mostra riquadri immediati per **`PROMOTER / VENUE / TOUR MGR TAKE-HOME`**, **`BAND PAYOUTS`**, **`CREW PAYOUTS`** e **`CASHBOX & ACTIVE TILLS`** in tempo reale, con filtri rapidi e **`VIEW SETTLED LEDGER`**.

![Hub Registro Promoter](./assets/promoter-ledger-hub.png)

2. **Calendar / Shows (Icona calendario):** Calendario mensile e a **`2 WEEKS`** codificato a colori (`LIVE SHOW`, `HOLD / PRIVATE EVENT`, `OFF DAY / BLACKOUT` o `DARK DAY`), agenda **`TODAY`** con **`+ ADD`** (`New Schedule Item`), ricerca tra concerti futuri e passati e accesso diretto ai dettagli multi-band in **Event Details**.

![Calendario Concerti Promoter](./assets/promoter-shows-calendar.png)

3. **Staff (`Staff & Box Office Tills` — Icona registratore di cassa):** Gestisci gli accessi dello staff al botteghino e i **Terminali Hardware** abbinati. Tocca **`+ ADD TILL`** per abilitare lo staff tramite `6-character Till Code`, abbina dispositivi dedicati all'ingresso (`QR / RE-PAIR`), controlla i turni di cassa attivi (**`CHECK IN / CASH DROP`**) o dissocia (**`UNPAIR`**) i dispositivi in qualsiasi momento.

![Staff e Casse Botteghino Promoter](./assets/promoter-staff-tills.png)

---

## 2. Account Merchant dedicato, Impostazioni e `Till Code a 6 caratteri`

Anche se non sei una band composta da più membri, BandMath predispone dietro le quinte un **Merchant Account e Cashbox** dedicato per ogni workspace **Promoter**, **Venue** e **Tour Manager**.

Apri **`Menu (≡)` → `Settings`** per passare tra le Impostazioni Organizzazione (**`VENUE SETTINGS` / `PROMOTER SETTINGS`**) e **`USER SETTINGS`** (dove gli operatori commerciali possono anche scegliere il proprio **`Organization Role Badge`**: **`VENUE`**, **`PROMOTER`** o **`TOUR MANAGER`**):
* **Profilo e info di contatto:** Salva nome dell'organizzazione, città/località, nome del referente e numero di telefono.
* **`House Tech Specs` predefinite (Venue):** I workspace Venue possono caricare una scheda tecnica / stage plot predefinita del locale (`PDF`, `PNG`, `JPG`, `WEBP`) una sola volta in **`USER SETTINGS`**, così si allega automaticamente allo **`SHOW CALL SHEET`** di ogni concerto.
* **Merchant e Fatturazione (`Stripe Payouts Connected`):** Collega Stripe per rivendicare le prevendite online dei biglietti e accettare pagamenti contactless **Tap to Pay** all'ingresso con **0% di commissione BandMath**. Gestisci il tuo piano (**`€99/mese`** Promoter / Venue / Tour Manager Merchant fino a 200 biglietti digitali/evento, **`€249/mese`** Pro per sale e festival da `200+` posti, oppure il pass fondatore **`€100`** **`BOOTSTRAPPER LIFETIME`**) su `account.itsbandmath.com`.
* **`Base Currency` (`HOME CURRENCY 🔒 LOCKED`):** Si blocca sulla tua Valuta principale una volta avviata l'attività sul registro.

![Badge ruolo organizzazione in User Settings](./assets/external-user-settings.png)

* **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`):** Sotto **`USER SETTINGS`**, lo staff all'ingresso o gli operatori di cassa ingaggiati possono inserire un **Till Code a 6 caratteri** per collegare direttamente il proprio telefono come **`DOOR STAFF / BOX OFFICE`** senza accedere ai pagamenti admin o alle impostazioni bancarie.

![Impostazioni Staff Ingresso e inserimento Till Code](./assets/door-staff-settings.png)

:::note Creazione gratuita dei concerti e partecipazione alle chiusure
Qualsiasi workspace gratuito **Promoter**, **Venue**, **Tour Manager** o **Band** può creare concerti, condividere Show Code a 6 caratteri, programmare Opzioni (Hold) e Dark Day ed eseguire l'intera contabilità di chiusura nella Closing Room a costo zero. Un abbonamento Merchant e un account Stripe collegato sono necessari solo per elaborare pagamenti con carta dal vivo (biglietteria online in prevendita o Tap to Pay).
:::

---

## 3. Flusso operativo tipo della serata

### Passaggio 1: Crea Opzioni (Hold) o Concerti sul Calendario
* **Gestire un'opzione (Hold):** Tocca **`+ ADD`** su qualsiasi data del calendario (`New Schedule Item`) per registrare un **`DATE HOLD`** o **`OFF DAY`** (`DARK DAY`), imposta regole di ripetizione (`ONCE`, `WEEKLY`, `2 WEEKS`, `MONTHLY`) e salva i contatti di venue/agenzia e le note di produzione.
* **Creare un concerto e invitare Band / Venue:** Crea direttamente il concerto dal vivo (impostando fasce di prezzo biglietti, aliquota fiscale e scaletta del cartellone). BandMath genera un **Codice invito Band a 6 caratteri** univoco per ogni slot band su **`BILL & INFO`** (le band si uniscono tramite **`Events` → `JOIN SHOW`**), oltre a un **`VENUE INVITE CODE`** quando tocchi la riga **`VENUE`** su **`BILL & INFO` → `SHOW CALL SHEET`** se non è ancora collegato alcun workspace Venue. Una volta riempiti gli slot, tocca qualsiasi riga per scaricare/copiare le **Schede Tecniche** o esportare il PDF da 1 pagina **`SHOW SCHEDULE`** (`Download PDF` / `Copy PDF Link`).

![Calendario Concerti Tour Manager](./assets/tm-shows-calendar.png)

### Passaggio 2: Assegna Terminali e Staff all'ingresso
Abbina un telefono dedicato all'ingresso tramite **`Staff & Box Office Tills` → `QR / RE-PAIR`** (sulla schermata di accesso del telefono all'ingresso, tocca **`PAIR AS DOOR / BOUNCER TERMINAL`** e inquadra il codice QR oppure digita il **Codice abbinamento terminale a 6 caratteri**), oppure assegna staff personale tramite **`+ ADD TILL`** (`Settings` → `USER SETTINGS` → `JOIN ORGANIZATION WITH TILL CODE`). Gli organizzatori controllano il fondo cassa iniziale di ogni cassa e le vendite live in contanti/carta dentro **`Event Details` → `TICKETS` → `SHIFT REPORTS`** oppure **`Staff & Box Office Tills` → `CHECK IN / CASH DROP`**.

### Passaggio 3: Rivendica la biglietteria online e traccia l'attribuzione
Tocca **`Claim Online Ticketing`** dentro la scheda **Tickets** (modificabile finché ci sono `0` biglietti venduti; bloccata permanentemente al Biglietto n. 1). Condividi **`Black QR Code`**, **`White QR Code`** o link tracciati **`?ref=`** per ogni band, promoter, venue e tour manager direttamente da **`Share Ticket Link`**.

### Passaggio 4: Configura i Deal Sheet, chiudi i conti del locale e invia le ricevute finali
Dentro la scheda **`DEAL SHEET`** di **Event Details**:
* Usa **`SWITCH`** (`Deal sheet X of Y`) per passare tra la vista principale House/Promoter e ogni band in cartellone.
* Aggiungi cachet garantiti **`$ FLAT FEE`** o **Percentuali Merch del Locale (Hall Fees)** per categoria di merch *(la scheda `MERCH CUTS` si sblocca automaticamente sui Deal Sheet di Promoter, Venue e Tour Manager appena almeno una band con categorie merch si unisce al cartellone)*, personalizza la **Finestra Merch** (`Evening 3 PM – 4 AM`, `Weekend Festival 48h`, ecc.) e registra i pagamenti tramite **Band Bank** o **Cashbox (Cassa fisica della serata)**.
* Tocca **`Email Final Closing Receipts`** per inviare i rendiconti di chiusura dettagliati e filtrati per privacy a Venue, Tour Manager, Promoter e a ogni band in cartellone.

Per le meccaniche complete multi-band, prosegui con [Creare e unirsi a concerti multi-band](/it/docs/Events_and_Closing_Room/Creating_and_Joining_Shows).