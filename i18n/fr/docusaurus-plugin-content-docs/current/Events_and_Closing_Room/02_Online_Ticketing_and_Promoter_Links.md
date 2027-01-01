---
sidebar_position: 4
sidebar_label: Billetterie en Ligne & Liens Promo
---
# Billetterie en Ligne, Verrouillage au 1er Billet & Liens d'Attribution Promoteur

Sur les tournées DIY et indépendantes, la personne qui crée l'événement dans le calendrier n'est pas toujours le marchand qui encaisse les préventes en ligne. Parfois le **Promoteur (`Promoter`)** gère les préventes, parfois la **Salle (`Venue`)** tient la billetterie, et parfois la **Tête d'Affiche (`Headliner`)** s'occupe de la billetterie sur une affiche locale.

BandMath gère chacun de ces cas proprement grâce à la **Réclamation Billetterie en 3 États**, au **Tableau de Bord `TICKETS`** en direct et aux **Flyers QR d'Attribution**.

![Fan Ticketing WebCheckout](./assets/fan-ticketing-checkout.png)

---

## 1. La Réclamation Billetterie en 3 États & Verrouillage au 1er Billet (`🔒`)

Chaque événement doté de tarifs de billets passe par trois états dans l'onglet **`TICKETS`** :

### État 1 : Non Réclamée (Configuration Gratuite)
Tout espace gratuit **Band**, **Promoter**, **Venue** ou **Tour Manager** peut créer un événement et configurer les tarifs de billets, prix, jauges et le [Taux de Taxe Billetterie de l'Événement](/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe) avant qu'un marchand billetterie ne soit désigné. Tant que la billetterie en ligne n'est pas réclamée, **la vente en espèces sur place reste active ci-dessous**, tandis que la prévente en ligne et les paiements par carte nécessitent Stripe Connect.

### État 2 : Réclamée & Modifiable (`0` Billet Vendu)
Seul l'**organisateur du concert (Guichet)** disposant d'un abonnement Marchand actif et d'un compte Stripe relié — **`Promoter`**, **`Venue`**, **`Tour Manager`** ou **`Band`** — peut appuyer sur **`ACTIVER LA BILLETTERIE`** tant que **`0` billet a été vendu**. Tant qu'aucun billet n'a été vendu, le titulaire peut encore être réaffecté (`PASSER SUR MON COMPTE`).

### État 3 : Verrouillée Définitivement dès le Billet n°1 (`🔒`)
À l'instant où le **premier billet en ligne est vendu**, BandMath verrouille la billetterie en ligne (badge **`ONLINE TICKETING LOCKED`** en haut de l'onglet **`TICKETS`**) :
* Le marchand de billetterie en ligne **ne peut plus être changé** en cours de campagne, garantissant que tous les frais Stripe, réserves de TVA et recettes de prévente se rapprochent au sein d'un seul Compte Marchand de Référence.

![Event Tickets Dashboard](./assets/event-tickets-tab.png)

### Tarifs de Billets, Répartition Web vs. Porte & `SHIFT REPORTS`
Dans **`Event Details` → `TICKETS`**, suivez en direct les compteurs **`WEB SALES`**, **`DOOR SALES`** et **`CHECK-IN`** (`Scanned / Total`), inspectez **`TICKET TIERS & NET REVENUE`** (`DETAILS` → **`TICKET BREAKDOWN`** détaillant Porte Espèces/Carte vs. Web Net de Taxe & Stripe), ou appuyez sur **`SHIFT REPORTS`** pour auditer les remises d'espèces des caisses.

![Event Ticket Breakdown Sheet](./assets/event-ticket-breakdown.png)

---

## 2. Liens d'Attribution Promoteur par Groupe (`Share Ticket Link`)

Lorsque quatre groupes et un promoteur partagent une affiche, tout le monde veut des chiffres de prévente transparents : **« Combien de billets en prévente chaque groupe a-t-il réellement ramenés ? »**

![Share Ticket Link Sheet](./assets/share-ticket-link.png)

1. Connectez d'abord Stripe et activez la billetterie en ligne (`ACTIVER LA BILLETTERIE`) — **`Share Ticket Link` est verrouillé tant que la billetterie n'est pas réclamée** afin qu'aucun fan n'arrive sur un lien non configuré.
2. Appuyez sur **`Share`** sur l'événement pour ouvrir le panneau **`Share Ticket Link`**.
3. Choisissez votre **`ATTRIBUTION LINK TARGET`** (`My Link`, ou générez un lien au nom du **`Promoter`**, **`Tour Manager`** ou de la **`Venue`** connectés).
4. Appuyez sur **`Copy Link`**, **`Share Black QR Code`** *(encre foncée pour affiches claires)* ou **`Share White QR Code`** *(encre blanche sur fond transparent pour flyers sombres)* !
5. Chaque vente finalisée via ce lien crédite directement le participant correspondant sous **`WEB TICKET LINK ATTRIBUTION`** dans l'onglet **`TICKETS`** — sans avoir besoin de créer des tarifs en double. La page de billetterie fan **`tix.itsbandmath.com`** affiche également automatiquement le logo de l'organisateur dans l'en-tête au-dessus du pied de page **`BandMath Ticketing`**.
6. Ces ventes par lien alimentent également les préréglages **`100% Own Links`** et **`Pro-Rata by Sales`** dans **`DEAL SHEET` → `TICKET SPLIT`** au sein de **[La Closing Room & Règlements](/fr/docs/Events_and_Closing_Room/Multi_Band_Closing_Room)**.

![Feuille Ticket Split](./assets/ticket-split-sheet.png)

---

## 3. Classement `TOP SHARES` & Parrainage des Fans

En parallèle de l'attribution par groupe et promoteur, les acheteurs et relais locaux qui partagent leur propre lien WebCheckout grimpent dans le classement en direct **`TOP SHARES`** directement dans l'onglet **`TICKETS`** — permettant aux organisateurs de récompenser leurs meilleurs fans par des accès liste ou du merch offert au stand.
