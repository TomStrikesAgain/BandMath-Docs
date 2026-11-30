# Le Grand Livre (`The Ledger`)

**Le Grand Livre (`The Ledger`)** est le cœur de BandMath. C'est un système de comptabilité en partie double conçu spécialement pour les réalités des groupes en tournée.

## Opérations (`Transactions`)

Depuis l'onglet **Accueil (`Home`)**, appuyez sur **Ajouter une écriture (`[ + ADD ENTRY ]`)** pour enregistrer, modifier ou supprimer une opération :

### Revenus (`Income`)
Tout type de rentrée d'argent : cachets de concert, pourboires ou ventes de merch.

![Add Income](./assets/add-modify-and-delete-transactions_02.png)

### Dépenses (`Expenses`)
Carburant du van, hôtels, réparations de matériel ou frais partagés sur la route. Sélectionnez **Dépense (`Expense`)**, choisissez *qui a payé* (un membre, le **Compte du Groupe (`Band Bank`)** ou la **Caisse (`Cashbox`)**) et qui participe au partage.

![Add Expense](./assets/add-modify-and-delete-transactions_01.png)

### Virements (`Transfers`)
Déplacement de fonds entre le **Compte du Groupe (`Band Bank`)**, la **Caisse (`Cashbox`)**, la **Réserve TVA (`VAT Bank`)** ou des membres individuels (par exemple pour alimenter le fond de caisse via **Virement (`Transfer`) → `Cashbox`**).

![Add Transfer](./assets/add-modify-and-delete-transactions_03.png)

### Modifier & Supprimer (`Modify & Delete`)
Vous pouvez éditer ou supprimer n'importe quelle écriture à tout moment pour garder un grand livre irréprochable.

![Modify Transaction](./assets/shared-expenses-credits_01.png)

## Dépenses & Crédits Partagés (`Shared Expenses & Credits`)

La tournée est un travail d'équipe. N'importe quel membre peut régler une dépense et débiter automatiquement n'importe quelle combinaison d'autres membres.

De la même façon, si un membre encaisse un cachet en espèces auprès d'une salle, BandMath crédite automatiquement la part de chaque musicien tout en enregistrant qui détient l'argent physique.

![Shared Expenses](./assets/shared-expenses-credits_02.png)

## Règlement Automatisé des Dettes (`Automated Debt Settlement`)

Plutôt que de jongler avec un écheveau de dettes (« le batteur doit l'essence au chanteur, mais le chanteur doit le dîner au guitariste »), BandMath analyse les soldes nets de tout le groupe dans **Soldes (`Standings`)**.

Il calcule le plan de remboursement contenant le nombre minimal absolu de virements pour solder les comptes.

![Automated Debt Settlement](./assets/automated-debt-settlement_01.png)

## Répartition Exacte au Centime (`The Penny Catcher Algorithm`)

Lorsqu'une dépense ou une recette est divisée entre plusieurs membres, la division tombe rarement juste (par ex. 10,00 € divisés par 3 = 3,33333…).

Notre algorithme **Penny Catcher (`The Penny Catcher Algorithm`)** veille à ce qu'aucun centime ne disparaisse ni ne soit arrondi de façon biaisée : le grand livre s'équilibre toujours au centime exact.

## Clôture de Concert & Réserve TVA (`Closing Room` & `VAT Bank`)

Besoin de clôturer un concert multi-groupes, de calculer un pourcentage salle sur le merch ou de partager les frais de soirée ? La **[Salle de Clôture (`Closing Room`)](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md)** envoie directement la part nette de votre groupe dans **Le Grand Livre (`The Ledger`)** en précisant le moyen de règlement (**Espèces (`Cash`)** ou **Virement bancaire (`Bank Transfer`)**) et le destinataire (**Caisse (`Cashbox`)**, **Compte du Groupe (`Band Bank`)** ou un membre).

Lorsque vous vendez du merch ou enregistrez une recette taxable, la part de taxe est automatiquement transférée vers la **[Réserve TVA (`VAT Bank`)](../Team_Management/06_The_VAT_Bank.md)** afin de ne jamais dépenser par erreur la TVA due à l'administration.

![Event Settlement & Ledger Sync](./assets/shared-expenses-credits_03.png)
