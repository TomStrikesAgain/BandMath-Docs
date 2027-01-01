# Codici QR Stripe (`Pay by QR Code`)

Il **Checkout con Codice QR Stripe** di BandMath offre un modo rapido e affidabile per accettare pagamenti con carta, Apple Pay e Google Pay dai fan direttamente dal loro telefono, senza bisogno di hardware NFC contactless. È anche il flusso di pagamento con carta richiesto per il [Touring multivaluta](/docs/Touring_Playbooks/cross-border-touring-one-home-currency) quando la tua band suona fuori dal proprio Paese di residenza, poiché Tap to Pay è limitato al Paese del tuo conto bancario Stripe.

## Come funziona

Quando registri un ordine di merch o un biglietto all'ingresso in **`SHOPPING CART`**:
1. Prepara l'ordine in **Merch Store** (o **Door Ticket POS**) e apri **`SHOPPING CART`**.
2. Tocca il pulsante **`Pay by QR Code`** subito sotto i metodi di pagamento **`Card`** e **`Cash`**.
3. BandMath genera direttamente sul tuo schermo un codice QR di checkout univoco con scadenza a 30 minuti (insieme a **`Copy Payment Link`** se vuoi inviare al fan il link di pagamento via SMS o messaggio).
4. Il fan inquadra il codice QR con la fotocamera dello smartphone (o apre il link copiato) e completa il pagamento su Stripe Hosted Checkout tramite **Apple Pay**, **Google Pay** o inserimento carta.

![Pay by QR Code nel Carrello](./assets/pos-checkout-cart.png)

## Sincronizzazione in tempo reale ed evasione dell'ordine

L'app BandMath resta in ascolto delle conferme webhook di Stripe in tempo reale:
* Appena il fan completa il pagamento sul proprio telefono, BandMath chiude automaticamente la finestra del QR, scala l'inventario (o registra/emette i biglietti), accredita **`Band Bank`** e **`VAT RES.`** e apre la **finestra automatica di invio ricevuta email** per inviare subito la ricevuta al fan.

### Verifica stato pagamento (Fallback)

Nei locali interrati o nei club con Wi-Fi debole, l'evento socket in tempo reale può occasionalmente arrivare in ritardo rispetto alla conferma del fan. Se il fan ti mostra la schermata di pagamento completato, tocca semplicemente **Check Payment Status** dentro la finestra del QR per recuperare direttamente lo stato dell'ordine: una volta confermato, BandMath completa la vendita e apre la **finestra automatica di invio ricevuta email**.

## Annullare un ordine

Se un fan cambia idea o lascia la fila prima di pagare, chiudi la finestra del codice QR. BandMath chiama immediatamente le API di Stripe per **invalidare esplicitamente quella sessione di checkout**, così il fan non potrà pagare più tardi un link QR scaduto o abbandonato dopo essersi allontanato.