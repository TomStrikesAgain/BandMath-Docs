# Correction rétroactive de TVA

**Le scénario :**
Un groupe enregistre toute une soirée de ventes de merch via le système de caisse (POS). À la fin du concert, ils réalisent que le taux de taxe du groupe était mal configuré. Par conséquent, la `VAT Bank` a prélevé soit trop, soit pas assez sur la cagnotte des bénéfices à travers des dizaines de transactions.

**Le cauchemar :**
Dans un tableur classique, le groupe devrait modifier manuellement chaque ligne une par une et recalculer la part de chaque membre.

**La solution BandMath (« Le grand ajustement ») :**
Les groupes n'ont pas besoin de supprimer la moindre transaction ni de toucher à leur stock de merch. Grâce à l'algorithme de routage en partie double, ils peuvent corriger toute la soirée en quelques secondes avec une seule transaction manuelle.

Calculez d'abord l'écart total (par exemple : « Nous avons collecté 100 $ de taxe, mais nous aurions dû collecter 150 $. Il nous manque 50 $ »).

### Scénario A : La TVA était trop BASSE (il manque 50 $)
S'il manque 50 $ de taxe au groupe, cela signifie que les membres ont accidentellement empoché 50 $ de bénéfices qui reviennent légitimement à l'administration fiscale.
1. Allez dans le grand livre et appuyez sur **`Add Transaction`**.
2. Créez une **Dépense (`Expense`)** manuelle de **50 $** et intitulez-la « Correction TVA ».
3. Définissez le champ **`Paid By`** sur **`VAT Bank`**.

*Résultat :* L'algorithme enregistre instantanément que la VAT Bank a avancé une dépense de 50 $ pour le groupe. Il déduit automatiquement la part respective des soldes de chaque membre actif et transfère cet argent directement sur le solde de la VAT Bank.

### Scénario B : La TVA était trop ÉLEVÉE (trop-perçu de 50 $)
Si la VAT Bank a capté 50 $ de trop par erreur, cela signifie que la VAT Bank détient 50 $ des bénéfices qui appartiennent légitimement au groupe.
1. Allez dans le grand livre et appuyez sur **`Add Transaction`**.
2. Créez une **Recette (`Income`)** manuelle de **50 $** et intitulez-la « Remboursement TVA ».
3. Définissez le champ **`Collected By`** sur **`VAT Bank`**.

*Résultat :* L'algorithme voit que la VAT Bank vient d'encaisser 50 $ de revenus du groupe. Il oblige instantanément la VAT Bank à restituer cet argent et le redistribue équitablement dans les soldes des membres du groupe.