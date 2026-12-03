---
sidebar_position: 1
sidebar_label: Créer & Rejoindre des Concerts
---
# Créer & Rejoindre des Concerts Multi-Groupes

Les concerts sont rarement des opérations en solo. Chaque soir, un concert réunit une **Salle (`Venue`)**, un **Promoteur (`Promoter`)**, un **`Tour Manager`**, une **Tête d'Affiche (`Headliner`)** et un ou plusieurs groupes en **Première Partie (`Support` / `Opener`)**. BandMath relie chaque participant à l'affiche dans un seul événement partagé — visible dans votre **Feuille de Route (`Show Call Sheet`)** — grâce à un **Code d'Accès Concert à 6 Caractères (`Show Access Code`)**.

![Venue Shows Calendar](./assets/venue-settlement-hub.png)

---

## 1. Tout le Monde Peut Créer le Concert (100 % Gratuit)

Vous n'avez jamais à attendre quelqu'un en particulier pour configurer le concert dans BandMath :
* **Groupes (`Bands`) :** Créez un **`Live Show`** depuis l'onglet **`Events`** (`+ ADD` sur n'importe quelle date du calendrier).
* **Promoteurs, Salles & Tour Managers :** Créez l'événement dans l'onglet **`Calendar / Shows`** de votre hub à 3 onglets et ajoutez les créneaux de l'affiche, les tarifs de billets et les horaires d'appel.

Créer un événement, configurer des tarifs de billets, affecter du personnel de porte, inviter des groupes à l'affiche et exécuter les calculs de **The Closing Room** est **100 % gratuit** pour tous les types de comptes.

![Event Details Show Call Sheet](./assets/event-call-sheet.png)

---

## 2. Le Code d'Accès Concert à 6 Caractères (`JOIN SHOW`)

Chaque événement dans BandMath génère un **Code d'Accès Concert (`Show Access Code`)** unique ainsi qu'un identifiant d'événement affichés sur la feuille de route **`Show Call Sheet` (`BILL & INFO`)**.

### Rejoindre en tant que Groupe (`Headliner`, `Co-Headliner`, `Support`, `Opener`)
Lorsque votre groupe arrive au club (ou pendant l'avancée des dates des semaines plus tôt) :
1. Ouvrez l'onglet **`Events`** et saisissez le code concert transmis par le Promoteur, la Salle, le Tour Manager ou le groupe organisateur.
2. Confirmez votre place à l'affiche (`Headliner`, `Support` ou `Opener`) et votre horaire de passage sur la **`Show Call Sheet`**.

### Rejoindre en Cours de Soirée (Synchro Rétroactive Merch & Partages)
Vous avez oublié de saisir le code concert avant l'ouverture des portes ? **Aucun problème.** Un groupe peut rejoindre le concert à tout moment — même pendant la soirée ou juste avant d'entrer dans la salle de règlement :
* **Rattachement Merch Rétroactif :** BandMath associe automatiquement chaque vente merch POS enregistrée par votre groupe pendant la **Fenêtre Merch (`Event Merch Window`)** configurée directement à votre `Deal Sheet`.
* **Rééquilibrage Dynamique du Pot Commun :** Toute dépense ou recette partagée non encore clôturée en parts égales (`1/N`) se rééquilibre automatiquement de `1/N` vers `1/(N+1)` sur l'affiche mise à jour sans modifier les lignes déjà clôturées.

### Déverrouiller en tant que Promoteur, Salle ou `Tour Manager`
Si un groupe a créé l'événement en premier, le **`Promoter`**, la **`Venue`** ou le **`Tour Manager`** peut saisir exactement le même code concert dans son hub pour rattacher son organisation, gérer les caisses au guichet, suivre l'attribution et clôturer le concert.

:::note Concerts Internationaux & Règle de Liaison en Devise Identique
Pour que le grand livre de chaque participant reste fiable à 100 %, **tous les espaces reliés via un Show Code doivent partager la même Devise de Base** (par exemple tous en `€ EUR` ou tous en `£ GBP`). Si votre groupe tourne à l'étranger et joue dans une salle dont la Closing Room fonctionne dans une autre devise (par exemple un groupe en `€ EUR` jouant dans une salle en `PLN` à Varsovie), **ne reliez pas votre espace via le Show Code** — demandez plutôt à l'organisateur de garder votre groupe comme un **créneau hors-ligne / non lié** avec votre adresse e-mail afin de recevoir quand même le **Relevé de Clôture Officiel (`Event Closing Statement`)** détaillé par e-mail ! Consultez **[Tournées Multi-Devises](../Advanced_Workflows/02_Multi_Currency_Touring.md#b-foreign-venue-closing-rooms-vs-diy-headline-shows-abroad)**.
:::

---

## 3. Horaires de Scène vs. Fenêtres Merch Personnalisables

BandMath dissocie **l'heure à laquelle un groupe joue sur scène** de **la plage pendant laquelle ses ventes merch sont attribuées au concert** :

| Fenêtre Horaire | Fonctionnement |
| :--- | :--- |
| **Créneau Scène (`Run-of-Show Stage Slot`)** (`8:15 PM · 45 min`) | Horaire de passage facultatif affiché sur la **`Show Call Sheet` (`BILL & INFO`)** et couplé proprement avec votre [`Setlist Organizer`](../Features/05_Setlist_Organizer.md). |
| **Fenêtre de Vente Merch (`MERCH WINDOW`)** | Détermine quelles ventes **`Merch Store`** & Tap to Pay sont attribuées automatiquement à ce concert dans **`DEAL SHEET`**. Choisissez les préréglages rapides (**`Show Day (12 AM – 4 AM)`**, **`Evening (3 PM – 4 AM)`**, **`Full Day (24h)`** ou **`Weekend Festival (48h)`**) ou définissez n'importe quelle date et heure de début/fin personnalisée. |

![Merch Sales Time Window Sheet](./assets/event-merch-window.png)

:::tip Étape Suivante : Réclamer la Billetterie en Ligne
Une fois votre événement créé, lisez [Billetterie en Ligne, Verrouillage 1er Billet & Liens Promo](./02_Online_Ticketing_and_Promoter_Links.md) pour découvrir comment n'importe quel marchand connecté à l'affiche peut lancer les préventes et partager des flyers QR suivis par attribution.
:::
