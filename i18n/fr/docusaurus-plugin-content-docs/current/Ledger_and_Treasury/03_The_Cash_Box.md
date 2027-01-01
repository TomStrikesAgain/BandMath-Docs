# La Caisse (`The Cash Box` / `Cashbox`)

Lorsque vous configurez un groupe dans BandMath, un compte système permanent appelé **La Caisse (`Cashbox`)** est automatiquement créé.

Alors que **[The Band Bank](/fr/docs/Ledger_and_Treasury/The_Band_Bank)** représente les fonds numériques sur votre compte bancaire commun, **`Cashbox`** représente **les billets et pièces physiques réels** présents dans votre caisse merch ou pochette de tournée — mis en avant sous **`BAND TREASURY` → `CASHBOX`** dans **`Standings`**.

:::danger Ne Créez Jamais un Profil Fantôme pour votre Caisse
Votre **`Cashbox`** intégrée est un compte système automatiquement exclu des partages de dépenses et de profits entre membres. Ne créez **jamais** un [Profil Fantôme (`Shadow Profile`)](/fr/docs/Team_Management/Shadow_Profiles) nommé *« Caisse Merch »* — BandMath traite les Profils Fantômes comme des musiciens humains, ce qui facturerait à votre caisse métallique une part `1/N` de chaque plein d'essence et lui attribuerait une part des bénéfices merch !
:::

---

## Pourquoi Avoir une `Cashbox` ?

Lorsque vous vendez du merch ou des billets à la porte en espèces, cet argent reste physiquement dans votre caisse jusqu'à son dépôt ou partage :
* Attribuer une vente espèces directement à un membre signifie que BandMath considère qu'il a mis l'argent dans sa poche personnelle.
* Sélectionner **`Cashbox`** sous **`SELECT PAYEE` / `Received by`** maintient le solde de votre caisse isolé des poches personnelles des membres jusqu'au dépôt ou à la remise des billets physiques.

---

## Comment Utiliser la `Cashbox`

### 1. Constituer le Fond de Caisse (`The Merch Float`)
Avant l'ouverture des portes, si un membre (**Alice**) place `€100.00` de monnaie dans la pochette, ouvrez **`Add Transaction` (`+`) → `TRANSFER`** et enregistrez **`Alice` → `Cashbox`** pour `€100.00`. Alice est immédiatement créditée de `+€100.00` sur **`Standings`**, et `Cashbox` affiche `€100.00`.

### 2. Encaisser les Ventes Espèces & Payer les Petites Dépenses sur Place
* **Ventes en Espèces :** Dans **`Merch Store`** ou le POS Porte, sélectionnez **`Cash`** → **`Cashbox`**.
* **Dépenses en Espèces :** Lorsque vous puisez directement dans la caisse pour payer les techniciens plateau, le son ou les péages, ouvrez **`Add Transaction` (`+`) → `EXPENSE`** et choisissez **`Paid by: Cashbox`**.

:::note Loi Physique : La `Cashbox` ne Peut Pas Devenir Négative (`>= 0` Floor)
Parce qu'une boîte à espèces physique ne peut pas contenir un nombre négatif de billets, BandMath empêche toute écriture **`EXPENSE`** ou **`TRANSFER`** (`Paid by: Cashbox`) de dépasser le solde réel de `Cashbox`. Enregistrez toujours d'abord votre **Fond de Caisse** (`Transfer → Cashbox`) ou vos ventes espèces — ou sélectionnez le membre du groupe qui a payé de sa poche !
:::

### 3. Comptage & Rapprochement de Caisse en 1 Tap (`Standings` → `RECONCILE`)
En fin de soirée (ou après avoir converti des espèces étrangères lors d'une tournée internationale), appuyez sur **`RECONCILE`** directement sur la carte **`Cashbox`** dans **`Standings`** pour ouvrir **`COUNT & RECONCILE PHYSICAL TILL`** :

![Count & Reconcile Physical Till Sheet](./assets/reconcile-cashbox.png)

1. **Saisir `COUNTED CASH VALUE` :** Tapez le montant exact d'espèces comptées dans la caisse (ou votre recette convertie en Devise de Base). BandMath calcule la **Variance** en direct (`Balanced`, excédent ou déficit).
2. **Déposer / Vider la Caisse (`DEPOSIT ALL`) :** Appuyez sur **`DEPOSIT ALL`** (ou saisissez un dépôt partiel laissant votre fond de caisse de départ dans **`Ending Cashbox Balance (Retained Float)`**) et choisissez qui récupère les fonds (`Band Bank` ou un membre précis).
3. **Ajouter une Note Facultative & Enregistrer :** BandMath enregistre atomiquement le virement sortant ET toute écriture d'écart `"FX & Till Reconciliation"` répartie entre les membres `Merch cut` en un seul clic !

:::tip Vous Tournez à l'Étranger avec des Espèces Étrangères ?
Votre **`Cashbox`** intégrée sert aussi d'enveloppe pour devises étrangères — vous permettant d'encaisser des articles libellés en Devise de Base tout en recevant des billets en `£ GBP`, `CHF` ou `PLN` au stand. Lisez **[Tournées Multi-Devises](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)** pour découvrir les 3 méthodes de clôture de fin de tournée !
:::
