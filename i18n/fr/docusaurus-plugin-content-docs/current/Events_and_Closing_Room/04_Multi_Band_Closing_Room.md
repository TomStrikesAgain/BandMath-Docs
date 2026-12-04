---
sidebar_position: 4
sidebar_label: La Closing Room & Règlements
---
# La Closing Room Multi-Groupes & Règlement de Fin de Soirée

En fin de soirée, régler la feuille de route ne devrait pas exiger un tableur bancal ni des reçus griffonnés sur un coin de table. La **Closing Room** de BandMath (`Event Details` → **`DEAL SHEET`**) relie le **Promoteur (`Promoter`)**, la **Salle (`Venue`)**, le **`Tour Manager`** et chaque **Groupe (`Band`)** à l'affiche dans un seul grand livre de règlement partagé et mathématiquement vérifié.

![Promoter Master Deal Sheet](./assets/closing-room-deal-sheet.png)

---

## 1. Feuille Maître Organisateur vs. Vue Confidentielle Groupe

Tous les participants n'ont pas à voir le cachet d'un autre groupe :
* **Feuille Maître Organisateur (`Promoter`, `Venue`, `Tour Manager`) :** Propose un menu déroulant **`SWITCH`** (`Deal sheet 5 of 6`) pour basculer entre la synthèse Promoteur/Salle et la feuille de deal individuelle de chaque groupe, gérer les cachets fixes **`$ FLAT FEE`**, inspecter les pourcentages merch de salle détaillés, cocher la **`Settlement Checklist (Nightly Closeout)`**, éditer la **`Merch Window`**, enregistrer les écritures **`CASHBOX & NIGHTLY CLOSEOUT`** (`+ INCOME`) et envoyer les relevés de clôture.
* **Vue Confidentielle Groupe (`Band Privacy View`) :** Affiche **`PRIVATE DEAL VIEW • MANAGED BY ...`** avec les parts transparentes de votre groupe (`Web Ticket Sales`, `Door Sales`, `Venue Merch Cut`), **`TOTAL DEAL PAYOUT`**, le statut de règlement (**`SETTLED`**) et la **`Merch Window`** active, tout en gardant confidentiels les montants privés des autres groupes.

![Band Private Deal Sheet View](./assets/band-deal-sheet.png)

---

## 2. Garanties, Pot Commun & Pourcentages Merch de Salle

Dans **`DEAL SHEET`**, les organisateurs combinent proprement partages de billetterie, cachets fixes, frais partagés et commissions merch :

* **Cachets Fixes & Location de Salle (`$ FLAT FEE`) :** Définissez des montants rapides (`€100`, `€200`, `€300`, `€500` ou `Custom`) et précisez s'ils sont payés par la **Salle (`Venue`)** ou le **Promoteur (`Promoter`)**.

![Flat Guarantee Term Sheet](./assets/flat-deal-term.png)

* **Pot Commun du Concert (`1/N`, `%`, Fixe) :** Répartissez les coûts de production partagés (ingénieur du son, sécurité, catering) ou recettes communes sur l'affiche avec arrondi automatique au centime via **[Penny Catcher](../Features/06_The_Penny_Catcher.md)** et rééquilibrage en direct si un groupe rejoint le concert en cours de soirée.
* **Pourcentages Merch de Salle (`Venue Merch Cuts` / Hall Fees) & Détails :** Lors de la gestion du deal d'un groupe dans **`DEAL SHEET`** (sélectionnez un groupe via **`SWITCH`** lorsque vous opérez sur une feuille de deal Salle ; les synthèses Promoteur autonomes se concentrent sur les répartitions billetterie/garanties plutôt que sur les pourcentages merch maison), les organisateurs côté salle peuvent configurer des pourcentages prédéfinis ou personnalisés (**`10%`**, **`15%`**, **`20%`**, **`25%`**, **`Custom`**), activer/désactiver **`Net of Tax`** et **`Less Stripe`**, et sélectionner exactement les catégories de merch concernées par groupe dans **`VENUE MERCH CUTS (HALL FEES)`**. BandMath agrège les commandes merch POS enregistrées dans la **Merch Window** configurée et vérifie les totaux exacts article/coût d'achat/bénéfice dans **`MERCH BREAKDOWN`**.

![Venue Merch Cuts Sheet](./assets/venue-merch-cuts-sheet.png)

![Event Merch Breakdown Sheet](./assets/event-merch-breakdown.png)

---

## 3. Compensation Multi-Dépositaires & Inscription au Grand Livre

Parce que les billets peuvent être vendus en ligne par un organisateur et à la porte par plusieurs dépositaires, les feuilles de deal calculent automatiquement les enveloppes de règlement nettes — créditant parts de billetterie et garanties tout en déduisant frais de production partagés, pourcentages merch salle et toutes espèces/cartes porte déjà encaissées par cette partie.

Lorsqu'un élément de règlement est marqué comme réglé (`SETTLED`) :
* **Suivi de Garde (`Cash` vs. `Bank Transfer` / Garde Mixte) :** Précisez si les fonds ont atterri sur **`Band Bank`**, dans **`Cashbox`** ou dans la poche d'un membre actif du groupe.
* **Synchronisation Instantanée du Grand Livre :** Le **`Transaction Feed`** et **`Standings`** de votre groupe se mettent à jour automatiquement (`Show Payout` + garde `Cashbox` / membre), supprimant toute double saisie.

---

## 4. Envoi des Relevés de Clôture Finaux en 1 Tap

Une fois la **`Settlement Checklist`** terminée, le responsable de clôture appuie sur **`Email Final Closing Receipts`** tout en bas de **`DEAL SHEET`** :
* BandMath envoie par e-mail des relevés de clôture HTML prêts pour la comptabilité et cloisonnés par confidentialité à la Salle (`Venue`), au Promoteur (`Promoter`), au `Tour Manager` et à chaque groupe à l'affiche (y compris les créneaux hors-ligne/non liés disposant d'une adresse e-mail de contact).

:::tip Groupes en Tournée Internationale (Devise de Base Différente)
Parce qu'une Closing Room multi-groupes opère dans une seule devise partagée, les groupes internationaux de passage utilisant une autre Devise de Base restent sous forme de **créneaux hors-ligne / non liés** sur la `Deal Sheet` de l'organisateur avec leur adresse e-mail. Ils reçoivent tout de même l'**`Event Closing Statement`** complet et détaillé par e-mail dans la devise locale du concert et enregistrent leur cachet converti dans leur propre grand livre en Devise de Base ! Consultez **[Tournées Multi-Devises](../Advanced_Workflows/02_Multi_Currency_Touring.md#b-foreign-venue-closing-rooms-vs-diy-headline-shows-abroad)**.
:::
