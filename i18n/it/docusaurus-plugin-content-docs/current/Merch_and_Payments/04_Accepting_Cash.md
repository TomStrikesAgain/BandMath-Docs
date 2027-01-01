# Accettare contanti

Il sistema di gestione dei contanti di BandMath si basa sulla **Custodia del contante (Cash Custody)**. Poiché BandMath traccia ogni centesimo guadagnato dalla tua band, società di promozione, venue o tour, registra esattamente chi ha in mano le banconote fisiche a fine serata, così i saldi quadrano sempre.

## Come accettare un pagamento in contanti

Quando un fan paga in contanti al tavolo del merch o al botteghino:
1. Prepara l'ordine in **Merch Store** (o tocca **Add Ticket** in Door Ticket POS) e apri **`SHOPPING CART`**.
2. Seleziona **`Cash`** sotto **`Payment Method`**.
3. **Assegna la custodia (`SELECT PAYEE` / `Who received it?`):** Scegli **`Cashbox`** (la cassetta condivisa del merch/ingresso) oppure il membro specifico della band che prende fisicamente le banconote.
4. Metti i contanti nella cassetta o in tasca e tocca per completare l'ordine.

![Selettore beneficiario e custodia contanti](./assets/cash-custody-selector.png)

## Come il Registro gestisce la custodia dei contanti

Quando assegni i contanti a un membro della band (es. `James`), BandMath registra che James sta custodendo contanti della band — oppure, se assegnati a **`Cashbox`**, li aggiunge al saldo fisico della cassa mostrato su **Standings**:
* Registra il ricavo della vendita e indirizza l'eventuale accantonamento fiscale configurato verso **`VAT RES.` (VAT Bank)**.
* Scala le taglie di merch vendute dall'inventario di **Merch Warehouse** (o registra il conteggio dei Door Ticket).
* Calcola automaticamente le quote di profitto tra i membri attivi nella ripartizione merch (`merch-cut`).
* Addebita la custodia (`Cashbox` o il membro che tiene le banconote), che si pareggia facilmente in seguito tramite **`RECONCILE`** (`COUNT & RECONCILE PHYSICAL TILL`) o **Settle Up**.

:::tip Contanti all'ingresso con più custodi e casse del botteghino
Quando un **Promoter**, **Venue**, **Tour Manager**, **Terminale Hardware abbinato** o **Band** vende Door Ticket in contanti, BandMath traccia quei totali in contanti per singolo custode dentro **[Report turni e versamenti di cassa](/it/docs/Events_and_Closing_Room/Door_Tickets_and_Bouncer_Mode)** e compensa automaticamente il contante già incassato dai pagamenti finali del concerto in **[La Closing Room](/it/docs/Events_and_Closing_Room/Multi_Band_Closing_Room)**. Per i tour con contanti in valuta estera, consulta **[Touring multivaluta](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**.
:::