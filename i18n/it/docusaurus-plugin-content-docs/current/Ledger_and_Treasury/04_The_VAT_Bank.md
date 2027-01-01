# La VAT Bank (Banca IVA)

Se la [Band Bank](/it/docs/Ledger_and_Treasury/The_Band_Bank) rappresenta il tuo conto corrente condiviso, la **VAT Bank** rappresenta lo Stato / l'erario.

È un profilo ombra invisibile, creato automaticamente dal sistema, progettato per accantonare le passività fiscali. Non rappresenta un conto bancario fisico né una cassetta di contanti fisica: rappresenta la realtà che, a fine stagione di tour, qualcuno dovrà versare quanto dovuto all'autorità fiscale.

## L'inverso della Band Bank

La VAT Bank opera come l'esatto inverso della Band Bank all'interno del nostro sistema di Contabilità Basata su Entità:

* **Band Bank:** la *Bank* custodisce il denaro, quindi la Bank **deve** restituire denaro ai singoli membri della band per le rispettive quote.
* **VAT Bank:** i *Membri* custodiscono il denaro (incassato al banchetto del merch), ma una percentuale di quel denaro in realtà non appartiene a loro. Pertanto, i Membri **devono** denaro alla VAT Bank.

## Come funziona nella pratica

Quando suoni in regioni che richiedono il versamento dell'IVA (VAT) o dell'imposta sulle vendite, stai riscuotendo quell'imposta dai fan per conto dello Stato.

1. **Riscossione dell'imposta:** man mano che registri transazioni o chiudi le vendite merch serali, l'eventuale imposta riscossa viene assegnata al profilo VAT Bank.
2. **Accumulo del debito:** poiché il denaro fisico dello show è stato consegnato ai membri della band (o versato sul conto corrente), il registro annota che i membri ora *devono* alla VAT Bank quell'imposta riscossa.
3. **Versamento all'erario:** nel corso del tour, la VAT Bank accumulerà un saldo positivo nelle Standings (perché tutti le devono denaro). A fine trimestre o a fine tour, quando presenti la dichiarazione fiscale, chi effettua materialmente il pagamento verso lo Stato registra semplicemente un **Transfer** per l'importo dell'imposta e imposta la VAT Bank come **beneficiario (payee)**.

Se il denaro per pagare le tasse esce dal conto corrente condiviso, la Band Bank viene registrata come **pagatore (payer)**. Se un membro (come Charlie) paga le tasse di tasca propria, Charlie viene registrato come **pagatore (payer)**. Questo azzera istantaneamente il saldo della VAT Bank e chi ha effettuato il pagamento viene correttamente accreditato per aver coperto il debito fiscale della band tramite il sistema automatico standard di pareggio debiti.

## Configurare l'aliquota fiscale

Puoi aggiornare l'aliquota fiscale attiva della tua band in qualsiasi momento andando nella pagina **Band Settings** sotto **Financial Settings**.

* Se lasci l'aliquota impostata su **0%**, non dovrai mai avere a che fare con la VAT Bank, che resterà inattiva.
* Se vuoi usare la VAT Bank per tracciare le tue passività fiscali, inserisci lì la tua aliquota fiscale locale e BandMath calcolerà e indirizzerà automaticamente i fondi appropriati.

## L'alternativa Stripe Tax

Se fai largo affidamento sulle transazioni digitali, hai la possibilità di usare i servizi fiscali integrati di Stripe. [Stripe Tax](https://stripe.com/docs/tax) calcola, riscuote e rendiconta automaticamente IVA e imposte sulle vendite in base alla posizione del cliente.

Tuttavia, prima di attivare Stripe Tax, devi considerare quanto segue:

* **Transazioni in contanti:** Stripe Tax monitora solo le transazioni digitali elaborate tramite il terminale Stripe. Non può calcolare né tracciare l'imposta dovuta per le vendite in contanti registrate al banchetto merch.
* **Doppia tassazione nel registro:** se attivi Stripe Tax sul tuo account merchant *e* inserisci un'aliquota fiscale in BandMath, i tuoi conti verranno di fatto "tassati due volte". BandMath dedurrà le tasse per la VAT Bank, mentre Stripe dedurrà separatamente le tasse per il proprio sistema di conformità.
* **Disconnessione dal pareggio debiti:** le passività fiscali calcolate interamente lato Stripe non confluiscono nativamente nell'algoritmo interno di pareggio debiti di BandMath.

**Il nostro consiglio:** scegli un solo sistema. Se devi tracciare le imposte dovute per le vendite in contanti o vuoi che tutto sia collegato in modo pulito al pareggio debiti interno della band, usa la **VAT Bank** (impostando l'aliquota in Band Settings). Se vuoi che Stripe gestisca una conformità multiregione complessa e non ti interessa tracciare le imposte sui contanti, puoi usare **Stripe Tax** — ma devi impostare l'aliquota fiscale di BandMath su **0%** per evitare il doppio conteggio.

:::tip Tour oltre confine e chiusure con i locali
Ti chiedi come funziona l'IVA sui biglietti rispetto all'IVA sul merch nell'UE, come la sales tax statunitense influisce sui prezzi fissi del merch o come BandMath scorpora le tasse prima di calcolare le percentuali merch del locale? Leggi la nostra guida approfondita su [Tasse nei tour dal vivo, IVA biglietti e chiusure serali](/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe).
:::
