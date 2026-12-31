# Emettere un rimborso (resi merch e ricevute)

**Lo scenario:**
Un fan compra una maglietta dopo il concerto, si accorge di aver preso la taglia sbagliata e chiede di restituirla — oppure devi annullare un ordine merch registrato per errore e rimettere gli articoli in magazzino.

## Rimborsi merch completi (`PROCESS REFUND`)

BandMath gestisce automaticamente sia il rimborso su carta del cliente (se pagato tramite Stripe) sia il riallineamento contabile e dell'inventario della band direttamente da **Modify Merch Transaction**:

1. Apri la scheda **Transaction Feed** e tocca la voce originale della **Vendita Merch (Merch Sale)** per aprire **Transaction Detail**.
2. Scorri verso il basso e tocca **`Modify / Delete`** per aprire **Modify Merch Transaction** *(dove puoi anche modificare direttamente la custodia `Received by` e i membri `Split by` tramite `SAVE CHANGES`)*.

![Schermata Modify Merch Transaction](./assets/modify-merch-transaction.png)

3. Tocca **`PROCESS REFUND`** in fondo alla schermata e conferma **`Confirm Refund`** nella finestra **Process Refund**.

![Finestra conferma Process Refund](./assets/process-refund-sheet.png)

### Cosa fa automaticamente `PROCESS REFUND`
* **Rimborsi su carta tramite Stripe:** Se l'ordine è stato pagato con **Tap to Pay** o **Pay by QR Code**, BandMath avvia un rimborso automatico sulla carta del cliente tramite Stripe (coperto in modo pulito dalla **`Band Bank`**). Per gli ordini in contanti, restituisci i contanti al fan.
* **Riallineamento contabile:** Storna la transazione merch e tutte le ripartizioni di profitto tra i membri nel **Registro (The Ledger)** così i saldi tornano subito alla normalità.
* **Reintegro automatico e statistiche pulite:** Rimette automaticamente ogni taglia rimborsata nell'inventario del **Magazzino Merch (Merch Warehouse)** e rimuove l'ordine annullato dalle statistiche di ROI e velocità di vendita.

## Reinviare una ricevuta al fan (`Resend Customer Receipt`)

Hai dimenticato di raccogliere l'email del fan al banco o ha digitato male l'indirizzo? Apri l'ordine merch nel **Transaction Feed** e tocca **`Resend Customer Receipt`** proprio in fondo a **Transaction Detail**!

## Emettere un rimborso parziale

Se devi rimborsare solo una parte di un ordine (ad esempio, hai fatto pagare `€3` in più a un fan perché un cartello al banco merch non era aggiornato), usa la tua **Dashboard Stripe** collegata:
1. Accedi al tuo account Stripe collegato → **Payments**.
2. Apri il pagamento, clicca su **Refund** e inserisci l'importo parziale esatto (`€3.00`).

Per le ricevute email automatiche di pagamento/rimborso Stripe, attiva **Customer emails → Successful refunds** in **Stripe Dashboard → Settings → Business settings**. Consulta la [Guida ai rimborsi Stripe](https://support.stripe.com/questions/how-to-issue-a-refund).
