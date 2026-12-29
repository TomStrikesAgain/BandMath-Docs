# Gérer les moyens de paiement

BandMath s'associe à **Stripe** pour gérer de manière sécurisée toutes vos données de facturation et d'abonnement. Cela garantit que vos informations de carte bancaire ne sont jamais stockées directement sur les serveurs de BandMath.

## Mettre à jour votre carte bancaire

Si votre carte bancaire a expiré, ou si vous souhaitez simplement basculer la facturation sur une autre carte, vous pouvez le faire via le portail client Stripe.

1. Rendez-vous sur **[account.itsbandmath.com](https://account.itsbandmath.com)** dans votre navigateur web.
2. Connectez-vous et sélectionnez **`Manage Subscription`**.
3. Cela ouvrira le portail client sécurisé Stripe.
4. Dans la section **`Payment Methods`**, vous pouvez ajouter une nouvelle carte, supprimer une ancienne carte ou définir un nouveau moyen de paiement par défaut.

![Portail client Stripe](./assets/stripe-customer-portal.png)

## Échecs de paiement

Si un paiement d'abonnement récurrent échoue, Stripe tentera automatiquement de débiter la carte à nouveau quelques jours plus tard. Vous recevrez un e-mail de notification vous invitant à mettre à jour votre moyen de paiement.

Si le paiement continue d'échouer après plusieurs tentatives, l'espace de travail de votre groupe sera automatiquement rétrogradé vers la formule gratuite/de base jusqu'à ce que le problème de paiement soit résolu.