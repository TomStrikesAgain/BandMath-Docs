---
sidebar_position: 1
---
# La Première Tournée : Guide Rapide

Prêt à prendre la route ? Voici un parcours rapide en 5 minutes des fonctionnalités essentielles de BandMath pour bien démarrer votre première tournée.

:::tip Vous utilisez BandMath en tant que Salle (`Venue`) ou `Tour Manager` ?
Si vous gérez une salle de concert, organisez des dates ou accompagnez plusieurs artistes en tournée, BandMath propose un espace dédié à 3 onglets pour la billetterie sur place, les terminaux QR à la porte, le mode **Bouncer** et la clôture multi-groupes. Consultez directement le [Guide Rapide : Salles & Tour Managers](./03_Venues_and_Tour_Managers.md).
:::

## 1. Naviguer dans l'Espace Groupe à 5 Onglets

Lorsque vous vous connectez avec le type de compte **Groupe (`Band`)**, la barre de navigation inférieure donne accès à toute votre gestion de tournée :
* **Accueil (`Home`) :** Votre **Fil d'opérations (`Transaction Feed`)** en direct, ainsi que le bouton **Ajouter une écriture (`[ + ADD ENTRY ]`)** pour enregistrer dépenses, revenus et virements.
* **Boutique (`Shop` — `Merch Stand`) :** Votre caisse point de vente (POS) sur place et votre gestionnaire d'inventaire **Merch Warehouse**.
* **Concerts (`Events`) :** Votre **Liste de Concerts (`Events List`)**, votre **Calendrier de Groupe (`Band Calendar`)**, votre **Organisateur de Setlists (`Setlist Organizer`)**, les liens de billetterie en ligne et la **Salle de Clôture (`Closing Room`)**.
* **Soldes (`Standings`) :** Les balances de chaque membre en temps réel, le **Compte du Groupe (`Band Bank`)**, la **Caisse (`Cashbox`)**, la **Réserve TVA (`VAT Bank`)** et le **Règlement Automatisé des Dettes (`Automated Debt Settlement`)**.
* **Panier (`Cart`) :** Votre panier d'encaissement en direct pour facturer les fans via **Tap to Pay**, **Stripe QR Codes** ou **Espèces (`Cash`)**.

## 2. Enregistrer une Dépense (`Expense`)

Quelqu'un a payé le plein d'essence du van ?
1. Ouvrez l'onglet **Accueil (`Home`)** et appuyez sur **Ajouter une écriture (`[ + ADD ENTRY ]`)**.
2. Sélectionnez **Dépense (`Expense`)**.
3. Choisissez *qui a payé* (`Paid by` — un membre, le **Compte du Groupe (`Band Bank`)** ou la **Caisse (`Cashbox`)**), indiquez la description (ex. `Essence`) et le montant, puis cochez les membres concernés par le partage sous *qui doit* (`Who owes`).
4. Ajoutez une photo du ticket de caisse.
5. BandMath répartit automatiquement la dépense (en ajustant les centimes impairs via l'algorithme [Penny Catcher](../Features/06_The_Penny_Catcher.md)) et met à jour les soldes de chacun.
6. Vérifiez le résultat dans le fil d'opérations sur **Accueil (`Home`)** et dans l'onglet **Soldes (`Standings`)**.

![Log Expense](./assets/log-expense.png)

## 3. Remplir votre Stock Merch (`Merch Warehouse`)

Avant de vendre du merchandising au concert, configurez votre catalogue et votre stock dans **Boutique (`Shop` → `Merch Warehouse`)** :

1. **Créer des Types d'Articles (`Merch Types`) :** Définissez vos supports — T-shirts, sweats à capuche, vinyles, casquettes, briquets ou affiches de tournée. Les catégories sont personnalisables et illimitées.

![Create Merch Types](./assets/create-items-1.png)

2. **Ajouter des Visuels (`Designs`) :** Associez un nom et un visuel à chaque produit — ou validez directement pour utiliser un visuel par défaut.

![Add Designs](./assets/add-designs.png)

3. **Ajouter le Stock (`Inventory`) :** Choisissez le type de produit et le visuel, saisissez le coût de fabrication unitaire et le prix de vente, puis renseignez les quantités par taille (les articles sans taille comme les vinyles ou casquettes utilisent `N/A`).

![Add Inventory Flow](./assets/add-inventory-flow.png)

## 4. Encaisser une Vente au Stand Merch (`Merch Stand`)

À la table de merch après le set :
1. Ouvrez l'onglet **Boutique (`Shop` — `Merch Stand`)**.
2. Appuyez sur les articles et les tailles souhaités pour les ajouter à votre **Panier (`Cart`)**.

![POS Add to Cart](./assets/pos-add-to-cart.png)

3. Ouvrez l'onglet **Panier (`Cart`)**, sélectionnez le mode de paiement (**Espèces (`Cash`)**, **Tap to Pay** ou **Stripe QR Code**), puis appuyez sur **Encaisser (`Checkout`)**.

![POS Checkout](./assets/pos-checkout.png)

BandMath déduit automatiquement les articles du stock, met de côté la taxe configurée dans la **Réserve TVA (`VAT Bank`)**, et crédite le bénéfice net à vos membres.

![POS Log Sale](./assets/pos-log-sale.png)

## 5. Clôturer le Concert & Consulter les Soldes (`Standings`)

En fin de soirée :
* Ouvrez l'onglet **Concerts (`Events`)** pour régler les entrées en porte, frais partagés et pourcentages de salle dans la **[Salle de Clôture (`Closing Room`)](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md)**.
* Ouvrez l'onglet **Soldes (`Standings`)** pour utiliser le **[Règlement Automatisé des Dettes (`Automated Debt Settlement`)](../Features/01_The_Ledger.md)** — qui calcule le nombre minimum exact de virements nécessaires pour que tout le groupe soit à zéro.

![Standings Summary](./assets/standings-summary.png)
