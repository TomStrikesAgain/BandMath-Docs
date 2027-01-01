# La VAT Bank (`The VAT Bank`)

Si la [Band Bank](/fr/docs/Ledger_and_Treasury/The_Band_Bank) est le reflet de votre compte courant commun, la **VAT Bank** est le reflet de l'administration fiscale.

Il s'agit d'un profil fantôme invisible et préconfiguré, conçu pour comptabiliser vos dettes fiscales (TVA ou taxe de vente). Il ne représente ni un compte bancaire physique ni une caisse physique — il reflète simplement le fait qu'à la fin de la saison de tournée, quelqu'un devra régler la note au fisc.

## L'inverse de la Band Bank

La VAT Bank fonctionne exactement à l'inverse de la Band Bank au sein de notre système de comptabilité par entités :

* **Band Bank :** La *Banque* détient l'argent physique, ce qui signifie que la Banque **doit** de l'argent aux différents membres du groupe pour leurs parts respectives.
* **VAT Bank :** Les *Membres* détiennent l'argent physique (encaissé au stand de merch), mais un pourcentage de cet argent ne leur appartient pas réellement. Par conséquent, les Membres **doivent** cet argent à la VAT Bank.

## Fonctionnement en pratique

Lorsque vous jouez dans des régions où vous devez collecter et reverser la TVA (Taxe sur la Valeur Ajoutée) ou une taxe de vente (*Sales Tax*), vous percevez cette taxe auprès des fans pour le compte de l'État.

1. **Collecter la taxe :** À mesure que vous enregistrez des transactions ou clôturez vos ventes de merch en fin de soirée, toute taxe collectée est automatiquement affectée au profil VAT Bank.
2. **Accumuler la dette :** Comme l'argent physique du concert a été remis aux membres du groupe (ou déposé sur le compte courant), le grand livre enregistre que les membres *doivent* désormais à la VAT Bank le montant de cette taxe collectée.
3. **Régler l'impôt :** Tout au long de la tournée, la VAT Bank va accumuler un solde positif dans **`Standings`** (puisque tout le monde lui doit de l'argent). À la fin du trimestre ou de la tournée, au moment de déclarer vos taxes, la personne qui effectue physiquement le paiement à l'administration fiscale enregistre simplement un **Virement (`Transfer`)** du montant de la taxe en désignant la VAT Bank comme **bénéficiaire (`payee`)**.

Si l'argent destiné à payer la taxe provient du compte courant commun, la Band Bank est enregistrée comme **payeur (`payer`)**. Si un membre (comme Charlie) paie la taxe de sa propre poche, Charlie est enregistré comme **payeur (`payer`)**. Cela remet instantanément le solde de la VAT Bank à zéro, et la personne qui a effectué le paiement est automatiquement créditée d'avoir couvert la dette fiscale du groupe via le système standard de règlement des dettes.

## Configurer votre taux de taxe

Vous pouvez mettre à jour le taux de taxe actif de votre groupe à tout moment en allant sur la page **`Band Settings`**, sous **`Financial Settings`**.

* Si vous laissez votre taux de taxe à **0 %**, vous n'aurez jamais à vous soucier de la VAT Bank : elle restera en veille.
* Si vous souhaitez utiliser la VAT Bank pour suivre vos obligations fiscales, indiquez simplement votre taux de taxe local et BandMath calculera et répartira automatiquement les montants correspondants.

## L'alternative Stripe Tax

Si vous vous appuyez principalement sur les paiements numériques, vous avez la possibilité d'utiliser les services fiscaux intégrés de Stripe. [Stripe Tax](https://stripe.com/docs/tax) calcule, collecte et déclare automatiquement la taxe de vente et la TVA en fonction de la localisation de votre client.

Toutefois, avant d'activer Stripe Tax, gardez ces points essentiels à l'esprit :

* **Transactions en espèces :** Stripe Tax ne suit que les transactions numériques traitées via le terminal Stripe. Il ne peut ni calculer ni suivre la dette fiscale sur les ventes en espèces enregistrées au stand de merch.
* **Double imposition dans le grand livre :** Si vous activez Stripe Tax sur votre compte marchand *et* que vous renseignez un taux de taxe dans BandMath, vos comptes seront en quelque sorte « doublement taxés ». BandMath déduira la taxe pour la VAT Bank, tandis que Stripe déduira séparément la taxe pour son propre système de conformité.
* **Déconnexion du règlement des dettes :** Les obligations fiscales calculées uniquement côté Stripe ne sont pas intégrées nativement dans l'algorithme interne de règlement des dettes de BandMath.

**Notre conseil :** Choisissez un seul système. Si vous devez suivre la taxe sur les ventes en espèces ou si vous voulez que tout soit proprement intégré au règlement des dettes interne de votre groupe, utilisez la **VAT Bank** (en définissant votre taux dans `Band Settings`). Si vous préférez que Stripe gère une conformité multi-régions complexe et que vous ne gérez pas de taxes sur les espèces, vous pouvez utiliser **Stripe Tax** — mais veillez alors à régler votre taux de taxe BandMath sur **0 %** pour éviter tout double comptage.

:::tip En tournée à l'étranger et clôtures avec les salles
Vous vous demandez comment fonctionne la TVA sur les billets par rapport à la TVA sur le merch dans l'UE, comment la *Sales Tax* américaine affecte les prix ronds au stand de merch, ou comment BandMath déduit la taxe avant de calculer la commission merch de la salle ? Lisez notre guide détaillé sur [la fiscalité de tournée, la TVA billetterie et les clôtures de soirée](/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe).
:::