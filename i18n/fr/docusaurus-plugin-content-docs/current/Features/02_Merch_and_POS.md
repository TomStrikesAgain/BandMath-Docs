# Le Stand Merch (`Merch Store`) & L'Entrepôt (`Merch Warehouse`)

BandMath propose un écosystème complet de gestion de merchandising et de Point de Vente (POS) conçu pour la tournée, articulé autour de deux espaces connectés : le **`Merch Warehouse`** (accessible dans le Menu Hamburger **`≡`** en haut à droite, où vous gérez la valorisation des stocks, les réapprovisionnements et votre catalogue) et le **`Merch Store` / `Merch Stand`** (quatrième onglet de la barre inférieure où vous encaissez les fans au concert).

## 1. Le `Merch Warehouse` (`STOCK`, `ADD STOCK` & `CATALOG`)

Ouvrez **`Menu (≡)` → `Merch Warehouse`** pour piloter toute votre réserve de tournée via trois onglets dédiés :

* **`STOCK` (Valorisation du Stock & Alertes de Réassort) :** Consultez votre **`Stock Value`** totale, **`Potential Profit`**, **`Total Units`**, le **`ROI`** attendu, les répartitions par type et par taille (**Merch Type & Size Distributions**), ainsi que des **Recommendations** automatiques signalant les références à forte rotation (`Shows until stock alert`). Consultez le guide complet [Merch Warehouse & Analyseur d'Inventaire](./04_Inventory_Analyzer.md).
* **`ADD STOCK` (Coût Historique par Lot) :** Parce que le pressage vinyle ou la sérigraphie change de tarif entre deux tirages, BandMath enregistre le **prix public (`Retail price`)** et le **coût unitaire moyen pondéré (`Unit price`)** de chaque lot lors de **`+ STOCK`** pour **`XS`**, **`S`**, **`M`**, **`L`**, **`XL`**, **`XXL`** et **`N/A`** (casquettes, affiches, autocollants ou vinyles), gardant vos statistiques de ROI fiables à 100 %.
* **`CATALOG` (Catégories & Visuels Personnalisés) :** Créez un nombre illimité de types de produits (**`+ Create Your First Merch Type` / `+ Edit Types`** → **Merch Types** / **Modify Merch Types**) et utilisez **`Create Item`** pour définir les métadonnées SKU/produit (nom, catégorie, tailles et visuel carré optionnel) — aucun tarif n'est demandé à cette étape car **le prix de vente et le coût unitaire moyen pondéré sont saisis lors de `+ STOCK`**. Sautez directement vers **`+ STOCK`** depuis n'importe quel article.

## 2. Le `Merch Store` (Système Point de Vente)

Quand les lumières de la salle se rallument et que cinquante fans affluent vers la table de merch, la rapidité fait tout :

* **Panier Dynamique en 1 Tap :** Filtrez par catégorie (`T-SHIRT`, `HAT`, `LIGHTER`, etc.) ou recherchez par nom de visuel. **Appuyez sur n'importe quel bouton de prix** pour ajouter cette taille à votre panier actif — ou **maintenez appuyé sur une ligne** pour ajuster le stock directement depuis le comptoir.
* **Bouton Panier Flottant (`Cart`) :** Appuyez sur le bouton bleu flottant **`Cart`** en bas à droite dès que vous êtes prêt à encaisser le fan.
* **Réservation Atomique du Stock :** Dès qu'un article est placé dans un panier actif, BandMath réserve cette unité afin que deux membres encaissant sur deux téléphones différents ne puissent jamais vendre deux fois le dernier T-shirt taille M.
* **Paiement par Carte (`Tap to Pay`), Espèces (`Cash`) & `Pay by QR Code` :** Acceptez [Tap to Pay sur iPhone & Android](../Accept_Payments/01_Tap_to_Pay.md), les [Stripe QR Codes](../Accept_Payments/02_Stripe_QR_Codes.md) (idéal pour les tournées internationales) ou les [Espèces physiques](../Accept_Payments/03_Accepting_Cash.md) avec sélection explicite de garde (`Cashbox` ou membre du groupe).
* **Achats Membres au Prix Coûtant (`At Cost`), Pourboires (`Tips`) & Remises (`Discount`) :** Basculez entre **Retail** et **`At Cost`** pour les achats d'un membre du groupe, saisissez des montants de **`Discount`** personnalisés ou enregistrez les pourboires (**`Tip`**) des fans directement au paiement.
* **Reçus Clients par E-mail (`Resend Customer Receipt`) :** Collectez les e-mails des clients (avec option facultative **`Join Mailing List`**) lors de l'encaissement, ou renvoyez un reçu plus tard directement depuis la page **Transaction Detail** de la commande merch.

![POS Checkout Cart](./assets/pos-checkout-cart.png)

## 3. Associer les Ventes Merch Espèces & Carte à un Concert (Fenêtres Merch)

Vous n'avez **pas** besoin d'associer manuellement chaque vente merch à un événement : chaque vente **`Cash`** ou **`Card`** encaissée dans le **`Merch Store`** (avec garde des espèces enregistrée sur **`Cashbox`** ou un membre du groupe) pendant la **Fenêtre de Vente Merch (`Merch Sales Time Window`)** d'un concert (par défaut `Evening (3 PM – 4 AM)`, ou personnalisable avec les préréglages `Show Day (12 AM – 4 AM)`, `Full Day (24h)` et `Weekend Festival (48h)`) est automatiquement reliée et attribuée à ce concert dans la [Closing Room Multi-Groupes](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md) — prête pour le calcul du pourcentage salle hors TVA et hors frais Stripe, sans aucun pointage manuel sur tableur.
