# Stock manquant ou affiché à zéro

**Le problème :**
Vous regardez votre **`Merch Stand`** et un article affiche une quantité bien inférieure à ce que vous avez physiquement sous la main, voire un stock à `0` — alors que vous savez pertinemment qu'il en reste dans la caisse de merch !

**La cause :**
Vous avez probablement des articles en attente dans votre panier actif.

Pour éviter que deux membres du groupe ne vendent accidentellement le même t-shirt physique au même moment (double vente), BandMath réserve automatiquement le stock dès qu'un article est ajouté à un panier. Si un t-shirt reste dans un panier actif ou abandonné, il est immédiatement déduit du stock disponible affiché, même si la vente n'a pas encore été finalisée.

**La solution :**
1. Rendez-vous sur l'écran **`Checkout`** ou **`Cart`** (Panier) dans l'application BandMath.
2. Vérifiez les articles actuellement présents dans le panier.
3. Appuyez sur **`Clear Cart`** (ou balayez pour retirer les articles un par un).

Dès que le panier est vidé, les articles réservés sont instantanément libérés dans votre stock disponible, et vos quantités redeviennent normales !