# Localisation & Devise

Parce que BandMath est conçu pour les groupes et organisateurs en tournée dans le monde entier, chaque espace de travail formate proprement les saisies dans votre devise tout en offrant aux utilisateurs multi-casquettes un changement instantané d'espace de travail.

## Définir votre Devise de Base (`Home Currency`)

Lorsque vous [créez votre premier espace groupe](../Getting_Started/01_Creating_a_Band.md) (ou un espace `Promoter` / `Venue` / `Tour Manager`), vous choisissez votre **Devise de Base (`Home Currency`)** parmi les 12 devises décimales prises en charge par BandMath (`EUR €`, `USD $`, `GBP £`, `CAD CA$`, `AUD A$`, `NZD NZ$`, `CHF`, `PLN zł`, `CZK Kč`, `SEK`, `NOK`, `DKK`).

:::note Verrouillage Définitif de la Devise de Base (`BASE CURRENCY 🔒 LOCKED`)
Juste après la création d'un espace vide, vous pouvez vérifier votre devise dans les réglages. Toutefois, **dès que votre espace enregistre une transaction, commande ou événement, votre Devise de Base est définitivement verrouillée (`LOCKED`)** afin que les clôtures passées, la valorisation du stock au coût d'achat et les virements Stripe ne puissent jamais être corrompus par un changement de devise en cours de tournée.

**BandMath ne gère pas de sous-livres multi-devises :** tous les montants du grand livre fonctionnent en `1:1` dans votre Devise de Base verrouillée. Lorsque vous passez les frontières, consultez **[Tournées Multi-Devises](../Advanced_Workflows/02_Multi_Currency_Touring.md)** !
:::

## Formatage des Saisies de Devise

BandMath formate automatiquement vos champs financiers et indicateurs avec le symbole de votre Devise de Base verrouillée (par exemple en pré-remplissant `€` dans **`Add Transaction`** et dans les champs prix d'achat/prix public de **`Merch Warehouse` → `ADD STOCK`**) pour éviter toute erreur de saisie dans l'obscurité des loges.

![Currency Formatting in Merch Warehouse](./assets/currency-formatting.png)

## Paramètres Unifiés (`BAND` / `VENUE SETTINGS` vs. `USER SETTINGS`) & `Switch Workspace`

Ouvrez le **Menu Latéral (`≡`)** en haut à droite :
* **Changer d'Espace à Tout Moment (`Switch Workspace`) :** Passez instantanément entre plusieurs profils **Artist (`Band`)**, **`Promoter`**, **`Venue`** et **`Tour Manager`** sous un même identifiant.
* **Settings → `BAND SETTINGS` / `VENUE SETTINGS` :** Gérez les informations de l'organisation, **`Current Roster`**, **`DEFAULT TAX RATE (%)`**, **Stripe Payouts**, ainsi que les exports **`Ledger CSV`** et **`Fan Emails`**.
* **Settings → `USER SETTINGS` :** Accédez à **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`)**, gérez votre adresse e-mail, consultez les **Conditions d'Utilisation (`Terms of Service`)** et la **Politique de Confidentialité (`Privacy Policy`)**, relancez le guide **`App Orientation Guide`** ou lancez **`Delete Account`**.
* **Support :** Envoyez des messages et joignez des captures d'écran directement à notre équipe depuis l'application.
