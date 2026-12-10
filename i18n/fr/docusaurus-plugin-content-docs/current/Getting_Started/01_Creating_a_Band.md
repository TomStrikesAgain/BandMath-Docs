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
* **Band / Artist (Par défaut) :** Débloque l'espace complet à 5 onglets (**`Standings`**, **`Transaction Feed`**, **`Add Transaction`**, **`Merch Store`**, **`Events`**), ainsi que le menu hamburger (`≡`) avec **`Merch Warehouse`**, **`Setlist Organizer`**, **`Settings`** et **`Switch Workspace`**.
* **`Promoter` :** Débloque un espace dédié à 3 onglets pour la billetterie et les règlements (**`Ledger`**, **`Shows Calendar`**, **`Staff & Box Office Tills`**) afin de programmer des affiches, définir des cachets fixes, encaisser les recettes au guichet, gérer les terminaux d'entrée appairés et émettre les relevés de clôture.
* **`Venue` :** Débloque le même hub rationalisé à 3 onglets dédié aux opérations de porte et règlements, pensé pour le calendrier maison de la salle, les frais de salle / pourcentages merch et la clôture de la soirée.
* **`Tour Manager` :** Débloque l'espace à 3 onglets conçu pour l'avancée des dates, la gestion du pot commun sur les affiches multi-groupes et la vérification des paiements.

:::tip Changez d'Espace de Travail à Tout Moment (`Switch Workspace`)
Vous portez plusieurs casquettes sur votre scène locale — par exemple bassiste dans deux groupes tout en programmant des soirées le week-end ? Ouvrez le **Menu Latéral (`≡`)** en haut à droite et appuyez sur **`Switch Workspace`** pour basculer librement entre vos profils **`Artist`**, **`Promoter`**, **`Venue`** et **`Tour Manager`** sous un seul identifiant. Consultez le [Guide Rapide : Promoteurs, Salles & Tour Managers](./03_Venues_and_Tour_Managers.md) pour les workflows d'organisation externe.
:::

## 3. Configurer le Profil de votre Groupe (Onboarding en 2 Étapes & Logo du Groupe)

Lors de la création d'un nouvel espace **Band** (à l'inscription ou via **`Create new band`**), BandMath vous guide via un **assistant d'onboarding rapide en 2 étapes** :
1. **Détails du Groupe & Logo Facultatif :** Saisissez le nom de votre groupe, votre nom d'affichage en tant que membre, choisissez votre **Devise de Base** (**`Base Currency`** : `EUR €`, `USD $`, `GBP £`, etc.) et importez éventuellement un **Logo du Groupe** (`PNG`, `JPG` ou `WebP`). Votre logo s'affiche automatiquement en haut de vos **PDF de Setlist** imprimables d'une page — et vous pouvez l'importer, le remplacer ou le supprimer à tout moment dans **`Menu (≡)` → `Settings` → `BAND SETTINGS` → `Band Details`**.
2. **Effectif & Charte du Groupe :** Ajoutez immédiatement vos coéquipiers en tant que [Profils Fantômes (`Shadow Profiles`)](../Team_Management/02_Shadow_Profiles.md) (chacun avec un code d'invitation à 6 caractères) et passez en revue les règles de votre [Charte du Groupe (`Band Charter`)](./00_The_Band_Charter.md) — notamment pour définir quels membres participent aux recettes du merch.

![Configuration du Groupe & Logo](./assets/onboarding-new-band.png)

![Charte du Groupe (Band Charter)](./assets/band-charter-sheet.png)

:::note La Devise de Base est Verrouillée Définitivement après Activité (`BASE CURRENCY 🔒 LOCKED`)
BandMath gère tous les grands livres en `1:1` en centimes entiers exacts dans la **Devise de Base** choisie. Si un groupe nouvellement créé et vide permet encore de vérifier le réglage de devise avant de commencer, **dès qu'une transaction, commande merch ou événement est enregistré, votre Devise de Base se verrouille définitivement (`LOCKED`)** afin de préserver l'historique comptable, le coût unitaire du stock et les virements Stripe. Pour les tournées à l'étranger, consultez **[Tournées Multi-Devises](../Advanced_Workflows/02_Multi_Currency_Touring.md)**.
:::

## 4. Les Comptes Système par Défaut

Chaque nouvel espace **Band** crée automatiquement trois comptes système intégrés dans votre équipe pour assurer la comptabilité en partie double :
1. **[The Band Bank](../Team_Management/04_The_Band_Bank.md) :** Représente l'argent commun détenu sur le compte bancaire partagé du groupe.
2. **[The Cash Box (`Cashbox`)](../Team_Management/05_The_Cash_Box.md) :** Suit les billets physiques présents dans votre caisse merch ou pochette de règlement avant leur dépôt ou rapprochement.
3. **[The VAT Bank (`VAT RES.`)](../Team_Management/06_The_VAT_Bank.md) :** Met automatiquement de côté la TVA ou taxe sur les ventes collectée auprès des fans afin de ne jamais dépenser l'argent dû à l'État.

Ces comptes système ne peuvent pas être supprimés et sont automatiquement exclus des répartitions de dépenses entre membres.

## 5. Basculer entre Groupes & Organisations (`Switch Workspace`)

BandMath prend en charge plusieurs espaces de travail sous un même compte ! Vous pouvez appartenir à n'importe quelle combinaison de groupes (en tant que membre actif ou Admin jusqu'à 5 groupes créés) aux côtés de vos espaces **Promoter**, **Venue** et **Tour Manager**.

Pour changer d'espace actif à tout moment :
1. Ouvrez le **Menu Latéral (`≡`)** en haut à droite.
2. Appuyez sur **`Switch Workspace`**.
3. Sélectionnez n'importe quel espace listé (clairement identifié par un badge **`ARTIST`**, **`PROMOTER`**, **`VENUE`** ou **`TOUR MANAGER`**).

![Switch Workspace Sheet](./assets/band-dropdown.png)

## Prochaines Étapes

Une fois votre espace groupe créé, vous êtes automatiquement désigné comme **Admin**. L'étape suivante consiste à constituer votre équipe en [invitant les membres de votre groupe](./02_Inviting_the_Band.md).
