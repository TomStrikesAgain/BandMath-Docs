# Stripe QR Codes (`Pay by QR Code`)

Le paiement par **Stripe QR Code** de BandMath offre un moyen rapide et fiable d'accepter les paiements par carte, Apple Pay et Google Pay directement depuis le téléphone du fan, sans matériel NFC sans contact. C'est également le mode de paiement par carte requis pour les [Tournées Multi-Devises](/docs/Touring_Playbooks/cross-border-touring-one-home-currency) lorsque votre groupe joue hors de son pays d'origine, puisque Tap to Pay est limité au pays de votre compte bancaire Stripe.

## Comment ça Marche

Lors de l'encaissement d'une commande merch ou d'un billet à la porte dans **`SHOPPING CART`** :
1. Préparez la commande dans **`Merch Store`** (ou le POS Billetterie Porte) et ouvrez **`SHOPPING CART`**.
2. Appuyez sur le bouton **`Pay by QR Code`** juste en dessous des moyens de paiement **`Card`** et **`Cash`**.
3. BandMath génère un QR code de paiement unique, valable 30 minutes, directement sur votre écran (avec **`Copy Payment Link`** si vous souhaitez envoyer le lien de paiement au fan par SMS ou messagerie).
4. Le fan scanne le QR code avec l'appareil photo de son smartphone (ou ouvre le lien copié) et règle sur Stripe Hosted Checkout via **Apple Pay**, **Google Pay** ou carte bancaire.

![Pay by QR Code in Shopping Cart](./assets/pos-checkout-cart.png)

## Synchronisation en Temps Réel & Validation

L'application BandMath écoute les confirmations webhook Stripe en direct :
* Dès que le fan termine son paiement sur son téléphone, BandMath ferme automatiquement la fenêtre QR, déduit le stock (ou valide/émet les billets), crédite **`Band Bank`** et **`VAT RES.`**, et ouvre la **fenêtre de reçu par e-mail automatique** pour envoyer le reçu immédiatement.

### Vérifier le Statut du Paiement (`Check Payment Status`)
Dans les salles en sous-sol ou clubs avec un Wi-Fi faible, l'événement en direct peut parfois avoir un léger retard par rapport à la confirmation sur l'écran du fan. Si le fan vous montre un écran de paiement validé, appuyez simplement sur **`Check Payment Status`** dans la fenêtre QR pour interroger directement le statut de la commande—une fois confirmé, BandMath finalise la vente et ouvre la **fenêtre de reçu par e-mail automatique**.

## Annuler une Commande

Si un fan change d'avis ou quitte la file avant de payer, fermez la fenêtre QR code. BandMath appelle immédiatement l'API Stripe pour **invalider explicitement cette session de paiement** afin que le fan ne puisse pas payer plus tard un lien QR expiré ou abandonné après être parti.
