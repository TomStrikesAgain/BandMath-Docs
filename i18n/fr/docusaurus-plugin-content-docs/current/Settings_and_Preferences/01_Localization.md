# Localisation & Devise

Parce que BandMath est conçu pour les groupes et organisateurs en tournée dans le monde entier, chaque espace de travail formate proprement les saisies dans votre devise tout en offrant aux utilisateurs multi-casquettes un changement instantané d'espace de travail.

## Définir & Changer votre Devise de Base (`Base Currency` / `Home Currency`)

BandMath prend en charge 13 devises décimales (`EUR €`, `USD $`, `GBP £`, `CAD CA$`, `MXN MX$`, `AUD A$`, `NZD NZ$`, `CHF`, `PLN zł`, `CZK Kč`, `SEK`, `NOK`, `DKK`) :
* **Espaces Artist / Groupe :** Choisissez votre **Devise de Base (`Home Currency`)** lors de la [création de votre espace groupe](../Getting_Started/01_Creating_a_Band.md), ou ajustez-la dans **`Menu (≡)` → `Settings` → `BAND SETTINGS`**.
* **Espaces `Promoter`, `Venue` & `Tour Manager` :** Les nouveaux espaces `Promoter`, `Venue` et `Tour Manager` démarrent par défaut en **`EUR (€)`** lors de l'inscription initiale. Pour changer votre **`Base Currency`**, ouvrez **`Menu (≡)` → `Settings` → `PROMOTER SETTINGS` / `VENUE SETTINGS`** et sélectionnez votre devise avant d'enregistrer votre premier concert ou transaction.

:::note Verrouillage Définitif de la Devise de Base (`BASE CURRENCY 🔒 LOCKED`)
Juste après la création d'un espace vide, vous pouvez vérifier votre devise dans les réglages. Toutefois, **dès que votre espace enregistre une transaction, commande ou événement, votre Devise de Base est définitivement verrouillée (`LOCKED`)** afin que les clôtures passées, la valorisation du stock au coût d'achat et les virements Stripe ne puissent jamais être corrompus par un changement de devise en cours de tournée.

**BandMath ne gère pas de sous-livres multi-devises :** tous les montants du grand livre fonctionnent en `1:1` dans votre Devise de Base verrouillée. Lorsque vous passez les frontières, consultez **[Tournées Multi-Devises](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)** !
:::

## Formatage des Saisies de Devise

BandMath formate automatiquement vos champs financiers et indicateurs avec le symbole de votre Devise de Base verrouillée (par exemple en pré-remplissant `€` dans **`Add Transaction`** et dans les champs prix d'achat/prix public de **`Merch Warehouse` → `ADD STOCK`**) pour éviter toute erreur de saisie dans l'obscurité des loges.

![Currency Formatting in Merch Warehouse](./assets/currency-formatting.png)

## Paramètres Unifiés (`BAND` / `VENUE SETTINGS` vs. `USER SETTINGS`) & `Switch Workspace`

Ouvrez le **Menu Latéral (`≡`)** en haut à droite puis **`Paramètres` (`Settings`)** :
* **Changer la Langue de l'Application (`Paramètres` → `Langue` → `Français`) :** Choisissez votre langue préférée (`EN`, `FR`, `ES`, `DE`, `PL`, `IT`) directement dans **`USER SETTINGS` → `Langue`** sans avoir à modifier les réglages système de votre téléphone.
* **Changer d'Espace à Tout Moment (`Switch Workspace`) :** Passez instantanément entre plusieurs profils **Artist (`Band`)**, **`Promoter`**, **`Venue`** et **`Tour Manager`** sous un même identifiant.
* **Paramètres → `BAND SETTINGS` / `VENUE SETTINGS` :** Gérez les informations de l'organisation (y compris votre **Logo du Groupe** facultatif pour les PDF de Setlist), **`Current Roster`**, **`Financial Settings`** (**`Base Currency`** et **`DEFAULT TAX RATE (%)`** — disponibles pour **tous les groupes sur le forfait Free** ainsi que pour les Comptes Marchands payants), **Stripe Payouts** *(Compte Marchand)*, ainsi que les exports **`Ledger CSV`** et **`Fan Emails`**.
* **Paramètres → `USER SETTINGS` :** Accédez à **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`)**, gérez votre adresse e-mail et votre langue, consultez les **Conditions d'Utilisation (`Terms of Service`)** et la **Politique de Confidentialité (`Privacy Policy`)**, relancez le guide **`App Orientation Guide`** ou lancez **`Delete Account`**.
* **Support :** Envoyez des messages et joignez des captures d'écran directement à notre équipe depuis l'application.

## Langues & Pays Complets Pris en Charge

L'application, les portails web, le paiement des fans et la Base de Connaissances BandMath sont entièrement localisés en **6 langues** : **English (`EN`)**, **Français (`FR`)**, **Español (`ES`)**, **Deutsch (`DE`)**, **Polski (`PL`)** et **Italiano (`IT`)**.

Les Comptes Marchands Stripe complets (Tap to Pay, QR Stripe et billetterie en ligne) sont pris en charge dans **37 pays** : **États-Unis (`US`)**, **Canada (`CA`)**, **Mexique (`MX`)**, les **29 pays de l'UE/EEE**, **Royaume-Uni (`UK`)**, **Suisse (`CH`)**, **Australie (`AU`)** et **Nouvelle-Zélande (`NZ`)** *(le Brésil, le Chili et l'Argentine ne sont pas encore pris en charge)*.
