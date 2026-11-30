# La Caisse (`The Cash Box` / `Cashbox`)

Lorsque vous créez un groupe dans BandMath, un compte système permanent appelé **Caisse (`Cashbox`)** est créé automatiquement.

Alors que le **[Compte du Groupe (`Band Bank`)](./04_The_Band_Bank.md)** représente l'argent sur votre compte bancaire commun, la **Caisse (`Cashbox (Physical Till)`)** représente **les billets et pièces physiques** réellement présents dans votre boîte à monnaie au stand merch ou dans votre enveloppe de tournée.

:::danger Ne créez jamais de Profil Fantôme (`Shadow Profile`) pour votre Caisse
Votre compte **`Cashbox`** intégré est un compte système (`is_system_account = true`) automatiquement exclu du partage des dépenses et des bénéfices entre membres. **Ne créez jamais** un [Profil Fantôme (`Shadow Profile`)](./03_Shadow_Profiles.md) nommé *"Merch Cashbox"* : BandMath le traiterait comme un musicien à part entière et lui facturerait `1/N` de chaque plein d'essence !
:::

---

## Pourquoi utiliser la Caisse (`Cashbox`) ?

Quand vous vendez du merchandising ou des billets en espèces, cet argent existe physiquement dans votre caisse sur place. Tant que personne ne le dépose à la banque ou ne le rapporte chez soi, il appartient au groupe tout en restant dans la boîte métallique.

En choisissant **Caisse (`Cashbox`)** plutôt que la poche d'un musicien, votre grand livre reflète exactement le montant d'espèces disponibles sur la table.

---

## Comment utiliser la Caisse (`Cashbox`)

### 1. Alimenter le Fond de Caisse (`The Merch Float`)
Avant l'ouverture des portes, si une membre (**Alice**) place `100,00 €` de monnaie dans la boîte depuis son portefeuille personnel, enregistrez un **Virement (`Transfer`)** de **`Alice` → `Cashbox`** pour `100,00 €` via **Ajouter une écriture (`[ + ADD ENTRY ]`)**. Alice est immédiatement créditée `+100,00 €` dans **Soldes (`Standings`)** et la `Cashbox` dispose de `100,00 €`.

### 2. Encaisser des Ventes & Payer des Dépenses en Espèces
* **Ventes en espèces (`Cash`) :** Au **Stand Merch (`Merch Stand`)** ou à la billetterie sur place, sélectionnez **`Espèces (Cash)` → Reçu par (`Received by`) : `Cashbox`**.
* **Payer une dépense depuis la Caisse :** Si vous sortez du liquide directement de la caisse pour payer un ingénieur du son, un péage ou un parking, ouvrez **Ajouter une écriture (`[ + ADD ENTRY ]`) → Dépense (`Expense`)** et sélectionnez **`Payé par (Paid by) : Cashbox`**. BandMath affiche votre solde disponible (`Available in Cashbox`) directement sur l'écran de dépense.

:::note Règle physique : la Caisse (`Cashbox`) ne peut pas passer sous `0` (Plancher `>= 0`)
Une boîte à monnaie physique ne peut pas contenir un nombre négatif de billets. BandMath bloque toute **Dépense (`Expense`)** ou tout **Virement (`Transfer`)** (`Paid by: Cashbox`) qui dépasse le solde actuel de la `Cashbox`. Si votre `Cashbox` affiche `0,00 €` dans l'application alors que vous avez des espèces en main, enregistrez d'abord votre fond de caisse (**Virement (`Transfer`) → `Cashbox`**) ou vos ventes en espèces — ou sélectionnez le membre qui a payé de sa poche.
:::

### 3. Clôture de Caisse en 1 Clic (`[ COUNT / RECONCILE TILL ]`)
En fin de soirée (ou au retour d'une tournée à l'étranger), ouvrez l'onglet **Soldes (`Standings`)** et appuyez sur **Compter / Rapprocher la caisse (`[ COUNT / RECONCILE TILL ]`)** sur la carte **`Cashbox (Physical Till)`** :

1. **Saisir le montant compté :** Indiquez le total exact d'espèces réellement comptées dans la boîte (ou le montant reçu dans votre devise principale après change de devises étrangères).
2. **Dépôt / Remise optionnel (`Déposer tout` / `[ DEPOSIT ALL ]`) :** Transférez les espèces comptées vers le **Compte du Groupe (`Band Bank`)**, vers un **Membre spécifique**, ou laissez `Deposit: 0 €` pour conserver le fond de caisse.
3. **Ajustement automatique (`FX & Till Reconciliation`) :** Si le total physique diffère du solde théorique, BandMath enregistre automatiquement une écriture **`"FX & Till Reconciliation"`** répartie entre les bénéficiaires des ventes merch et remet votre `Cashbox` à jour en un seul geste.

:::tip En tournée avec des devises étrangères ?
Votre **`Cashbox`** sert aussi d'enveloppe de caisse pour vos tournées à l'étranger. Consultez le guide complet **[Tournées Multi-Devises (`Multi-Currency Touring`)](../Advanced_Workflows/02_Multi_Currency_Touring.md)** pour toute la procédure.
:::
