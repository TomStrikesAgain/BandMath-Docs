---
sidebar_position: 2
sidebar_label: Types de Compte & Créer un Groupe
---
# Choisir votre Type de Compte & Créer un Groupe

Bienvenue sur BandMath ! Que vous jouiez dans un groupe indépendant en tournée, organisiez des dates en club, gériez une salle de concert indépendante ou encadriez des tournées multi-groupes, BandMath adapte votre espace de travail à votre rôle exact le soir du concert.

## 1. Se Connecter (Email OTP sans Mot de Passe, Google, Mot de Passe & Appairage Terminal)

Lorsque vous ouvrez l'application BandMath (ou visitez **[account.itsbandmath.com](https://account.itsbandmath.com)** pour la facturation web), vous pouvez vous connecter via :
* **Vérification Email sans Mot de Passe :** Saisissez votre adresse e-mail et appuyez sur **`Continue`** pour vous authentifier via un code de vérification / OTP par e-mail — idéal pendant un chargement bruyant.
* **Connexion avec Google :** Authentification OAuth en un clic liée à votre adresse e-mail.
* **Email + Mot de Passe :** Connexion classique déployable via **`Login with Password`**.
* **`PAIR AS DOOR / BOUNCER TERMINAL` :** Appairage instantané d'un terminal par QR code pour les téléphones de billetterie et tablettes d'entrée, sans saisir d'identifiants personnels.

![Login / Sign Up](./assets/login-screen.png)

## 2. Espaces de Travail & Types de Compte (`Artist`, `Promoter`, `Venue`, `Tour Manager`)

BandMath prend en charge quatre rôles d'espace de travail organisationnels — plus un accès ciblé **Door / Box Office Staff** :
* **Band / Artist (Par défaut) :** Débloque l'espace complet à 5 onglets (**`Balances`**, **`Activité`**, **`Ajouter`**, **`Boutique`**, **`Concerts`**), ainsi que le menu hamburger (`≡`) avec **`Stock Merch`**, **`Organiseur de setlist`**, **`Paramètres`** et **`Switch Workspace`**.
* **`Promoter` :** Débloque un espace dédié à 3 onglets pour la billetterie et les règlements (**`Ledger`**, **`Shows Calendar`**, **`Staff & Box Office Tills`**) afin de programmer des affiches, définir des cachets fixes, encaisser les recettes au guichet, gérer les terminaux d'entrée appairés et émettre les relevés de clôture.
* **`Venue` :** Débloque le même hub rationalisé à 3 onglets dédié aux opérations de porte et règlements, pensé pour le calendrier maison de la salle, les frais de salle / **Commissions Merch** et la **Salle de Clôture**.
* **`Tour Manager` :** Débloque l'espace à 3 onglets conçu pour l'avancée des dates, la gestion du pot commun sur les affiches multi-groupes et la vérification des paiements.

### Choisir votre rôle (`Which are you?`)
Juste après l'inscription, choisissez **`A Band`**, **`A Venue`**, **`A Promoter`**, **`A Tour Manager`** ou **`Join with Invite Code (Band or Staff)`**.

![Sélection du Rôle (Which are you?)](./assets/onboarding-which-are-you.png)

### Configuration d'une organisation externe (`Venue`, `Promoter`, `Tour Manager`)
Sélectionner **`A Venue`**, **`A Promoter`** ou **`A Tour Manager`** ouvre un écran de configuration simplifié (nom de l'organisation, votre nom et numéro de contact facultatif pour le jour du concert) avant d'arriver sur votre hub à 3 onglets.

![Configuration du Compte Salle](./assets/onboarding-venue-setup.png)

### Branche Groupe (`Creating a new band` vs. `Joining an existing band`)
Sélectionner **`A Band`** vous permet soit de démarrer un nouvel espace groupe, soit de rejoindre un groupe existant avec un code d'invitation à 6 caractères.

![Choix d'Onboarding Groupe](./assets/onboarding-band-choice.png)

:::tip Changez d'Espace de Travail à Tout Moment (`Switch Workspace`)
Vous portez plusieurs casquettes sur votre scène locale — par exemple bassiste dans deux groupes tout en programmant des soirées le week-end ? Ouvrez le **Menu Latéral (`≡`)** en haut à droite et appuyez sur **`Switch Workspace`** pour basculer librement entre vos profils **`Artist`**, **`Promoter`**, **`Venue`** et **`Tour Manager`** sous un seul identifiant. Consultez le [Guide Rapide : Promoteurs, Salles & Tour Managers](/fr/docs/Getting_Started/Venues_and_Tour_Managers) pour les workflows d'organisation externe.
:::

## 3. Configurer le Profil de votre Groupe (Onboarding en 2 Étapes & Logo du Groupe)

Lors de la création d'un nouvel espace **Band** (à l'inscription ou via **`Create new band`**), BandMath vous guide via un **assistant d'onboarding rapide en 2 étapes** :

### Étape 1 : Détails du groupe, devise de base et logo
Saisissez le nom de votre groupe, votre nom d'affichage en tant que membre, choisissez votre **Devise de Base** (**`Base Currency`** : `EUR €`, `USD $`, `GBP £`, etc.) et appuyez éventuellement sur **`ADD LOGO`** pour importer un **Logo du Groupe** (`PNG`, `JPG` ou `WebP`). Votre logo s'affiche automatiquement en haut de vos **PDF de Setlist** imprimables d'une page — et vous pouvez l'importer, le remplacer ou le supprimer à tout moment dans **`Menu (≡)` → `Paramètres` → `BAND SETTINGS` → `Band Details`**.

![Configuration du Groupe & Logo](./assets/onboarding-new-band.png)

### Étape 2 : Effectif & Charte du Groupe
Ajoutez immédiatement vos coéquipiers en tant que [Profils non inscrits (`Shadow Profiles`)](/fr/docs/Team_Management/Shadow_Profiles) (chacun avec un code d'invitation à 6 caractères) et passez en revue les règles de votre [Charte du Groupe (`Band Charter`)](/fr/docs/Getting_Started/The_Band_Charter) — notamment pour définir quels membres participent aux recettes du merch.

![Charte du Groupe (Band Charter)](./assets/band-charter-sheet.png)

:::note La Devise de Base est Verrouillée Définitivement après Activité (`BASE CURRENCY 🔒 LOCKED`)
BandMath gère tous les grands livres en `1:1` en centimes entiers exacts dans la **Devise de Base** choisie. Si un groupe nouvellement créé et vide permet encore de vérifier le réglage de devise avant de commencer, **dès qu'une transaction, commande merch ou événement est enregistré, votre Devise de Base se verrouille définitivement (`LOCKED`)** afin de préserver l'historique comptable, le coût unitaire du stock et les virements Stripe. Pour les tournées à l'étranger, consultez **[Tournées Multi-Devises](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**.
:::

## 4. Les Comptes Système par Défaut

Chaque nouvel espace **Band** crée automatiquement trois comptes système intégrés dans votre équipe pour assurer la comptabilité en partie double :
1. **[La Banque du Groupe (`Band Bank`)](/fr/docs/Ledger_and_Treasury/The_Band_Bank) :** Représente l'argent commun détenu sur le compte bancaire partagé du groupe.
2. **[La Caisse (`Cashbox`)](/fr/docs/Ledger_and_Treasury/The_Cash_Box) :** Suit les billets physiques présents dans votre caisse merch ou pochette de règlement avant leur dépôt ou rapprochement.
3. **[La Réserve TVA (`VAT Bank` / `VAT RES.`)](/fr/docs/Ledger_and_Treasury/The_VAT_Bank) :** Met automatiquement de côté la TVA ou taxe sur les ventes collectée auprès des fans afin de ne jamais dépenser l'argent dû à l'État.

Ces comptes système ne peuvent pas être supprimés et sont automatiquement exclus des répartitions de dépenses entre membres.

## 5. Basculer entre Groupes & Organisations (`Switch Workspace`)

BandMath prend en charge plusieurs espaces de travail sous un même compte ! Vous pouvez appartenir à n'importe quelle combinaison de groupes (en tant que membre actif ou Admin jusqu'à 5 groupes créés) aux côtés de vos espaces **Promoter**, **Venue** et **Tour Manager**.

Pour changer d'espace actif à tout moment :
1. Ouvrez le **Menu Latéral (`≡`)** en haut à droite.
2. Appuyez sur **`Switch Workspace`**.
3. Sélectionnez n'importe quel espace listé (clairement identifié par un badge **`ARTIST`**, **`PROMOTER`**, **`VENUE`** ou **`TOUR MANAGER`**).

![Switch Workspace Sheet](./assets/band-dropdown.png)

## Prochaines Étapes

Une fois votre espace groupe créé, vous êtes automatiquement désigné comme **Admin**. L'étape suivante consiste à constituer votre équipe en [invitant les membres de votre groupe](/fr/docs/Getting_Started/Inviting_the_Band).
