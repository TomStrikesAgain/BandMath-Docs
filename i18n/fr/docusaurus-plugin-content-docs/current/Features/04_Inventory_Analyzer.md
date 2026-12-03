# `Merch Warehouse` & Analyseur d'Inventaire (`Inventory Analyzer`)

Accessible directement depuis le **Menu Latéral (`≡`) → `Merch Warehouse`**, l'onglet **`STOCK`** sert d'**Analyseur d'Inventaire** en temps réel — calculant la valeur financière, le potentiel de bénéfice et l'urgence de réassort de vos cartons de merch physiques.

![Merch Warehouse Stock View](./assets/merch-warehouse-stock.png)

## Indicateurs Clés (`INVENTORY SUMMARY`)

En haut de **`Merch Warehouse` → `STOCK`**, BandMath calcule un aperçu global en direct de votre stock de tournée :

* **Valeur du Stock (`STOCK VALUE`) :** Le coût d'achat total payé pour fabriquer ou imprimer les unités actuellement en main.
* **Bénéfice Potentiel (`POT. PROFIT`) :** Le profit net total que vous dégagerez une fois que chaque article actuellement en stock aura été vendu à son prix public fixé.
* **Total d'Unités (`TOTAL UNITS`) :** Nombre total d'articles physiques en stock toutes catégories et tailles confondues.
* **Retour sur Investissement (`ROI`) :** Rendement attendu du capital sur la base du coût actuel par rapport au prix public (par exemple, `112.6%` signifie que chaque `€100` de stock rapporte `€112.60` de bénéfice en plus de votre coût d'achat).

## Répartitions par Type & par Taille

Juste sous le résumé financier, BandMath détaille les quantités totales selon :
* **Merch Type Distribution :** Total d'unités par type de produit (ex. `T-shirt: 173 · Lighter: 19 · Hat: 4`).
* **Size Distribution (Units) :** Comptage cumulé des vêtements par taille (`XS`, `S`, `M`, `L`, `XL`, `XXL`) afin de repérer les tailles `M` ou `L` manquantes avant de charger le van.

## Recommandations d'Alerte Stock

Le panneau **`Recommendations`** analyse la vitesse d'écoulement lors de vos derniers concerts et signale les références qui risquent la rupture (ex. *"You only have 4 left. You will run out in 1 show!"*). Ajustez le seuil **`Shows until stock alert`** directement dans la carte pour l'adapter aux délais de votre imprimeur.

## Détail par Visuel & Modifications Rapides (`UPDATE INVENTORY DETAILS`)

La section inférieure de **`STOCK`** liste chaque visuel actif et déclinaison de taille avec les quantités exactes, les prix publics et la valeur totale au détail par ligne de taille.

Si vous retrouvez un T-shirt en plus dans un carton ou devez ajuster un prix en milieu de tournée, **appuyez sur n'importe quelle ligne d'article** pour ouvrir le tiroir **`UPDATE INVENTORY DETAILS`** — mettant à jour **`Quantity`**, **`Retail Price`** ou **`Unit Cost`** immédiatement (`SAVE UPDATES`).

![Update Inventory Details Sheet](./assets/merch-update-qty.png)
