# L'achat « au prix coûtant » par un membre

**Le scénario :**
Un membre du groupe souhaite acheter l'un des t-shirts du groupe pour lui-même, mais il veut seulement payer le coût de gros (par exemple, le t-shirt coûte 5 $ à imprimer, mais est vendu 25 $ au public). Il veut prendre le t-shirt, s'assurer que le stock reste exact et rembourser correctement le reste du groupe pour ce coût d'achat.

**Le cauchemar :**
Dans un tableur, vous devriez déduire le stock manuellement, calculer le prix de revient, puis injecter d'une manière ou d'une autre une dette de 5 $ pour ce membre précis sans gonfler vos chiffres de ventes au détail brutes.

**La solution BandMath (le passage en caisse POS « At Cost ») :**
Parce que BandMath gère le stock et le routage en partie double de manière fluide, cette opération est traitée exactement comme une vente classique à un fan, mais en utilisant l'option intégrée « At Cost » (Au prix coûtant).

1. Allez dans le **Point de vente (POS)** et ajoutez le t-shirt au panier.
2. Sous le total du merch, basculez le sélecteur de tarification de **`Retail`** (Prix public) à **`At Cost`** (Prix coûtant). Cela réduit automatiquement le total du panier pour correspondre exactement au coût de gros des articles.
3. Appuyez sur **`Cash`**, assurez-vous que le membre du groupe actif est bien la personne qui prend le t-shirt, puis appuyez sur **`Go!`** pour valider.
*Note : Aucune somme d'argent physique n'a besoin de changer de main.*

![Bascule At Cost dans le POS](./assets/pos-at-cost-toggle.png)

**Pourquoi cela fonctionne parfaitement :**
* **Stock et analytique :** Le système POS déduit automatiquement le t-shirt du stock et enregistre la vente à 5 $. Cela garantit que le retour sur investissement et les marges bénéficiaires dans **`Sales Analyzer`** restent exacts à 100 % (le t-shirt n'apparaît ni « perdu » ni volé).
* **Le routage du règlement :** L'algorithme enregistre que le membre du groupe a « encaissé » 5 $ en espèces. Comme aucun billet réel n'a été déposé dans un coffre, ce membre détient personnellement ces 5 $. L'algorithme répartit automatiquement ces 5 $ de recette entre les membres du groupe : le membre « devra » donc effectivement le reste de la somme au groupe sur sa part, remboursant parfaitement l'équipe du coût du t-shirt !