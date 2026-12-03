# Émettre un Remboursement (Retours Merch & Reçus)

**Le Scénario :**
Un fan achète un T-shirt après le concert, réalise qu'il a pris la mauvaise taille et demande à le rendre — ou vous devez annuler une commande merch enregistrée par erreur et remettre les articles en stock.

## Remboursements Merch Complets (`PROCESS REFUND`)

BandMath gère automatiquement le remboursement par carte du client (si payé via Stripe) ainsi que la régularisation comptable et la remise en stock depuis **`Modify Merch Transaction`** :

1. Ouvrez l'onglet **`Transaction Feed`** et appuyez sur l'écriture **`Merch Sale`** d'origine pour ouvrir **Transaction Detail**.
2. Faites défiler vers le bas et appuyez sur **`Modify / Delete`** pour ouvrir **`Modify Merch Transaction`** *(où la garde `Received by` et les membres `Split by` peuvent également être modifiés directement via `SAVE CHANGES`)*.

![Modify Merch Transaction Screen](./assets/modify-merch-transaction.png)

3. Appuyez sur **`PROCESS REFUND`** tout en bas de l'écran et validez **`Confirm Refund`** dans la fenêtre **Process Refund**.

![Process Refund Confirmation Sheet](./assets/process-refund-sheet.png)

### Ce que `PROCESS REFUND` Effectue Automatiquement
* **Remboursements Carte via Stripe :** Si la commande a été payée via **Tap to Pay** ou **`Pay by QR Code`**, BandMath déclenche un remboursement automatique sur la carte du client via Stripe (couvert proprement depuis **`Band Bank`**). Pour les commandes en espèces, rendez simplement la monnaie au fan.
* **Réalignement Mathématique :** Annule la transaction merch et toutes les répartitions de bénéfices entre membres dans **The Ledger** afin que les soldes reviennent exactement à la normale.
* **Remise en Stock Automatique & Statistiques Propres :** Réintègre automatiquement chaque taille remboursée dans l'inventaire du **`Merch Warehouse`** et retire la commande annulée des statistiques de ROI et de vélocité.

## Renvoyer un Reçu à un Fan (`Resend Customer Receipt`)

Vous avez oublié de noter l'e-mail du fan au stand, ou il a fait une faute de frappe ? Ouvrez la commande merch dans **`Transaction Feed`** et appuyez sur **`Resend Customer Receipt`** tout en bas de **Transaction Detail** !

## Émettre un Remboursement Partiel

Si vous devez uniquement rembourser une partie d'une commande (par exemple un trop-perçu de `€3` parce qu'une pancarte au stand n'était pas à jour), utilisez votre **Tableau de Bord Stripe** connecté :
1. Connectez-vous à votre compte Stripe associé → **Payments**.
2. Ouvrez le paiement, cliquez sur **Refund** et saisissez le montant partiel exact (`€3.00`).

Pour activer les reçus automatiques par e-mail lors des paiements ou remboursements Stripe, activez **Customer emails → Successful refunds** dans **Stripe Dashboard → Settings → Business settings**. Consultez le [Guide des Remboursements Stripe](https://support.stripe.com/questions/how-to-issue-a-refund).
