# L'Entrepôt (`Merch Warehouse`) & Le Stand Merch (`Merch Store`)

BandMath propose un écosystème complet de gestion de merchandising et de Point de Vente (POS) conçu pour la tournée, articulé autour de deux espaces connectés : le **`Merch Warehouse`** (accessible dans le Menu Hamburger **`≡`** en haut à droite, où vous construisez votre catalogue, ajoutez vos lots de stock et suivez la valorisation en temps réel) et le **`Merch Store` / `Merch Stand`** (quatrième onglet de la barre inférieure où vous encaissez les fans au concert).

## 1. `CATALOG` (Créer des Types de Produits & Articles)

Ouvrez **`Menu (≡)` → `Merch Warehouse` → `CATALOG`** pour configurer votre gamme de merch de tournée :

* **Catégories Personnalisées Illimitées :** Créez un nombre illimité de types de produits (**`+ Create Your First Merch Type`** quand il est vide, ou **`+ Edit Types`** → **Merch Types** / **Modify Merch Types**) pour vos T-shirts, vinyles, affiches, casquettes, autocollants, etc.
* **Détails de l'Article d'Abord, Prix par Lot Ensuite :** Utilisez **`Create Item`** pour définir les détails de l'article (nom, catégorie, tailles et visuel carré optionnel). Aucun tarif n'est demandé à cette étape car **le prix de vente et le coût unitaire moyen pondéré sont saisis lors de `+ STOCK`**.
* **Accès Direct au Réassort :** Sautez directement vers **`+ STOCK`** depuis n'importe quel article du catalogue dès qu'un nouveau tirage arrive.

![Catalogue Merch Warehouse](./assets/merch-warehouse-catalog.png)

## 2. `ADD STOCK` (Quantités par Lot, Prix Public & Coût Unitaire Moyen Pondéré)

Parce que le pressage vinyle ou la sérigraphie change de tarif entre deux tirages, BandMath enregistre le coût historique par lot dans l'onglet **`ADD STOCK`** :

* **Coût Exact par Lot :** Saisissez les quantités pour **`XS`**, **`S`**, **`M`**, **`L`**, **`XL`**, **`XXL`** et **`N/A`** (casquettes, affiches, autocollants ou vinyles), ainsi que le **prix public (`Retail price`)** et le **coût unitaire moyen pondéré (`Unit price`)**.
* **ROI Historiquement Fiable :** Chaque lot met à jour votre base de coût afin que votre **Valeur du Stock**, votre **Bénéfice Potentiel** et votre **ROI** restent fiables à 100 % au fil des réimpressions.

![Ajout de Stock Merch Warehouse](./assets/merch-warehouse-add-stock.png)

## 3. `Merch Stand` (`Merch Store` — Encaisser les Fans au Concert)

Quand les lumières de la salle se rallument et que cinquante fans affluent vers la table de merch, ouvrez le quatrième onglet (**`Merch Store`**) de votre barre de navigation inférieure :

* **Panier Dynamique en 1 Tap :** Filtrez par catégorie (`T-SHIRT`, `HAT`, `LIGHTER`, etc.) ou recherchez par nom de visuel. **Appuyez sur n'importe quel bouton de prix** pour ajouter cette taille à votre panier actif — ou **maintenez appuyé sur une ligne** pour ajuster le stock directement depuis le comptoir.
* **Bouton Panier Flottant (`Cart`) :** Appuyez sur le bouton bleu flottant **`Cart`** en bas à droite dès que vous êtes prêt à encaisser le fan.
* **Réservation Atomique du Stock :** Dès qu'un article est placé dans un panier actif, BandMath réserve cette unité afin que deux membres encaissant sur deux téléphones différents ne puissent jamais vendre deux fois le dernier T-shirt taille M.

![Tableau de Bord Merch Stand](./assets/merch-stand-dashboard.png)

## 4. `POS Checkout Cart` (Tap to Pay, Espèces, Code QR, Prix Coûtant, Pourboires & Reçus)

Dans le panier d'encaissement, finalisez chaque vente proprement sans tableur :

* **Paiement par Carte (`Tap to Pay`), Espèces (`Cash`) & `Pay by QR Code` :** Acceptez [Tap to Pay sur iPhone & Android](/fr/docs/Merch_and_Payments/Tap_to_Pay), les [Stripe QR Codes](/fr/docs/Merch_and_Payments/Stripe_QR_Codes) (idéal pour les tournées internationales—avec **`Copy Payment Link`** pour partager directement le lien Stripe Checkout et **`Check Payment Status`** pour confirmer le paiement et ouvrir la **fenêtre de reçu par e-mail automatique**) ou les [Espèces physiques](/fr/docs/Merch_and_Payments/Accepting_Cash) avec sélection explicite de garde (`Cashbox` ou membre du groupe).
* **Achats Membres au Prix Coûtant (`At Cost`), Pourboires (`Tips`) & Remises (`Discount`) :** Basculez entre **Retail** et **`At Cost`** pour les achats d'un membre du groupe, saisissez des montants de **`Discount`** personnalisés ou enregistrez les pourboires (**`Tip`**) des fans directement au paiement.
* **Reçus Clients par E-mail (`Resend Customer Receipt`) :** Collectez les e-mails des clients (avec option facultative **`Join Mailing List`**) lors de l'encaissement, ou renvoyez un reçu plus tard directement depuis la page **Transaction Detail** de la commande merch.

![Panier POS Checkout](./assets/pos-checkout-cart.png)

## 5. `STOCK` (Valeur du Stock en Temps Réel, Bénéfice Potentiel, ROI & Recommandations)

Dans **`Menu (≡)` → `Merch Warehouse` → `STOCK`**, BandMath agit comme votre analyseur d'inventaire en temps réel — calculant la valeur financière, le potentiel de bénéfice et l'urgence de réassort de vos cartons physiques :

* **Indicateurs Clés (`INVENTORY SUMMARY`) :**
  * **Valeur du Stock (`STOCK VALUE`) :** Le coût d'achat total payé pour fabriquer ou imprimer les unités actuellement en main.
  * **Bénéfice Potentiel (`POT. PROFIT`) :** Le profit net total que vous dégagerez une fois que chaque article actuellement en stock aura été vendu à son prix public fixé.
  * **Total d'Unités (`TOTAL UNITS`) :** Nombre total d'articles physiques en stock toutes catégories et tailles confondues.
  * **Retour sur Investissement (`ROI`) :** Rendement attendu du capital sur la base du coût actuel par rapport au prix public (par exemple, `112.6%` signifie que chaque `€100` de stock rapporte `€112.60` de bénéfice en plus de votre coût d'achat).
* **Répartitions par Type & par Taille :** Consultez le total d'unités par type de produit (**Merch Type Distribution**, ex. `T-shirt: 173 · Lighter: 19 · Hat: 4`) et le comptage cumulé par taille (**Size Distribution (Units)** : `XS`, `S`, `M`, `L`, `XL`, `XXL`) afin de repérer les tailles `M` ou `L` manquantes avant de charger le van.
* **Recommandations d'Alerte Stock :** Le panneau **`Recommendations`** analyse la vitesse d'écoulement lors de vos derniers concerts et signale les articles à forte rotation qui risquent la rupture (ex. *"You only have 4 left. You will run out in 1 show!"*). Ajustez le seuil **`Shows until stock alert`** directement dans la carte pour l'adapter aux délais de votre imprimeur.

![Vue Stock Merch Warehouse](./assets/merch-warehouse-stock.png)

## 6. `UPDATE INVENTORY DETAILS` (Éditions en Tournée) & Fenêtres Merch

* **Détail par Visuel & Modifications Rapides :** La section inférieure de **`STOCK`** liste chaque visuel actif et déclinaison de taille avec les quantités exactes, les prix publics et la valeur totale au détail par ligne. Si vous retrouvez un T-shirt en plus dans un carton ou devez ajuster un prix en milieu de tournée, **appuyez sur n'importe quelle ligne d'article** pour ouvrir le tiroir **`UPDATE INVENTORY DETAILS`** — mettant à jour **`Quantity`**, **`Retail Price`** ou **`Unit Cost`** immédiatement (`SAVE UPDATES`).
* **Fenêtres Merch Automatiques par Concert :** Vous n'avez **pas** besoin d'associer manuellement chaque vente merch à un événement : chaque vente **`Cash`** ou **`Card`** encaissée dans le **`Merch Store`** (avec garde des espèces enregistrée sur **`Cashbox`** ou un membre du groupe) pendant la **Fenêtre de Vente Merch (`Merch Sales Time Window`)** d'un concert (par défaut `Evening (3 PM – 4 AM)`, ou personnalisable avec les préréglages `Show Day (12 AM – 4 AM)`, `Full Day (24h)` et `Weekend Festival (48h)`) est automatiquement reliée et attribuée à ce concert dans la [Closing Room Multi-Groupes](/fr/docs/Events_and_Closing_Room/Multi_Band_Closing_Room) — prête pour le calcul du pourcentage salle hors TVA et hors frais Stripe, sans aucun pointage manuel sur tableur.

![Tiroir Update Inventory Details](./assets/merch-update-qty.png)
