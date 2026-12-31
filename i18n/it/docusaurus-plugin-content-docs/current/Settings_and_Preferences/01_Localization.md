# Localizzazione e Valuta

Poiché BandMath è pensato per band in tour e organizzatori in tutto il mondo, ogni workspace formatta gli inserimenti in modo pulito per la tua valuta, offrendo al tempo stesso agli utenti con più ruoli il cambio immediato di workspace.

## Impostare e modificare la Valuta base (Valuta principale)

BandMath supporta 12 valute decimali (`EUR €`, `USD $`, `GBP £`, `CAD CA$`, `AUD A$`, `NZD NZ$`, `CHF`, `PLN zł`, `CZK Kč`, `SEK`, `NOK`, `DKK`):
* **Workspace Artist / Band:** Scegli la tua **Valuta principale** quando [crei il workspace della tua band](../Getting_Started/01_Creating_a_Band.md) per la prima volta, oppure regolala in **`Menu (≡)` → `Settings` → `BAND SETTINGS`**.
* **Workspace Promoter, Venue e Tour Manager:** I nuovi workspace Promoter, Venue e Tour Manager usano come impostazione predefinita **`EUR (€)`** durante l'onboarding iniziale. Per cambiare la **Valuta base**, apri **`Menu (≡)` → `Settings` → `PROMOTER SETTINGS` / `VENUE SETTINGS`** e seleziona la valuta desiderata prima di registrare il primo evento o la prima transazione.

:::note Blocco permanente della Valuta principale (`BASE CURRENCY 🔒 LOCKED`)
Subito dopo aver creato un workspace vuoto, puoi rivedere la tua valuta nelle Impostazioni. Tuttavia, **una volta che il workspace registra qualsiasi transazione, ordine o evento, la tua Valuta principale si blocca permanentemente (`LOCKED`)**, in modo che i conteggi storici, le valutazioni dei costi di inventario (COGS) e i pagamenti Stripe non possano mai essere corrotti da un cambio di valuta a metà tour.

**BandMath non mantiene sottoregistri multivaluta:** tutti i numeri del registro operano `1:1` nella tua Valuta principale bloccata. Quando attraversi i confini, consulta **[Touring multivaluta](../Advanced_Workflows/02_Multi_Currency_Touring.md)**!
:::

## Formattazione dell'inserimento valuta

BandMath formatta automaticamente i tuoi inserimenti finanziari e le metriche utilizzando il simbolo della tua Valuta principale bloccata (ad esempio precompilando `€` dentro **Add Transaction** e nei campi prezzo unitario/al pubblico di **Merch Warehouse → `ADD STOCK`**) per evitare errori di inserimento nel buio del backstage.

![Formattazione valuta in Merch Warehouse](./assets/currency-formatting.png)

## Impostazioni unificate (`BAND` / `VENUE SETTINGS` vs. `USER SETTINGS`) e `Switch Workspace`

Apri il **Menu a scomparsa (`≡`)** in alto a destra:
* **Cambia workspace in qualsiasi momento (`Switch Workspace`):** Passa istantaneamente tra più profili **Artist (Band)**, **Promoter**, **Venue** e **Tour Manager** con un unico accesso.
* **Settings → `BAND SETTINGS` / `VENUE SETTINGS`:** Gestisci i dettagli dell'organizzazione (incluso il tuo **Logo della Band** opzionale per i PDF delle scalette), **`Current Roster`**, **`Financial Settings`** (**`Base Currency`** e **`DEFAULT TAX RATE (%)`** — disponibile per **tutte le band sul piano Free** così come per gli account Merchant a pagamento), **Stripe Payouts** *(Account Merchant)* ed esportazioni **`Ledger CSV` / `Fan Emails`**.
* **Settings → `USER SETTINGS`:** Visualizza **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`)**, gestisci il tuo indirizzo email, leggi **Terms of Service** e **Privacy Policy**, rivedi la **Guida introduttiva dell'app** o avvia **Delete Account**.
* **Support:** Invia messaggi e allega screenshot direttamente al nostro team da dentro l'app.