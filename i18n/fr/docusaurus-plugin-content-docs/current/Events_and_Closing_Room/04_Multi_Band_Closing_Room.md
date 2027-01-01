---
sidebar_position: 6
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

## 2. Garanties, Pot Commun, Dons (`Donations`) & Pourcentages Merch de Salle

Dans **`DEAL SHEET`**, les organisateurs combinent proprement partages de billetterie, cachets fixes, frais partagés, **Dons (`Donations`)** du public et commissions merch :

* **Cachets Fixes & Location de Salle (`$ FLAT FEE`) :** Définissez des montants rapides (`€100`, `€200`, `€300`, `€500` ou `Custom`) et précisez s'ils sont payés par la **Salle (`Venue`)** ou le **Promoteur (`Promoter`)**.

![Flat Guarantee Term Sheet](./assets/flat-deal-term.png)

* **Coûts de Production Partagés (Workflow en 2 étapes) :**
  1. Ouvrez **`BILL & INFO`** → appuyez sur **`+ ADD`** → **`Sound / Crew`** pour ajouter l'ingénieur du son, la sécurité ou un technicien de production au concert.
  2. Ouvrez **`DEAL SHEET`** → appuyez sur **`SWITCH`** pour sélectionner la fiche de deal de ce technicien → appuyez sur **`FLAT PAY`** → choisissez **`Shared Across Bands`** afin de répartir équitablement ce coût de production entre les groupes à l'affiche (avec arrondi automatique au centime via **[Penny Catcher](/fr/docs/Ledger_and_Treasury/The_Penny_Catcher)** et rééquilibrage en direct si un groupe rejoint le concert en cours de soirée).
* **Pot Commun, `EXTRA PAY` & Dons (`Donations` — `1/N`, `%`, Fixe) :** Répartissez les coûts de production partagés ou recettes communes — y compris les **`Donations`** (pourboires de concert et entrées à prix libre enregistrés via **`+ INCOME`**) — sur l'affiche avec arrondi automatique au centime via **[Penny Catcher](/fr/docs/Ledger_and_Treasury/The_Penny_Catcher)** et rééquilibrage en direct si un groupe rejoint le concert en cours de soirée. Dans **`DEAL SHEET`**, **`EXTRA PAY`** (ainsi que le raccourci bonus bar sur la carte artiste) ouvre **`ADD SHOW POT INCOME`** avec calculateur de pourcentage, curseur et auto-équilibrage.
* **Feuille de Répartition Billetterie (`TICKET SPLIT` — `WEB SALES` & `DOOR SALES`) :** Toujours visible dans **`DEAL SHEET`** juste après **`MERCH CUTS`**, **`TICKET SPLIT`** permet à l'organisateur de répartir la billetterie en ligne et sur place sur toute l'affiche en une seule passe :
  * **Onglets Indépendants `WEB SALES` & `DOOR SALES` :** Basculez entre les préventes en ligne et les ventes à la porte avec le compteur de billets et les totaux Net/Brut en direct.
  * **Base de Calcul (`Net of VAT` / `Gross` + `Deduct Stripe`) :** Choisissez si le partage s'applique avant ou après la TVA billetterie et si les frais Stripe sont déduits avant répartition.
  * **`SHOW FORMULA PRESETS` :**
    * **`100% Own Links`** *(Web Sales)* : Chaque participant coché conserve 100 % des billets vendus via son propre **[lien d'attribution promoteur](/fr/docs/Events_and_Closing_Room/Online_Ticketing_and_Promoter_Links)**.
    * **`Split Evenly`** : Divise la cagnotte à parts égales entre tous les participants cochés (le reliquat d'arrondi revient à l'organisateur).
    * **`Pro-Rata by Sales`** : Pondère la part de chaque participant au prorata de ses ventes via lien d'attribution (avec repli sur un partage égal tant qu'aucune vente par lien n'est enregistrée).
    * **`Custom`** : Définissez un pourcentage exact par groupe, `Venue House Cut`, `Promoter` ou `Tour Manager` ; si le total dépasse 100 %, le bouton passe à **`BALANCE`** pour rééquilibrer à 100 %.
  * **`House Remainder` & `✓ APPLY DEALS` :** Cochez/décochez les participants, suivez **`Assigned`** vs. **`House Remainder`** en direct et appuyez sur **`✓ APPLY DEALS`** pour appliquer ces termes sur chaque feuille de deal.

![Feuille Ticket Split](./assets/ticket-split-sheet.png)
* **Pourcentages Merch de Salle (`Venue Merch Cuts` / Hall Fees) & Détails (`MERCH CUTS`) :** Les **`Promoters`**, **`Venues`** et **`Tour Managers`** disposent tous de la configuration complète **`MERCH CUTS`** directement dans **`DEAL SHEET`** *(note : le contrôle `MERCH CUTS` se déverrouille automatiquement dès qu'au moins un groupe possédant des catégories de merch a rejoint l'affiche)*. Configurez des pourcentages de salle prédéfinis ou personnalisés (**`10%`**, **`15%`**, **`20%`**, **`25%`**, **`Custom`**), activez/désactivez **`Net of Tax`** et **`Less Stripe`**, et sélectionnez exactement les catégories de merch concernées par groupe dans **`VENUE MERCH CUTS (HALL FEES)`**. BandMath agrège les commandes merch POS enregistrées dans la **Merch Window** configurée et vérifie les totaux exacts article/coût d'achat/bénéfice dans **`MERCH BREAKDOWN`**.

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
* Chaque bénéficiaire externe (**Venue**, **Promoter**, **Tour Manager**) et chaque **Band** reçoit un titre de ventilation adapté à son rôle (par ex. `VENUE SETTLEMENT BREAKDOWN — <NAME>`) avec les paiements affichés depuis sa perspective positive (`+`) et les lignes de frais partagés vides (`€0.00`) masquées.
* Si les termes du deal, la cagnotte partagée ou les statuts de règlement changent après l'envoi, BandMath affiche un **badge de reçu de clôture obsolète** pour rappeler au responsable de renvoyer les relevés à jour.

:::tip Groupes en Tournée Internationale (Devise de Base Différente)
Parce qu'une Closing Room multi-groupes opère dans une seule devise partagée, les groupes internationaux de passage utilisant une autre Devise de Base restent sous forme de **créneaux hors-ligne / non liés** sur la `Deal Sheet` de l'organisateur avec leur adresse e-mail. Ils reçoivent tout de même l'**`Event Closing Statement`** complet et détaillé par e-mail dans la devise locale du concert et enregistrent leur cachet converti dans leur propre grand livre en Devise de Base ! Consultez **[Tournées Multi-Devises](/docs/Touring_Playbooks/cross-border-touring-one-home-currency#b-foreign-venue-closing-rooms-vs-diy-headline-shows-abroad)**.
:::
