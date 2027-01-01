---
sidebar_position: 3
sidebar_label: Créer & Rejoindre des Concerts
---
# Créer & Rejoindre des Concerts Multi-Groupes

Les concerts sont rarement des opérations en solo. Chaque soir, un concert réunit une **Salle (`Venue`)**, un **Promoteur (`Promoter`)**, un **`Tour Manager`**, une **Tête d'Affiche (`Headliner`)** et un ou plusieurs groupes en **Première Partie (`Support` / `Opener`)**. BandMath relie chaque groupe à l'affiche dans un seul événement partagé — visible dans votre **Feuille de Route (`Show Call Sheet` (`BILL & INFO`))** — grâce à des **Codes d'Invitation Groupe à 6 Caractères (`6-Character Band Invite Codes`)** dédiés par créneau.

![Venue Shows Calendar](./assets/venue-settlement-hub.png)

---

## 1. Tout le Monde Peut Créer le Concert (100 % Gratuit)

Vous n'avez jamais à attendre quelqu'un en particulier pour configurer le concert dans BandMath :
* **Groupes (`Bands`) :** Créez un **`Live Show`** depuis l'onglet **`Events`** (`+ ADD` sur n'importe quelle date du calendrier).
* **Promoteurs, Salles & Tour Managers :** Créez l'événement dans l'onglet **`Calendar / Shows`** de votre hub à 3 onglets et ajoutez les créneaux de l'affiche, les tarifs de billets et les horaires d'appel.

Créer un événement, configurer des tarifs de billets, affecter du personnel de porte, inviter des groupes à l'affiche et exécuter les calculs de **The Closing Room** est **100 % gratuit** pour tous les types de comptes.

![Event Details Show Call Sheet](./assets/event-call-sheet.png)

---

## 2. Codes d'Invitation Groupe à 6 Caractères par Créneau (`JOIN SHOW`)

Lorsqu'un organisateur crée un concert et ajoute les créneaux de l'affiche sur la **Feuille de Route (`Show Call Sheet` (`BILL & INFO`))**, BandMath génère un **Code d'Invitation Groupe à 6 Caractères (`6-Character Band Invite Code`)** dédié pour chaque créneau de groupe (par exemple `SY32QT` pour la Tête d'Affiche et `2MXRE8` pour la Première Partie).

### Rejoindre en tant que Groupe (`Headliner`, `Co-Headliner`, `Support`, `Opener`)
Lorsque votre groupe arrive au club (ou pendant l'avancée des dates des semaines plus tôt) :
1. Ouvrez l'onglet **`Events`** et appuyez sur **`JOIN SHOW`**, puis saisissez le **Code d'Invitation Groupe à 6 caractères** attribué au créneau de votre groupe par le Promoteur, la Salle ou le Tour Manager.
2. Confirmez votre place à l'affiche (`Headliner`, `Support` ou `Opener`) et votre horaire de passage sur la **`Show Call Sheet` (`BILL & INFO`)**.

### Rejoindre en Cours de Soirée (Synchro Rétroactive Merch & Partages)
Vous avez oublié de saisir votre code d'invitation groupe avant l'ouverture des portes ? **Aucun problème.** Un groupe peut saisir son Band Invite Code à tout moment — même pendant la soirée ou juste avant d'entrer dans la salle de règlement :
* **Rattachement Merch Rétroactif :** BandMath associe automatiquement chaque vente merch POS enregistrée par votre groupe pendant la **Fenêtre Merch (`Event Merch Window`)** configurée directement à votre `Deal Sheet`.
* **Rééquilibrage Dynamique du Pot Commun :** Toute dépense ou recette partagée non encore clôturée en parts égales (`1/N`) se rééquilibre automatiquement de `1/N` vers `1/(N+1)` sur l'affiche mise à jour sans modifier les lignes déjà clôturées.

### Connecter une Salle (`VENUE INVITE CODE`) & Espaces Organisateurs
Le **`Promoter`**, la **`Venue`** ou le **`Tour Manager`** qui crée l'événement le gère directement depuis son espace de travail. Lorsqu'aucun espace Salle (`Venue`) n'est encore connecté, appuyez sur la ligne **`VENUE`** dans **`BILL & INFO` → `SHOW CALL SHEET`** pour révéler le **`VENUE INVITE CODE`** de l'événement afin que la salle puisse relier directement son espace BandMath `Venue` à l'affiche, gérer les caisses au guichet, suivre l'attribution et clôturer le concert.

:::note Concerts Internationaux & Règle de Liaison en Devise Identique
Pour que le grand livre de chaque participant reste fiable à 100 %, **tous les espaces reliés via un Show Code doivent partager la même Devise de Base** (par exemple tous en `€ EUR` ou tous en `£ GBP`). Si votre groupe tourne à l'étranger et joue dans une salle dont la Closing Room fonctionne dans une autre devise (par exemple un groupe en `€ EUR` jouant dans une salle en `PLN` à Varsovie), **ne reliez pas votre espace via le Show Code** — demandez plutôt à l'organisateur de garder votre groupe comme un **créneau hors-ligne / non lié** avec votre adresse e-mail afin de recevoir quand même le **Relevé de Clôture Officiel (`Event Closing Statement`)** détaillé par e-mail ! Consultez **[Tournées Multi-Devises](/docs/Touring_Playbooks/cross-border-touring-one-home-currency#b-foreign-venue-closing-rooms-vs-diy-headline-shows-abroad)**.
:::

---

## 3. Horaires de Scène vs. Fenêtres Merch Personnalisables

BandMath dissocie **l'heure à laquelle un groupe joue sur scène** de **la plage pendant laquelle ses ventes merch sont attribuées au concert** :

| Fenêtre Horaire | Fonctionnement |
| :--- | :--- |
| **Créneau Scène (`Run-of-Show Stage Slot`)** (`8:15 PM · 45 min`) | Horaire de passage facultatif affiché sur la **`Show Call Sheet` (`BILL & INFO`)** et couplé proprement avec votre [`Setlist Organizer`](/fr/docs/Events_and_Closing_Room/Setlist_Organizer) et la carte **`TONIGHT'S SETLIST`** (où les groupes peuvent choisir la setlist du soir et appuyer sur **`Download Setlist`**, **`Copy Setlist Link`** sur le Web ou **`Send Setlist`** sur mobile pour obtenir un PDF imprimable en 1 page). |
| **Fenêtre de Vente Merch (`MERCH WINDOW`)** | Détermine quelles ventes **`Merch Store`** & Tap to Pay sont attribuées automatiquement à ce concert dans **`DEAL SHEET`**. Choisissez les préréglages rapides (**`Show Day (12 AM – 4 AM)`**, **`Evening (3 PM – 4 AM)`**, **`Full Day (24h)`** ou **`Weekend Festival (48h)`**) ou définissez n'importe quelle date et heure de début/fin personnalisée. |

![Merch Sales Time Window Sheet](./assets/event-merch-window.png)

---

## 4. Fiches Techniques, Plans de Scène & PDF `SHOW SCHEDULE` Imprimable

Chaque participant connecté sur **`BILL & INFO`** reste aligné avant les balances grâce aux **Fiches Techniques** intégrées et à l'export **PDF Programme du Concert (`SHOW SCHEDULE`)** :

### Fiches Techniques & Plans de Scène (`SHOW CALL SHEET`)
* **Importez une Fois dans les Réglages, Référencée Partout :** Les groupes peuvent importer une **Fiche Technique / Plan de Scène (`BAND TECH SHEET / STAGE PLOT`)** par défaut (`PDF`, `PNG`, `JPG`, `WEBP`) dans **`Band Settings` → `Band Details`**, et les **Salles (`Venues`)** peuvent importer leurs **Spécifications Techniques Salle (`House Tech Specs`)** dans **`Settings` → `USER SETTINGS`**. Dès que vous créez ou rejoignez un concert, votre fichier est automatiquement référencé sur la **`Show Call Sheet`** afin que toute personne rattachée à l'événement puisse le consulter, le télécharger (**`DOWNLOAD`**) ou copier son lien public (**`COPY LINK`**) pour la régie son et lumière.
* **Droits d'Édition par Créneau :** Chaque **Groupe** connecté gère la fiche technique de son propre créneau, chaque **Salle** connectée gère ses **`House Tech Specs`**, et l'**Organisateur** peut importer, remplacer ou supprimer les fiches des créneaux de groupe ou de salle non encore liés.
* **Diffusion Groupée (`Broadcast`) :** Lors d'un message groupé sur l'événement, l'organisateur peut appuyer sur **`+ Insert Show Tech Sheet Links`** pour insérer automatiquement les liens des fiches techniques de la salle et des groupes.

### PDF `SHOW SCHEDULE` Imprimable
Juste sous la **`Show Call Sheet`** dans **`Event Details` → `BILL & INFO`**, la carte **`SHOW SCHEDULE`** permet à tout participant connecté d'exporter un PDF A4 imprimable en 1 page :
* **`Download PDF`** télécharge le programme, tandis que **`Share Schedule`** *(iOS & Android)* ou **`Copy PDF Link`** *(Web)* permet de le partager en un clic avec l'équipe et les groupes.
* Inclut le titre du concert, la date, les horaires d'ouverture des portes / début de concert, l'affiche éventuelle et chaque créneau de passage (rôle, nom et logo/monogramme du groupe, horaire et durée, ou `TBD` si non fixé).

:::tip Étape Suivante : Réclamer la Billetterie en Ligne
Une fois votre événement créé, lisez [Billetterie en Ligne, Verrouillage 1er Billet & Liens Promo](/fr/docs/Events_and_Closing_Room/Online_Ticketing_and_Promoter_Links) pour découvrir comment n'importe quel marchand connecté à l'affiche peut lancer les préventes et partager des flyers QR suivis par attribution.
:::
