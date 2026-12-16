---
sidebar_position: 4
sidebar_label: Promoteurs, Salles & Tour Managers
---
# Guide Rapide : Promoteurs, Salles & Tour Managers

BandMath n'est pas réservé aux groupes sur scène : il est conçu pour les **Promoteurs Indépendants (`Promoter`)**, les **Responsables de Salle (`Venue`)** et les **Tour Managers (`Tour Manager`)** qui programment des affiches, posent des options (`holds`), dotent les guichets d'entrée, scannent les billets QR à la porte et règlent la soirée en loge.

Lorsque vous créez ou basculez vers un espace **`Promoter`**, **`Venue`** ou **`Tour Manager`** (via le Menu Hamburger **`≡` → `Switch Workspace`**), BandMath passe sur un **Hub Billetterie & Règlements à 3 Onglets**.

---

## 1. La Barre Billetterie & Règlements à 3 Onglets

Les organisations externes n'ont pas besoin de grilles de tailles de T-shirts à l'écran lorsque les portes ouvrent. Votre barre de navigation inférieure vous donne un accès instantané à trois onglets dédiés :

1. **`Ledger` (Icône Liste) :** Grand livre financier multi-concerts filtrable par **`OPEN`**, **`SETTLED`** et **`ALL`** (ainsi que par plage de dates comme **`ALL TIME`**). Affiche en un coup d'œil vos indicateurs **`PROMOTER / VENUE / TOUR MGR TAKE-HOME`**, **`BAND PAYOUTS`**, **`CREW PAYOUTS`** et **`CASHBOX & ACTIVE TILLS`** en direct, avec filtrage instantané et **`VIEW SETTLED LEDGER`**.

![Promoter Ledger Hub](./assets/promoter-ledger-hub.png)

2. **`Calendar / Shows` (Icône Calendrier) :** Calendrier mensuel et **`2 WEEKS`** codé par couleur (`LIVE SHOW`, `HOLD / PRIVATE EVENT`, `OFF DAY / BLACKOUT` ou `DARK DAY`), agenda **`TODAY`** avec **`+ ADD`** (`New Schedule Item`), recherche dans les concerts à venir et passés, et accès direct aux fiches **Event Details** multi-groupes.

![Promoter Shows Calendar](./assets/promoter-shows-calendar.png)

3. **`Staff` (`Staff & Box Office Tills` — Icône Caisse) :** Gérez les connexions du personnel de guichet et les **Terminaux Matériels (`Hardware Terminals`)** appairés. Appuyez sur **`+ ADD TILL`** pour intégrer un membre du staff via un `6-character Till Code`, appairer des appareils d'entrée dédiés (`QR / RE-PAIR`), inspecter les shifts de caisse actifs (**`CHECK IN / CASH DROP`**) ou dissocier (**`UNPAIR`**) des appareils à tout moment.

![Promoter Staff & Box Office Tills](./assets/promoter-staff-tills.png)

---

## 2. Compte Marchand Dédié, Réglages & `6-Character Till Codes`

Même si vous n'êtes pas un groupe multi-membres, BandMath provisionne en arrière-plan un **Compte Marchand & Cashbox** dédié pour chaque espace **`Promoter`**, **`Venue`** et **`Tour Manager`**.

Ouvrez **`Menu (≡)` → `Settings`** pour basculer entre les réglages de l'organisation (**`VENUE SETTINGS` / `PROMOTER SETTINGS`**) et **`USER SETTINGS`** (où les opérateurs commerciaux peuvent également choisir leur **`Organization Role Badge`** : **`VENUE`**, **`PROMOTER`** ou **`TOUR MANAGER`**) :
* **Profil & Coordonnées :** Enregistrez le nom de l'organisation, la ville/le lieu, le nom du contact et le numéro de téléphone.
* **Spécifications Techniques Salle par défaut (`House Tech Specs`) :** Les espaces **`Venue`** peuvent importer une fois leur fiche technique / plan de scène (`PDF`, `PNG`, `JPG`, `WEBP`) dans **`USER SETTINGS`** pour l'associer automatiquement à chaque **`SHOW CALL SHEET`**.
* **Marchand & Facturation (`Stripe Payouts Connected`) :** Connectez Stripe pour réclamer les préventes en ligne et accepter le **Tap to Pay** sans contact à l'entrée avec **0% de commission BandMath**. Gérez votre formule (**`€99/mo`** Promoter / Venue / Tour Manager Merchant jusqu'à 200 billets numériques/concert, **`€249/mo`** Pro pour les salles & festivals `200+`, ou **`€100`** **`BOOTSTRAPPER LIFETIME`** à vie) sur `account.itsbandmath.com`.
* **`Base Currency` (`HOME CURRENCY 🔒 LOCKED`) :** Se verrouille sur votre Devise de Base dès le début de l'activité comptable.

![Organization Role Badge in User Settings](./assets/external-user-settings.png)

* **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`) :** Sous **`USER SETTINGS`**, les agents d'entrée ou opérateurs de caisse embauchés peuvent saisir un **code Till à 6 caractères** pour rattacher leur propre téléphone directement comme **`DOOR STAFF / BOX OFFICE`** sans accéder aux versements admin ni aux réglages bancaires.

![Door Staff Settings & Till Code Entry](./assets/door-staff-settings.png)

:::note Création de Concert & Règlement Gratuits
Tout espace **`Promoter`**, **`Venue`**, **`Tour Manager`** ou **`Band`** gratuit peut créer des concerts, partager des codes Show à 6 caractères, planifier des options (`Holds`) et jours off (`Dark Days`), et effectuer l'ensemble des calculs de règlement dans la Closing Room sans aucun frais. Un abonnement Marchand et un compte Stripe connecté ne sont requis que pour encaisser des paiements par carte en direct (Billetterie Prévente en Ligne ou Tap to Pay).
:::

---

## 3. Workflow Type du Soir de Concert

### Étape 1 : Créer des Options (`Holds`) ou Concerts sur votre Calendrier
* **Poser une Option (`Hold`) :** Appuyez sur **`+ ADD`** sur n'importe quelle date (`New Schedule Item`) pour enregistrer un **`DATE HOLD`** ou **`OFF DAY`** (`DARK DAY`), définir des règles de récurrence (`ONCE`, `WEEKLY`, `2 WEEKS`, `MONTHLY`) et conserver les coordonnées salle/agent et notes d'avancée.
* **Créer un Concert & Inviter Groupes / Salles :** Créez directement le concert (`Live Show`) en configurant les tarifs de billets, le taux de taxe et l'affiche. BandMath génère un **Code d'Invitation Groupe à 6 Caractères (`6-Character Band Invite Code`)** unique pour chaque créneau de groupe sur **`BILL & INFO`** (les groupes rejoignent via **`Events` → `JOIN SHOW`**), ainsi qu'un **`VENUE INVITE CODE`** en appuyant sur la ligne **`VENUE`** dans **`BILL & INFO` → `SHOW CALL SHEET`** si aucun espace `Venue` n'est encore connecté. Une fois les créneaux renseignés, appuyez sur n'importe quelle ligne pour télécharger/copier les **Fiches Techniques** ou exporter le PDF **`SHOW SCHEDULE`** en 1 page (`Download PDF` / `Copy PDF Link`).

![Tour Manager Shows Calendar](./assets/tm-shows-calendar.png)

### Étape 2 : Assigner les Terminaux & le Personnel d'Entrée
Appairez un téléphone dédié à l'entrée via **`Staff & Box Office Tills` → `QR / RE-PAIR`** (sur l'écran de connexion du téléphone d'entrée, appuyez sur **`PAIR AS DOOR / BOUNCER TERMINAL`** et scannez le QR code ou saisissez le **Code d'Appairage Terminal à 6 Caractères**), ou affectez du personnel avec son propre compte via **`+ ADD TILL`** (`Settings` → `USER SETTINGS` → `JOIN ORGANIZATION WITH TILL CODE`). Les organisateurs auditent le fond de caisse initial et les ventes espèces/carte en direct de chaque caisse dans **`Event Details` → `TICKETS` → `SHIFT REPORTS`** ou **`Staff & Box Office Tills` → `CHECK IN / CASH DROP`**.

### Étape 3 : Réclamer la Billetterie en Ligne & Suivre l'Attribution
Appuyez sur **`Claim Online Ticketing`** dans l'onglet **`TICKETS`** (modifiable tant que `0` billet a été vendu ; verrouillé définitivement dès le billet n°1). Partagez les visuels **`Black QR Code`**, **`White QR Code`** ou les liens suivis **`?ref=`** pour chaque groupe, promoteur, salle et tour manager directement depuis **`Share Ticket Link`**.

### Étape 4 : Configurer les Feuilles de Deal, Clôturer la Salle & Envoyer les Relevés
Dans l'onglet **`DEAL SHEET`** d'**Event Details** :
* Utilisez **`SWITCH`** (`Deal sheet X of Y`) pour passer de la vue maître Salle/Promoteur à chaque groupe à l'affiche.
* Ajoutez des cachets fixes **`$ FLAT FEE`** ou des **Pourcentages Merch Salle (Hall Fees)** par catégorie de merch *(le panneau `MERCH CUTS` se déverrouille automatiquement sur les Deal Sheets `Promoter`, `Venue` et `Tour Manager` dès qu'au moins un groupe possédant des catégories de merch rejoint l'affiche)*, personnalisez la **Fenêtre Merch (`Merch Window`)** (`Evening 3 PM – 4 AM`, `Weekend Festival 48h`, etc.) et enregistrez les paiements via **`Band Bank`** ou **`Cashbox`** (la caisse physique du soir).
* Appuyez sur **`Email Final Closing Receipts`** pour envoyer des relevés de clôture détaillés et cloisonnés par confidentialité à la Salle (`Venue`), au `Tour Manager`, au Promoteur (`Promoter`) et à chaque groupe à l'affiche.

Pour découvrir tous les mécanismes multi-groupes, poursuivez vers [Créer & Rejoindre des Concerts Multi-Groupes](../Events_and_Closing_Room/01_Creating_and_Joining_Shows.md).
