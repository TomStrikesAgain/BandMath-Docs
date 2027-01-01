# La Cash Box

Quando configuri una band in BandMath, ti viene assegnato automaticamente un account di sistema permanente chiamato **Cash Box (`Cashbox`)**.

Mentre la **[Band Bank](/it/docs/Ledger_and_Treasury/The_Band_Bank)** rappresenta i fondi digitali sul tuo conto corrente condiviso, la **Cash Box** rappresenta le **banconote e monete fisiche reali** custodite nella tua cassetta del merch o nella borsa dei contanti da tour — messa in evidenza sotto **`BAND TREASURY` → `CASHBOX`** nelle **Standings**.

:::danger Non creare mai un Profilo Ombra per la tua Cash Box
La tua **`Cashbox`** integrata è un account di sistema escluso automaticamente dalle ripartizioni di spese e profitti dei membri. **Non** creare mai un [Profilo Ombra](/it/docs/Team_Management/Shadow_Profiles) chiamato *"Merch Cashbox"*: BandMath tratta i Profili Ombra come compagni di band umani, il che addebiterebbe alla tua cassetta di metallo una quota `1/N` di ogni pieno di benzina e le assegnerebbe una quota dei profitti del merch!
:::

---

## Perché serve una Cash Box?

Quando vendi merch o biglietti all'ingresso in contanti, quel denaro resta fisicamente nella tua custodia finché non viene versato o diviso:
* Registrare una vendita in contanti direttamente su un membro significa che BandMath presume che quel membro abbia intascato personalmente i contanti.
* Selezionare **`Cashbox`** sotto **`SELECT PAYEE` / `Received by`** mantiene il saldo della cassetta isolato dalle tasche dei singoli membri finché non depositi o consegni le banconote fisiche.

---

## Come usare la Cash Box

### 1. Inserire il fondo cassa iniziale (`The Merch Float`)
Prima dell'apertura delle porte, se un compagno di band (**Alice**) mette `€100.00` in banconote per i resti nella borsa, apri **Add Transaction (`+`) → `TRANSFER`** e registra **`Alice` → `Cashbox`** per `€100.00`. Alice viene subito accreditata di `+€100.00` nelle **Standings**, e `Cashbox` mostra `€100.00`.

### 2. Incassare vendite in contanti e pagare spese al volo
* **Vendite in contanti:** nel **Merch Store** o nel POS ingresso, seleziona **`Cash`** → **`Cashbox`**.
* **Spese in contanti:** quando prelevi contanti fisici dalla cassa per pagare facchini, fonici o pedaggi, apri **Add Transaction (`+`) → `EXPENSE`** e seleziona **`Paid by: Cashbox`**.

:::note Legge fisica: la Cash Box non può andare in negativo (`>= 0` Floor)
Poiché una cassetta fisica non può contenere banconote negative, BandMath impedisce a qualsiasi **Expense** o **Transfer** (`Paid by: Cashbox`) di superare il saldo live della `Cashbox`. Inserisci sempre prima il tuo **Merch Float** (`Transfer → Cashbox`) oppure registra le vendite in contanti — in alternativa seleziona il membro della band che ha pagato di tasca propria!
:::

### 3. Conteggio cassa e versamento in 1 tocco (`Standings` → `RECONCILE`)
A fine serata (o dopo aver cambiato contanti esteri durante una tappa internazionale), tocca **`RECONCILE`** direttamente sulla scheda **Cashbox** in **Standings** per aprire **`COUNT & RECONCILE PHYSICAL TILL`**:

![Scheda Count & Reconcile Physical Till](./assets/reconcile-cashbox.png)

1. **Inserisci `COUNTED CASH VALUE`:** digita il valore esatto dei contanti fisici contati nella cassetta (o il ricavato convertito nella tua valuta principale). BandMath calcola in tempo reale la **Variance** (`Balanced`, eccedenza o ammanco).
2. **Versa / preleva dalla cassa (`DEPOSIT ALL`):** tocca **`DEPOSIT ALL`** (oppure inserisci un versamento parziale lasciando il fondo iniziale in **`Ending Cashbox Balance (Retained Float)`**) e seleziona chi ha preso in custodia il denaro (`Band Bank` o un membro specifico).
3. **Aggiungi nota opzionale e salva:** BandMath registra atomicamente il trasferimento in uscita E l'eventuale rettifica di differenza `"FX & Till Reconciliation"` tra i membri con quota merch in un solo tocco!

:::tip In tour all'estero con contanti in valuta estera?
La tua **`Cashbox`** integrata funge anche da busta per la valuta estera, permettendoti di battere articoli merch nella valuta principale mentre incassi banconote in `£ GBP`, `CHF` o `PLN` al banchetto. Leggi **[Tour multivaluta](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)** per scoprire tutti e 3 i percorsi di chiusura a fine tour!
:::
