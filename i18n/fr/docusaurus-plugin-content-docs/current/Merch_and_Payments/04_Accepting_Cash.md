# Accepter les Espèces (`Cash`)

Le système de gestion des espèces de BandMath repose sur la **Garde des Espèces (`Cash Custody`)**. Parce que BandMath suit chaque centime gagné par votre groupe, votre société de production, votre salle ou votre tournée, il enregistre exactement qui détient les billets physiques en fin de soirée afin que les soldes soient toujours justes.

## Comment Accepter un Paiement en Espèces

Lorsqu'un fan paie en billets au stand de merch ou au guichet :
1. Préparez la commande dans **`Merch Store`** (ou appuyez sur **`Add Ticket`** dans le POS Billetterie Porte) et ouvrez **`SHOPPING CART`**.
2. Sélectionnez **`Cash`** sous **`Payment Method`**.
3. **Assigner la Garde (`SELECT PAYEE` / `Who received it?`) :** Choisissez **`Cashbox`** (la caisse partagée du merch ou de la porte) ou le membre précis du groupe qui encaisse physiquement les billets.
4. Mettez les espèces dans la caisse ou la poche et validez la commande.

![Payee & Cash Custody Selector](./assets/cash-custody-selector.png)

## Comment le Grand Livre Gère la Garde des Espèces

Lorsque vous assignez des espèces à un membre (ex. `James`), BandMath enregistre que James détient de l'argent du groupe — ou si vous choisissez **`Cashbox`**, ajoute le montant au solde de caisse physique affiché dans **`Standings`** :
* Enregistre le chiffre d'affaires de la vente et transfère toute taxe configurée vers **`VAT RES.` (VAT Bank)**.
* Déduit les tailles vendues du stock dans **`Merch Warehouse`** (ou comptabilise les billets vendus à la porte).
* Calcule automatiquement la répartition des bénéfices entre les membres actifs bénéficiant de la part merch (`Merch cut`).
* Débite la garde (`Cashbox` ou le membre détenant les billets), ce qui se régularise proprement ensuite via **`RECONCILE`** (`COUNT & RECONCILE PHYSICAL TILL`) ou **`Settle Up`**.

:::tip Espèces à la Porte Multi-Dépositaires & Caisses Guichet (`Box Office Tills`)
Lorsqu'un **`Promoter`**, une **`Venue`**, un **`Tour Manager`**, un **Terminal Matériel Appairé (`Paired Hardware Terminal`)** ou un **`Band`** vend des billets porte en espèces, BandMath suit ces totaux d'espèces par dépositaire dans **[Rapports de Shift & Dépôts d'Espèces](/fr/docs/Events_and_Closing_Room/Door_Tickets_and_Bouncer_Mode)** et déduit automatiquement toute somme déjà encaissée des règlements finaux du concert dans **[The Closing Room](/fr/docs/Events_and_Closing_Room/Multi_Band_Closing_Room)**. Pour les tournées avec devises étrangères en espèces, consultez **[Tournées Multi-Devises](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**.
:::
