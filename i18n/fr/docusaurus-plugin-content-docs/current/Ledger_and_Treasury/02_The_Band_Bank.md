# La Band Bank (`The Band Bank`)

**La Band Bank** est un profil permanent dans BandMath qui agit comme le reflet de votre compte courant réel.

BandMath utilise une **comptabilité par entités**. Cela signifie qu'il ne se contente pas de calculer un pourcentage global du solde de votre compte bancaire (par exemple : « Alice possède 25 % du chiffre d'affaires total »). À la place, il suit la part individuelle de chaque membre *transaction par transaction*. Ainsi, lorsque de l'argent entre dans la Band Bank, la Banque *doit* désormais à chaque membre sa part respective de ce dépôt.

## Comment elle suit la répartition

Au lieu d'attendre la fin de l'année pour découper un immense gâteau, BandMath calcule cette dette instantanément. Chaque fois qu'une vente de merch de 100 $ arrive sur la Band Bank, le grand livre enregistre que la Banque doit désormais aux différents membres du groupe leur part exacte de ces 100 $ (en utilisant l'algorithme [Attrape-Centimes (`Penny Catcher`)](/fr/docs/Ledger_and_Treasury/The_Penny_Catcher) pour équilibrer parfaitement les fractions de centime).

La Band Bank n'est pas un compte d'épargne où l'argent dort indéfiniment. Cet argent appartient toujours à quelqu'un. Parce qu'elle sert uniquement de réceptacle pour la trésorerie commune, le montant exact qu'elle doit à chaque membre est injecté directement dans l'algorithme global de règlement des dettes de BandMath. Le solde de la Band Bank fait donc simplement partie de l'équation finale de clôture.

Au moment de rémunérer le groupe à la fin d'une tournée, il vous suffit de consulter **`Standings`** et d'enregistrer un **Virement (`Transfer`)** de la Band Bank vers chaque membre pour solder exactement ces dettes.

## Garder le solde synchronisé

Bien que la Band Bank ne soit pas connectée numériquement à votre vrai compte bancaire, son solde dans l'application doit toujours rester parfaitement synchronisé avec le montant réel de votre trésorerie commune.

Cela se fait de deux manières :
1. **Versements automatiques :** Lorsque vous encaissez une vente de merch numérique, les fonds s'ajoutent automatiquement au solde de la Band Bank dès que Stripe traite le virement.
2. **Recettes manuelles :** Lorsqu'une salle vous vire un cachet garanti (ou tout autre revenu qui arrive directement sur le compte bancaire), vous l'enregistrez manuellement en tant que transaction **`Income`** (Recette). En définissant le destinataire sur la Band Bank et en sélectionnant les membres actifs dans la section **`Split By`**, l'application sait que la banque détient l'argent mais le doit en retour à ces membres précis.

En traitant le groupe comme son propre profil, BandMath gère élégamment des scénarios impossibles sur tableur — comme utiliser les fonds communs du groupe pour payer un ingénieur du son local ou vider [La Caisse (`Cashbox`)](/fr/docs/Ledger_and_Treasury/The_Cash_Box) — tout en maintenant les soldes personnels de chacun mathématiquement exacts.