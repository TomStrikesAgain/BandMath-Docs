---
sidebar_position: 5
sidebar_label: Feuille de Deal multi-groupes
---
# Comment régler une Feuille de Deal multi-groupes (Cachet garanti vs. Partage d'entrée)

Régler une soirée de concert avec plusieurs groupes ne devrait jamais se terminer à 2 h du matin autour d'un tableur cassé ou de notes griffonnées. Que vous soyez **Promoteur**, **Salle**, **Tour Manager** ou **Groupe**, la **Salle de Clôture** de BandMath (`Event Details` → **`DEAL SHEET`**) agit comme un calculateur de règlement de concert et de partage d'entrée en direct—transformant ventes de billets, cachets garantis, location de salle, commissions merch et pourboires partagés en une **Feuille de Deal** vérifiée.

![Feuille de Deal Organisateur](./assets/closing-room-deal-sheet.png)

:::tip
Toutes les fonctions de base de la **Salle de Clôture** et de la **Feuille de Deal** sont **gratuites à vie (`0 €`)**—découvrez les fonctionnalités complètes sur [itsbandmath.com/features](https://itsbandmath.com/features) et les offres sur [itsbandmath.com/pricing](https://itsbandmath.com/pricing).
:::

---

## 1. Choisir la bonne structure : Cachet garanti vs. Partage d'entrée vs. Hybride

Dans **`DEAL SHEET`**, les organisateurs configurent les conditions exactes de chaque groupe selon quatre modèles pris en charge :

* **Cachet garanti (`$ FLAT FEE`) :** Un montant minimum fixe versé par la **Salle** ou le **Promoteur** quelle que soit l'affluence (avec montants prédéfinis ou personnalisés). Idéal pour sécuriser les frais de route d'un groupe en tournée.
* **Partage d'entrée (`%` / Door Split) :** Une répartition en pourcentage de la recette nette de billetterie et des **Billets sur place** (après taxes de billetterie configurées et frais Stripe). Parfait pour les plateaux locaux et soirées à risque partagé.
* **Hybride Cachet garanti + Partage d'entrée :** Associe un socle **`$ FLAT FEE`** garanti à un bonus en pourcentage dès que la recette nette dépasse le seuil convenu.
* **Location de salle fixe (Flat Room Rent) :** Déduit un coût fixe de location de salle de la recette avant de répartir le solde entre promoteur et groupes.

![Conditions de Cachet Garanti](./assets/flat-deal-term.png)

---

## 2. Intégrer la Commission Merch et la Fenêtre Merch

Contrairement aux tableurs où le stock de tournée se mélange avec les ventes du soir, BandMath relie automatiquement le merch au bon concert :

1. **Attribution par Fenêtre Merch (`Merch Window`) :** Chaque concert définit sa fenêtre (par défaut `15 h 00 – 4 h 00`, ajustable pour les matinées ou festivals). Chaque vente **`Cash`** ou **`Card`** encaissée dans cette fenêtre est rattachée au **`MERCH BREAKDOWN`** du concert.
2. **Calcul sur le net hors taxe :** Lorsqu'une **Salle**, un **Promoteur** ou un **Tour Manager** configure une **Commission Merch (`MERCH CUTS`)**, BandMath applique le pourcentage sur le net—hors TVA (`Réserve TVA`) et hors frais Stripe—afin que le groupe ne paie jamais de commission sur la TVA collectée.

![Commission Merch Salle](./assets/venue-merch-cuts-sheet.png)

![Détail Merch du Concert](./assets/event-merch-breakdown.png)

---

## 3. Gérer « Le Chapeau » (Pot commun & Pourboires)

Lorsqu'une soirée collecte des pourboires ou une cagnotte partagée (**Le Chapeau** / **Donations**), BandMath isole ces montants des ventes taxables et répartit la part de chaque artiste proprement sur sa **Feuille de Deal** sans fausser la TVA.

![Hub Financier Promoteur](./assets/promoter-ledger-hub.png)

---

## 4. Confidentialité par groupe, verrous et relevés de clôture

* **Vue Organisateur vs. Vue Privée Groupe :** Les organisateurs peuvent basculer (`SWITCH`) d'un groupe à l'autre et valider la **`Settlement Checklist`**. Chaque groupe connecté ne voit que sa propre **`PRIVATE DEAL VIEW`** et son **`TOTAL DEAL PAYOUT`**, préservant la confidentialité des cachets des autres artistes.
* **Verrous & `UNMARK / REVERT` :** Une fois marqué **`SETTLED`**, le règlement est verrouillé contre toute modification accidentelle, avec une action explicite **`UNMARK / REVERT`** si une correction s'avère nécessaire.
* **Envoi des relevés officiels :** Appuyez sur **`SEND CLOSING STATEMENTS`** pour envoyer par e-mail le récapitulatif détaillé à chaque groupe (connecté ou invité hors ligne).

![Vue Privée Feuille de Deal Groupe](./assets/band-deal-sheet.png)

Pour le guide détaillé pas à pas, consultez [La Salle de Clôture Multi-Groupes](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md), ou comparez les formules sur [itsbandmath.com/pricing](https://itsbandmath.com/pricing).
