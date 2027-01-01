# Le Grand Livre (The Ledger)

**The Ledger** est le cœur de BandMath. C'est un système de comptabilité en partie double conçu spécifiquement pour la réalité complexe des groupes en tournée.

## Le Fil d'Opérations (`Transaction Feed`) & Saisie de Transactions

Toute votre activité financière se trouve dans votre **`Transaction Feed`** (deuxième onglet de la barre inférieure du groupe). Vous pouvez rechercher des transactions par titre ou filtrer par **`ALL`**, **`INFLOW`**, **`EXPENSE`**, **`MERCH`** ou **`TRANSFER`**, et activer **`Group Daily Sales`** pour regrouper les commandes individuelles du stand merch en totaux journaliers propres.

![Transaction Feed](./assets/transaction-feed.png)

Appuyez sur l'onglet central **`+` (`Add Transaction`)** de la barre de navigation inférieure pour basculer entre **`EXPENSE`**, **`INCOME`** et **`TRANSFER`** :

### Revenus (`INCOME`)
Des cachets de salle en fin de soirée aux pourboires bar ou garanties de concert — affectés proprement à **`Band Bank`**, **`Cashbox`** ou un membre du groupe.

![Add Income](./assets/add-modify-and-delete-transactions_02.png)

### Dépenses (`EXPENSE`)
Essence pour le van, hôtels, techniciens son, réparations de matériel ou repas sur la route — avec ajout photo facultatif **`+ Add Receipt`** et aperçu instantané de répartition par personne (`WHO OWES?`).

![Add Expense](./assets/add-modify-and-delete-transactions_01.png)

### Virements (`TRANSFER`)
Déplacez de l'argent entre **`Band Bank`**, **`Cashbox`**, **`VAT Bank` (`VAT RES.`)** ou des membres individuels du groupe (par exemple pour constituer votre fond de caisse merch de départ ou remettre des espèces après un concert).

![Add Transfer](./assets/add-modify-and-delete-transactions_03.png)

### Modifier & Supprimer (`Modify / Delete`)
Chaque écriture standard du grand livre dispose de contrôles complets d'inspection et d'édition via **`Modify / Delete`** (`SAVE CHANGES` ou `DELETE`), afin que vos comptes reflètent toujours la réalité.

![Modify Transaction](./assets/shared-expenses-credits_01.png)

### Transactions Récurrentes (`Repeat Transaction`)
Ne ressaisissez plus chaque mois le loyer du local de répétition, le leasing du van, le box de stockage, l'assurance ou les abonnements récurrents du groupe :
* **Activer `Repeat Transaction` :** Lors de la saisie d'une **`EXPENSE`**, d'un **`INCOME`** ou d'un **`TRANSFER`** dans **`Ajouter` (`Add Transaction`)**, activez **`Repeat Transaction`** et choisissez une fréquence : **`Daily`**, **`Weekly`**, **`Every 2 Weeks`**, **`Monthly`**, **`Quarterly`** ou **`Yearly`** (avec ajustement automatique de fin de mois — ex. 31 janv. → 28/29 févr. → 31 mars — et une **Date de fin** facultative). BandMath enregistre automatiquement chaque échéance programmée dans votre Grand Livre à sa date d'échéance.

![Ajouter une Transaction avec Repeat Transaction Activé](./assets/add-transaction-recurring.png)

### Gérer les Échéanciers (`RECURRING SCHEDULES`)
* **Gérer les Échéanciers (`RECURRING SCHEDULES`) :** Appuyez sur **`RECURRING SCHEDULES`** depuis l'en-tête d'**`Activité` (`Transaction Feed`)** pour consulter chaque échéancier actif ou en pause avec sa prochaine date d'exécution. Depuis une seule fenêtre, vous pouvez mettre en pause / reprendre (**`PAUSE`** / **`RESUME`**), modifier la fréquence ou la date de fin (**`EDIT`**), ou supprimer l'échéancier (**`DELETE`**).

![Gestionnaire d'Échéanciers Récurrents](./assets/recurring-schedules-sheet.png)

### Arrêter ou Supprimer les Échéances Futures
* **Badge Récurrent & Arrêter la Répétition :** Les transactions générées automatiquement affichent un badge de récurrence dans **Transaction Detail**. Lors de l'édition d'une écriture récurrente dans **Modify Transaction**, vous pouvez arrêter la série proprement — en supprimant cette occurrence et toutes les échéances futures via une boîte de confirmation dédiée sans effacer l'historique passé.

![Confirmation d'Arrêt / Suppression des Échéances Futures](./assets/stop-repeating-transaction.png)

## Dépenses & Crédits Partagés

Une tournée est un effort d'équipe. N'importe quel membre du groupe peut avancer une dépense et la diviser entre n'importe quelle combinaison de membres actifs (`Split by`). De même, n'importe qui peut recevoir un paiement en espèces d'une salle et créditer tout le groupe de sa part pendant que BandMath suit proprement la garde des fonds dans **Transaction Detail**.

![Transaction Detail](./assets/shared-expenses-credits_02.png)

## Règlement Automatisé des Dettes (`Standings` → `Settle Up`)

C'est la magie de BandMath. Au lieu de créer un écheveau inextricable de « qui doit à qui » (par exemple, le batteur doit au chanteur pour l'essence, tandis que le chanteur doit au guitariste pour les cautions d'hôtel), BandMath analyse les soldes nets de chacun à travers chaque compte sur **`Standings`**.

Appuyez sur la ligne de n'importe quel membre ou sur votre bannière personnelle pour ouvrir **`Settle Up`** :
* **Règlement Optimisé (`Optimized Settlement Payout`) :** Affiche le paiement unique exact avec le minimum de virements nécessaire (ex. `Kika OWES Band Bank €25`) aux côtés de tous les **Soldes Directs (`Direct Balances` : `Band Bank`, `Cashbox`, `VAT Bank` et membres individuels)** ainsi que les soldes de groupe dépliables.

:::note Cartes Bancaires à Solde Nul sur `Standings`
Sur un groupe nouvellement créé ou dès que leur solde est à `0` (`€0` ou `0` dans toute devise de base), les cartes **Band Bank** et **VAT Bank** (`VAT RES.`) sont automatiquement masquées sur le tableau de bord **`Standings`** pour alléger l'affichage — et réapparaissent automatiquement dès qu'une opération non nulle est enregistrée.
:::

![Settle Up Overview](./assets/automated-debt-settlement_01.png)

* **Enregistrer un Paiement (`Make a payment`) :** Appuyez sur **`RECORD PAYMENT`** pour enregistrer en un clic la date, **`Payment From`**, **`Pay to`**, **`Amount`** et **`Payment Method`** (**`Cash`**, **`Card`** ou **`Bank Transfer`**).

![Make a Payment](./assets/make-payment.png)

## Répartition Avancée des Profits (`The Penny Catcher`)

Lorsqu'une dépense ou un revenu est divisé entre plusieurs membres, la division tombe rarement sur des nombres entiers (`€10.00` divisé par 3 donne `€3.33333...`). Notre **[Algorithme Penny Catcher](/fr/docs/Ledger_and_Treasury/The_Penny_Catcher)** propriétaire garantit qu'aucune fraction de centime n'est perdue ni arrondie de façon injuste, assurant un équilibre du grand livre au centime près.

## Clôture de Concert & Intégration TVA

Besoin de clôturer un concert multi-groupes, calculer un pourcentage merch de salle ou partager les entrées à la porte et frais de production communs ? La **[Closing Room](/fr/docs/Events_and_Closing_Room/Multi_Band_Closing_Room)** de BandMath gère toute la clôture nocturne dans **`DEAL SHEET`** et inscrit directement le paiement ou la quote-part de votre groupe dans le grand livre — en vous permettant de préciser **`Cash`**, **`Bank Transfer`** ou une garde mixte entre **`Cashbox`**, **`Band Bank`** ou un membre spécifique.

Lorsque vous vendez du merch ou des billets, la part de taxe configurée est automatiquement mise de côté dans **[The VAT Bank](/fr/docs/Ledger_and_Treasury/The_VAT_Bank)** (`VAT RES.`) pour ne jamais dépenser par erreur la TVA due à l'État.

![Event Settlement & Ledger Sync](./assets/shared-expenses-credits_03.png)
