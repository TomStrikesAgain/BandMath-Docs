---
sidebar_position: 4
sidebar_label: Fiscalité de Tournée & Clôtures de Soirée
---

# Fiscalité de tournée, TVA billetterie & clôtures de soirée (UE & US)

Lorsque les lumières se rallument après le rappel et que tout le monde se réunit en loge ou au bureau pour clôturer la soirée, le moyen le plus rapide pour un groupe, un promoteur ou une salle de perdre de l'argent par erreur consiste à partager la recette **brut** sans en extraire d'abord les taxes à la consommation.

Qu'il s'agisse de la **TVA (Taxe sur la Valeur Ajoutée)** dans l'Union européenne et au Royaume-Uni ou de la **Sales Tax** d'un État à l'autre aux États-Unis, la taxe perçue auprès des fans à la porte ou au stand de merch n'est **pas** un revenu du concert — c'est de l'argent détenu pour le compte de l'État.

Ce guide explique comment fonctionnent réellement les taxes dans la musique live en Europe et en Amérique du Nord, pourquoi le taux de taxe sur les billets et celui sur le merch ne sont presque jamais identiques, et comment le **modèle fiscal à deux niveaux** de BandMath protège chaque groupe, tour manager et salle au moment du règlement.

---

## 1. Pourquoi la taxe compte au moment de la clôture du soir

Chaque billet ou t-shirt vendu à un fan dans une juridiction taxable inclut une part due à l'administration fiscale. Pour trouver le véritable **Revenu Net** à partir d'une vente TTC, on divise le prix brut par `1 + Taux de taxe` :

```text
Revenu Net = Recette Brute / (1 + Taux de taxe)
Provision Fiscale = Recette Brute - Revenu Net
```

### Le piège du « partage sur le brut »

Imaginez qu'une salle encaisse **5 350 €** de ventes de billets dans un pays appliquant **7 % de TVA sur la billetterie** (`5 000 €` de Revenu Net + `350 €` de TVA) :
* **Si vous partagez le Brut (`80 % / 20 %` de 5 350 €) :** Le groupe repart avec 4 280 € et la salle garde 1 070 €. À la fin du trimestre, la salle (en tant que vendeur officiel ayant encaissé ces ventes) doit toujours reverser à l'État l'intégralité des **350 €** de TVA — il ne lui reste donc que 720 € (`14,4 %` au lieu de `20 %`).
* **Si vous partagez le Net (`80 % / 20 %` après déduction des 7 % de TVA) :** La provision fiscale de **350 €** reste chez l'entité qui a encaissé les billets afin qu'elle puisse payer l'État. Le **Pool Billetterie Net de 5 000 €** restant est réparti proprement : **4 000 €** pour le groupe et **1 000 €** pour la salle.

### Commissions merch des salles (`15 %–25 %`)

Exactement la même règle s'applique lorsqu'une salle prélève un pourcentage sur les ventes de merchandising d'un groupe (*venue merch cut* ou *hall fee*) :
* Parce que le groupe est le vendeur officiel sur son propre **`Merch Stand`**, il est légalement responsable du reversement de la TVA ou de la *Sales Tax* sur chaque t-shirt vendu, ainsi que de la prise en charge des frais de traitement par carte Stripe.
* La pratique standard de l'industrie calcule la commission merch de la salle **nette de taxe et de frais bancaires**. Autrement, le groupe paierait à la salle une commission de 20 % sur de l'argent fiscal appartenant à l'État et sur des frais de traitement déjà prélevés par Stripe !

:::tip
Dans BandMath, chaque calcul de clôture — aussi bien pour les **Pools Billetterie** que pour les **Commissions Merch Salle** — déduit automatiquement en premier lieu la provision fiscale applicable et les frais de traitement par carte, garantissant ainsi que ni le groupe ni la salle ne paient jamais de commission sur l'argent des impôts.
:::

---

## 2. Fonctionnement de la fiscalité de tournée dans l'Union européenne (UE & RU)

Selon la législation européenne sur la TVA, les concerts live et les ventes de merchandising sur place suivent la **règle du lieu de prestation** : les droits d'entrée à l'événement (billets) comme les biens physiques vendus sur place aux fans (merch) sont taxés aux taux du pays où se situe physiquement la salle.

En tournée en Europe, deux réalités fiscales majeures influencent presque chaque clôture de concert :

### Nuance européenne n° 1 : TVA Billetterie ≠ TVA Merch

La quasi-totalité des États membres de l'UE considèrent l'accès aux concerts live comme une activité culturelle protégée bénéficiant d'un **taux de TVA réduit**, tout en taxant le merchandising physique (t-shirts, sweats, vinyles, casquettes) au **taux normal des biens** :

| Pays | TVA Billets de concert (taux culturel réduit) | TVA Merch physique (taux normal des biens) |
| :--- | :--- | :--- |
| **Allemagne** | `7 %` | `19 %` |
| **France** | `5,5 %` *(ou `2,1 %` pour les premières représentations éligibles)* | `20 %` |
| **Pays-Bas** | `9 %` | `21 %` |
| **Belgique** | `6 %` | `21 %` |
| **Espagne** | `10 %` | `21 %` |
| **Autriche** | `13 %` | `20 %` |
| **Pologne** | `8 %` | `23 %` |

En raison de cet écart, un « taux de taxe unique par concert » ne peut jamais régler correctement à la fois la billetterie et le stand de merch en Europe.

### Nuance européenne n° 2 : Têtes d'affiche assujetties à la TVA vs premières parties exonérées (`0 %` PME)

Sur une affiche à plusieurs groupes, différents artistes sur la même scène ont souvent des statuts fiscaux légaux totalement différents :
* **Groupes en tournée et salles assujettis à la TVA :** Les groupes établis et les salles immatriculés à la TVA doivent extraire `19 %–21 %` de TVA sur leurs ventes de merch.
* **Groupes indépendants et premières parties exonérés de TVA (`0 %`) :** Les groupes émergents bénéficiant du régime d'exonération des petites entreprises de leur pays (comme la *Kleinunternehmerregelung* en Allemagne, la *Franchise en base de TVA* en France, ou le **régime PME transfrontalier de l'UE**) sont légalement **exonérés de TVA (`0 %`)**. Ils ne facturent pas de TVA sur leur merch et ne peuvent pas déduire la TVA sur leurs achats.

Si une clôture imposait un taux forfaitaire de `20 %` de TVA merch à une première partie exonérée, cela réduirait artificiellement son net merch avant le calcul de la commission de la salle. À l'inverse, imposer `0 %` à une tête d'affiche assujettie l'amènerait à surpayer la commission de la salle à même sa dette de TVA.

---

## 3. Fonctionnement de la *Sales Tax* aux États-Unis

Aux États-Unis, il n'existe pas de TVA fédérale. À la place, les ventes au détail sont régies par la **Sales Tax** des États, comtés et municipalités (ainsi que des taxes locales sur les entrées — *Admissions / Amusement Taxes* — sur les billets dans certaines villes et certains États).

### Lien physique (*Physical Presence Nexus*) en tournée

Lorsque votre groupe installe un stand de merch dans une salle d'un autre État, la vente en personne de biens physiques crée généralement un **lien de présence physique** (*physical presence nexus*) temporaire dans cette juridiction pour le soir du concert :
* **Variations de taux locales :** Un concert un mardi soir à Austin, au Texas (`8,25 %` de *sales tax* combinée État + ville) applique un taux totalement différent d'un concert le jeudi soir à Portland, dans l'Oregon (`0 %` de *sales tax* d'État).
* **Exonérations spécifiques par produit :** Quelques États américains exonèrent les vêtements courants (comme les t-shirts et sweats) en dessous d'un certain seuil en dollars tout en continuant de taxer les vinyles, affiches et accessoires (par exemple la Pennsylvanie, le New Jersey, le Massachusetts et New York en dessous de `110 $`).

### Tarification ronde TTC au stand de merch

Aucun groupe n'a envie de rendre la monnaie en pièces dans un club sombre parce qu'un t-shirt à `30 $` est passé à `32,48 $` avec la taxe. Aux États-Unis, les groupes en tournée affichent leurs prix en montants ronds et nets, **taxes comprises** (`T-shirt 30 $`, `Vinyle 40 $`).

Pendant le concert, les fans paient des prix ronds. En fin de soirée, BandMath utilise le calcul TTC (`30 $ / 1,0825 = 27,71 $ Net`, `2,29 $ Provision Fiscale`) pour orienter la part exacte de taxe vers votre [VAT Bank](../Team_Management/06_The_VAT_Bank.md) et calculer la commission merch de la salle strictement sur votre revenu net de `27,71 $`.

---

## 4. Comment BandMath modélise cela proprement : la transparence à deux niveaux

Pour prendre en charge à la fois les règles européennes de TVA réduite sur les billets / normale sur le merch et les affiches à plusieurs groupes aux statuts fiscaux mixtes, BandMath sépare la fiscalité du concert en deux niveaux transparents et indépendants :

### Niveau 1 : Taux de taxe billetterie standardisé par événement

La taxe sur les billets s'applique à l'entrée d'un événement précis dans une salle précise ; elle est donc uniformisée sur l'ensemble du concert :
1. **Défini en amont sur l'événement :** L'organisateur de l'événement (Salle, Tour Manager ou Groupe organisateur) définit l'**`Event Ticket Tax Rate`** (Taux de taxe billetterie de l'événement) lors de la création ou de la modification de l'événement.
2. **Visible dans l'en-tête de l'événement :** Chaque participant à l'affiche voit le badge de taxe billetterie actif (par exemple, **`[ TICKET TAX 7% ]`**) directement dans l'en-tête de l'événement, et l'organisateur peut l'ajuster avant de verrouiller la clôture finale.
3. **Protège chaque encaisseur de billets :** Chaque billet vendu pour cet événement — qu'il s'agisse d'une prévente en ligne ou d'un billet à la porte encaissé en espèces ou via Tap to Pay par la salle, le Tour Manager ou n'importe quel groupe — utilise cet unique **`Event Ticket Tax Rate`** convenu. Celui qui a encaissé la vente conserve la provision fiscale exacte sur son propre compte pour ne jamais être à découvert au moment de déclarer ses impôts, tandis que le **Pool Billetterie Net** rejoint le **`Closing Room`** pour le partage.

### Niveau 2 : Taux de taxe merch par groupe avec transparence sur la Deal Sheet

Parce que chaque groupe est légalement le vendeur officiel de son propre merchandising, chaque groupe contrôle son propre **`Merch Tax Rate`** dans ses **`Band Settings`** (ou directement depuis sa carte **`Show Call Sheet`**) :
1. **Routage automatique vers la VAT Bank :** Chaque fois qu'un groupe vend du merch dans le **`Merch Stand`** lors d'un concert, son taux de taxe merch configuré met automatiquement de côté la provision fiscale dans la [VAT Bank](../Team_Management/06_The_VAT_Bank.md) de son groupe dans **`Standings`**.
2. **Transparence Call Sheet & Deal Sheet :** Dans une salle de clôture réunissant plusieurs groupes, une salle ou un promoteur ne devrait jamais avoir à deviner pourquoi deux groupes ayant des ventes brutes de merch similaires affichent des montants nets différents. BandMath affiche le taux de taxe merch déclaré de chaque groupe directement sur :
   * Sa carte d'information **`Show Call Sheet`** (visible par le responsable de clôture et le groupe).
   * Chaque ligne de commission merch de la **`Deal Sheet`** — en affichant le calcul exact en toute clarté (par exemple, `15% of €228.77 (Net of 19% VAT & Stripe)` pour une tête d'affiche assujettie à la TVA, ou `15% of €142.50 (0% VAT · Net of Stripe)` pour une première partie exonérée).

:::note
Besoin de modifier le taux de taxe merch de votre groupe en passant une frontière pendant la tournée ? Mettez à jour votre taux de taxe dans **`Band Settings`** avant d'ouvrir votre **`Merch Stand`** pour la soirée : BandMath appliquera le nouveau taux aux ventes et à la **`Deal Sheet`** de cette soirée sans modifier aucun de vos concerts précédents !
:::