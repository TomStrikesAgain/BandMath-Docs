---
sidebar_position: 3
sidebar_label: Creare e partecipare agli show
---
# Creare e partecipare a show multi-band

I concerti dal vivo sono raramente operazioni solitarie. In qualsiasi serata, uno show riunisce un **Locale (Venue)**, un **Promoter**, un **Tour Manager**, un **Headliner** e una o più band **Support / Opener**. BandMath collega ogni band in cartellone in un unico evento condiviso — visibile nel tuo **Foglio di chiamata dello show (`BILL & INFO`)** — tramite **codici invito band a 6 caratteri** dedicati a ciascuno slot.

![Calendario show del locale](./assets/venue-settlement-hub.png)

---

## 1. Chiunque può creare lo show (100% gratuito)

Non devi mai aspettare una persona specifica per impostare lo show su BandMath:
* **Band:** crea un **Live Show** nella scheda **Events** (`+ ADD` su qualsiasi data del calendario).
* **Promoter, Locali e Tour Manager:** crea l'evento nella scheda **Calendar / Shows** del tuo hub di chiusura a 3 schede e aggiungi gli slot in scaletta, le fasce di biglietti e gli orari di convocazione.

Creare un evento, configurare le fasce di biglietti, assegnare lo staff all'ingresso, invitare le band in lineup e gestire i calcoli di **The Closing Room** è **100% gratuito** per ogni tipo di account.

![Foglio di chiamata dettagli evento](./assets/event-call-sheet.png)

---

## 2. Codici invito band a 6 caratteri per singolo slot (`JOIN SHOW`)

Quando un organizzatore crea uno show e aggiunge gli slot della lineup sul **Foglio di chiamata dello show (`BILL & INFO`)**, BandMath genera un **codice invito band a 6 caratteri** dedicato per ciascuno slot band (ad esempio `SY32QT` per l'Headliner e `2MXRE8` per il Support).

### Partecipare come band (`Headliner`, `Co-Headliner`, `Support`, `Opener`)
Quando la tua band arriva al club (o mentre prepari la data settimane prima):
1. Apri la scheda **Events**, tocca **`JOIN SHOW`** e inserisci il **codice invito band a 6 caratteri** assegnato allo slot della tua band dal Promoter, dal Locale o dal Tour Manager.
2. Conferma il tuo slot in cartellone (`Headliner`, `Support` o `Opener`) e l'orario sul palco nel **Foglio di chiamata dello show (`BILL & INFO`)**.

### Partecipare a show iniziato (sincronizzazione retroattiva di merch e ripartizioni)
Hai dimenticato di unirti al tuo slot prima dell'apertura delle porte? **Nessun problema.** Una band può inserire il proprio codice invito in qualsiasi momento — anche a serata iniziata o subito prima di entrare nell'ufficio chiusure:
* **Recupero retroattivo del merch:** BandMath collega automaticamente al tuo Deal Sheet ogni vendita POS di merchandising registrata dalla tua band durante la **Finestra Merch dell'evento** configurata.
* **Ribilanciamento dinamico del fondo condiviso:** eventuali spese o entrate condivise dello show non ancora saldate in quota uguale (`1/N`) si ribilanciano automaticamente da `1/N` a `1/(N+1)` su tutta la lineup aggiornata, senza alterare le righe già saldate.

### Collegare un Locale (`VENUE INVITE CODE`) e workspace degli organizzatori
Il **Promoter**, il **Locale** o il **Tour Manager** che crea l'evento lo gestisce direttamente dal proprio workspace. Se non è ancora collegato alcun workspace del Locale, tocca la riga **`VENUE`** in **`BILL & INFO` → `SHOW CALL SHEET`** per mostrare il **`VENUE INVITE CODE`** dell'evento, così il club potrà collegare il proprio workspace BandMath Venue direttamente al cartellone, gestire le casse dell'ingresso, tracciare le attribuzioni e chiudere i conti dello show.

:::note Show internazionali e regola di collegamento nella stessa valuta
Per mantenere il registro contabile di ogni parte preciso al 100%, **tutti i workspace collegati tramite un codice show devono condividere la stessa valuta principale (Home Currency)** (ad esempio tutti `€ EUR` o tutti `£ GBP`). Se la tua band è in tour all'estero e suona in un locale la cui Closing Room opera in una valuta diversa (ad esempio una band `€ EUR` che suona in un locale in `PLN` a Varsavia), **non collegarti tramite il codice show**: chiedi invece all'organizzatore di mantenere la tua band come **slot offline/non collegato** con il tuo indirizzo email, così riceverai comunque il **Riepilogo di chiusura evento** ufficiale dettagliato via email! Consulta **[Tour multivaluta](/docs/Touring_Playbooks/cross-border-touring-one-home-currency#b-foreign-venue-closing-rooms-vs-diy-headline-shows-abroad)**.
:::

---

## 3. Orari sul palco vs. Finestre Merch dell'evento personalizzabili

BandMath mantiene separato **quando una band suona sul palco** da **quando le vendite merch vengono attribuite allo show**:

| Finestra oraria | Come funziona |
| :--- | :--- |
| **Slot sul palco in scaletta** (`8:15 PM · 45 min`) | Orario opzionale mostrato nel **Foglio di chiamata (`BILL & INFO`)** e abbinato in modo pulito al tuo [Setlist Organizer](/it/docs/Events_and_Closing_Room/Setlist_Organizer) e alla scheda **`TONIGHT'S SETLIST`** (dove le band possono scegliere la scaletta di stasera e toccare **`Download Setlist`**, **`Copy Setlist Link`** su Web o **`Send Setlist`** su mobile per ottenere un PDF stampabile di 1 pagina). |
| **Finestra oraria vendite merch** (`MERCH WINDOW`) | Determina quali vendite **Merch Store** e Tap to Pay vengono attribuite automaticamente a questo show in **`DEAL SHEET`**. Scegli i preset rapidi (**`Show Day (12 AM – 4 AM)`**, **`Evening (3 PM – 4 AM)`**, **`Full Day (24h)`** o **`Weekend Festival (48h)`**) oppure imposta qualsiasi data e ora di inizio/fine personalizzata. |

![Finestra oraria vendite merch](./assets/event-merch-window.png)

---

## 4. Schede tecniche, Stage Plot e PDF stampabile `SHOW SCHEDULE`

Ogni partecipante collegato su **`BILL & INFO`** resta allineato prima del load-in grazie alle **Schede tecniche (Tech Sheets)** integrate e al **PDF del programma dello show** con un tocco:

### Schede tecniche e Stage Plot (`SHOW CALL SHEET`)
* **Carica una volta nelle Impostazioni, allegato ovunque in automatico:** le band possono caricare una **Band Tech Sheet / Stage Plot** predefinita (`PDF`, `PNG`, `JPG` o `WEBP`) in **`Band Settings` → `Band Details`**, mentre i **Locali** possono caricare le **House Tech Specs** predefinite in **`Settings` → `USER SETTINGS`**. Ogni volta che crei o partecipi a uno show, il tuo file predefinito viene collegato automaticamente sul **`SHOW CALL SHEET`**, così chiunque faccia parte dell'evento può visualizzarlo, toccare **`DOWNLOAD`** o **`COPY LINK`** (`Copy Public Link`) per condividerlo con fonici e personale di palco.
* **Permessi di modifica dello slot:** le **Band** collegate gestiscono la scheda tecnica del proprio slot, i **Locali** collegati gestiscono **`House Tech Specs`** e l'**Organizzatore** può caricare, sostituire o rimuovere le schede tecniche sugli slot Band o Locale non collegati/aperti (aggiornandole direttamente dalla scheda dei dettagli di contatto della riga).
* **Link nelle comunicazioni:** quando inviano un Event Broadcast, gli organizzatori possono toccare **`+ Insert Show Tech Sheet Links`** per includere automaticamente tutti gli URL delle schede tecniche di Locale e Band allegate.

### PDF stampabile `SHOW SCHEDULE`
Subito sotto **`SHOW CALL SHEET`** in **`Event Details` → `BILL & INFO`**, la scheda **`SHOW SCHEDULE`** permette a qualsiasi partecipante collegato di esportare un PDF A4 da 1 pagina pulito e pronto per il palco:
* **`Download PDF`** scarica direttamente il programma, mentre **`Share Schedule`** *(iOS e Android)* o **`Copy PDF Link`** *(Web)* lo condivide con crew, ingresso e band ospiti.
* Include titolo dell'evento, data, orari di apertura porte/inizio show, locandina opzionale dello show e ogni slot della lineup con badge di ruolo, nome della band, logo/monogramma della band, orario del set e durata (`TBD` se non ancora pianificato).

:::tip Prossimo passo: rivendicare la biglietteria online
Una volta creato il tuo evento, leggi [Biglietteria online, blocco alla prima vendita e link promoter](/it/docs/Events_and_Closing_Room/Online_Ticketing_and_Promoter_Links) per scoprire come qualsiasi merchant collegato al cartellone può gestire le prevendite e condividere flyer QR tracciati.
:::
