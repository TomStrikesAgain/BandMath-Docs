# Guida per gli esercenti a Tap to Pay su iPhone e Android

![Apple Tap to Pay su iPhone Lifestyle](./assets/apple_tap_to_pay_goods.jpg)

Accettare pagamenti contactless di persona è più facile che mai con **Tap to Pay su iPhone** e **Tap to Pay su Android**.

Queste tecnologie trasformano il tuo normale smartphone in un lettore di carte contactless sicuro. Questo permette a **Band**, **Promoter**, **Venue** e **Tour Manager** di accettare carte di credito e debito contactless fisiche, oltre ai wallet digitali come **Apple Pay** e **Google Pay**, direttamente sul proprio dispositivo — senza lettori di carte o dongle esterni.

:::warning Limitazione per i tour internazionali
A causa delle normative bancarie, Tap to Pay su iPhone e Tap to Pay su Android funzionano **solo nel tuo Paese di residenza** (il Paese in cui è registrato il tuo conto bancario Stripe). Quando sei in tour all'estero, usa i [Codici QR Stripe](/it/docs/Merch_and_Payments/Stripe_QR_Codes) (`Pay by QR Code` al Checkout) per accettare pagamenti con carta senza intoppi.
:::

## Configurare Tap to Pay

Prima di far avvicinare le carte al tavolo del merch o all'ingresso:
1. Apri **`Menu (≡)` → `Settings`** (`BAND SETTINGS` o `VENUE / PROMOTER SETTINGS` → `USER SETTINGS`) e collega il tuo account **Stripe Payouts**.
2. Attiva Tap to Pay (`Welcome to Tap to Pay`) quando richiesto — oppure attivalo dalle Impostazioni se al checkout vedi **`Tap to Pay is Not Enabled`**.

![Configurazione di benvenuto Tap to Pay](./assets/ttp-welcome.png)

## Vendere Merch vs. Vendere Biglietti all'ingresso

Puoi usare Tap to Pay in entrambi i flussi di cassa di persona su BandMath:
* **Al Merch Store (Band):** Tocca gli articoli e le taglie in **`Merch Store`**, apri il **Carrello** flottante (`SHOPPING CART`) e seleziona **`Card`**.
* **Al Botteghino / Ingresso (Promoter, Venue, Tour Manager e Band):** Apri **`Event Details` → `TICKETS`** (o un Terminale Hardware abbinato), aggiungi i biglietti all'ingresso (`ADD TICKET`) e seleziona **`Card`** dentro **`SHOPPING CART`**. Consulta [POS Biglietti all'ingresso, Terminali e Modalità Bouncer](/it/docs/Events_and_Closing_Room/Door_Tickets_and_Bouncer_Mode).

![Richiesta di attivazione Tap to Pay](./assets/enable-ttp-sheet.png)

## Come accettare un pagamento (iPhone)

![Guida educativa Tap to Pay per esercenti](./assets/ttp-merchant-education.png)

1. Completa l'ordine dentro **`SHOPPING CART`** e seleziona **`Card`**.
2. Mostra il tuo iPhone al cliente. Lo schermo mostra l'importo da pagare, il nome dell'esercente e l'invito ad avvicinare la carta.
3. Chiedi al cliente di tenere la carta contactless orizzontalmente, oppure il proprio iPhone / Apple Watch, sul **bordo superiore del tuo iPhone** sopra il simbolo contactless.
4. Quando vedi il segno di spunta, il pagamento è completato!

## Come accettare un pagamento (Android)

1. Completa l'ordine dentro **`SHOPPING CART`** e seleziona **`Card`**.
2. Mostra il tuo telefono Android al cliente.
3. Chiedi al cliente di appoggiare la carta contactless o il dispositivo smart contro **l'area posteriore dell'antenna NFC del tuo telefono**.
4. Una volta approvato, la transazione si completa automaticamente!

### Inserimento del PIN (SCA)
Se la banca del cliente richiede un PIN (frequente in Europa), l'interfaccia passa automaticamente a un tastierino PIN sicuro per consentire al fan di inserire il PIN sullo schermo *(richiede una carta contactless che supporti il PIN online)*.

## Commissioni di elaborazione

Quando accetti un pagamento Tap to Pay, l'operazione passa attraverso Stripe Terminal. Per le carte europee, le commissioni Stripe si suddividono in modo trasparente in:

1. **Commissione standard per transazione (`1,4% + €0,10`):** Commissione standard di Stripe per transazione trattenuta al momento della vendita.
2. **Commissione Terminal "Tap on Mobile" (`€0,10`):** Tariffa fissa per tap di Stripe raggruppata e addebitata giornalmente.
3. **Commissione antifrode Radar (`€0,05`):** Applicata solo alle transazioni online/digitate (come QR Checkout o carte inserite manualmente), non ai pagamenti fisici contactless.

## Sicurezza e Privacy

* **Crittografia end-to-end:** Tutte le transazioni contactless sono crittografate ed elaborate tramite gli elementi hardware di sicurezza di Stripe Terminal / Apple / Google.
* **Nessun dato della carta salvato:** I numeri delle carte non vengono mai memorizzati sul tuo telefono o sui server di BandMath.

## Requisiti del dispositivo

* **iPhone:** iPhone XS o successivo con l'ultima versione di iOS.
* **Android:** NFC attivo, Google Play Services attivi e **Opzioni sviluppatore DISATTIVATE** nelle Impostazioni Android (Stripe blocca la sicurezza PIN/tap quando le Opzioni sviluppatore sono attive).

<br />
<small>

[Si applicano i Termini.](/it/docs/Terms_of_Service#apple-disclaimers)

</small>