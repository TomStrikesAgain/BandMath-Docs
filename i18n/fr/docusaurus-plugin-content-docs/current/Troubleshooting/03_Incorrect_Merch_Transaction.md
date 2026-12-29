# Erreur sur une transaction merch

**Le scénario :**
Un membre du groupe était pressé au stand de merch et a encaissé par erreur le mauvais article ou la mauvaise taille (par exemple, un t-shirt M au lieu d'un L). Il s'en rend compte quelques minutes plus tard et doit corriger l'erreur.

**La solution : ajustement manuel du stock**
Que le client ait payé en espèces ou par carte bancaire, vous **ne devez pas supprimer la transaction** si le montant total encaissé était correct. Supprimer dans BandMath une transaction payée par carte bancaire ne déclenche pas de remboursement automatique auprès de votre prestataire de paiement (comme Stripe ou Square), et vous ne voulez pas obliger le client à repasser sa carte ou lui rendre du liquide pour une simple erreur de saisie de stock.

Pour corriger l'erreur :
1. Laissez la transaction intacte dans le grand livre. Le montant financier correspond exactement à l'argent déposé dans votre caisse ou sur votre compte bancaire.
2. Un Admin doit se rendre sur la page **`Merch Inventory`** et effectuer un appui long sur l'article concerné.
3. Ajustez manuellement les quantités en stock pour refléter la réalité (par exemple, ajoutez manuellement `+1` au stock du t-shirt M et retirez `-1` au stock du t-shirt L).

Cela corrige instantanément vos niveaux de stock physique pour le reste de la tournée sans laisser de traces de transactions supprimées dans votre grand livre financier.