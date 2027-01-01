# Guide Marchand pour Tap to Pay sur iPhone et Android

![Apple Tap to Pay on iPhone Lifestyle](./assets/apple_tap_to_pay_goods.jpg)

Accepter les paiements sans contact en personne est plus simple que jamais avec **Tap to Pay sur iPhone** et **Tap to Pay sur Android**.

Ces technologies transforment votre smartphone habituel en un terminal de paiement sans contact sécurisé. Elles permettent aux **Groupes (`Bands`)**, **Promoteurs (`Promoters`)**, **Salles (`Venues`)** et **`Tour Managers`** d'accepter les cartes bancaires sans contact physiques ainsi que les portefeuilles numériques comme **Apple Pay** et **Google Pay** directement sur leur appareil — sans lecteur de carte ni boîtier supplémentaire.

:::warning Limitation des Tournées Internationales
En raison des réglementations bancaires, Tap to Pay sur iPhone et Tap to Pay sur Android **fonctionnent uniquement dans votre pays d'origine** (le pays où votre compte bancaire Stripe est enregistré). Lorsque vous tournez à l'étranger, utilisez les [Stripe QR Codes](/fr/docs/Merch_and_Payments/Stripe_QR_Codes) (`Pay by QR Code` dans le panier) pour encaisser les paiements par carte en toute fluidité.
:::

## Configurer Tap to Pay

Avant d'encaisser par carte au stand de merch ou à la porte :
1. Ouvrez **`Menu (≡)` → `Settings`** (`BAND SETTINGS` ou `VENUE / PROMOTER SETTINGS` → `USER SETTINGS`) et connectez votre compte **Stripe Payouts**.
2. Activez Tap to Pay (`Welcome to Tap to Pay`) lorsqu'on vous le propose — ou activez-le depuis `Settings` si vous voyez le message **`Tap to Pay is Not Enabled`** au moment de l'encaissement.

![Tap to Pay Welcome Setup](./assets/ttp-welcome.png)

## Vendre du Merch vs. Vendre des Billets à la Porte

Vous pouvez utiliser Tap to Pay dans les deux flux d'encaissement en personne de BandMath :
* **Au Stand Merch (Groupes) :** Appuyez sur les articles et tailles dans **`Merch Store`**, ouvrez le panier flottant (`SHOPPING CART`) et sélectionnez **`Card`**.
* **Au Guichet / à la Porte (Promoteurs, Salles, Tour Managers & Groupes) :** Ouvrez **`Event Details` → `TICKETS`** (ou un Terminal Matériel appairé), ajoutez des billets sur place (`ADD TICKET`) et sélectionnez **`Card`** dans **`SHOPPING CART`**. Consultez [Billetterie Porte, Terminaux & Mode Bouncer](/fr/docs/Events_and_Closing_Room/Door_Tickets_and_Bouncer_Mode).

![Enable Tap to Pay Prompt](./assets/enable-ttp-sheet.png)

## Comment Accepter un Paiement (iPhone)

![Tap to Pay Merchant Education Guide](./assets/ttp-merchant-education.png)

1. Finalisez votre commande dans **`SHOPPING CART`** et sélectionnez **`Card`**.
2. Présentez votre iPhone au client. L'écran affiche le montant facturé, le nom du marchand et l'invite sans contact.
3. Demandez au client de maintenir sa carte sans contact horizontalement, ou son iPhone / Apple Watch, contre le **bord supérieur de votre iPhone**, au-dessus du symbole sans contact.
4. Lorsque la coche de validation apparaît, le paiement est terminé !

## Comment Accepter un Paiement (Android)

1. Finalisez votre commande dans **`SHOPPING CART`** et sélectionnez **`Card`**.
2. Présentez votre téléphone Android au client.
3. Demandez au client de maintenir sa carte sans contact ou son appareil connecté contre la **zone de l'antenne NFC au dos de votre téléphone**.
4. Une fois approuvé, le paiement se termine automatiquement !

### Saisie du Code PIN (SCA)
Si la banque du client exige un code PIN (fréquent en Europe), l'interface bascule automatiquement vers un clavier PIN sécurisé afin que le fan puisse saisir son code à l'écran *(nécessite une carte sans contact compatible PIN en ligne)*.

## Frais de Traitement

Lorsque vous encaissez un paiement Tap to Pay, il passe par Stripe Terminal. Pour les cartes européennes, les frais Stripe se décomposent simplement ainsi :

1. **Frais de Transaction Standard (`1.4% + €0.10`) :** Commission standard de Stripe par transaction, prélevée au moment de la vente.
2. **Frais Terminal « Tap on Mobile » (`€0.10`) :** Frais fixes Stripe par contact, regroupés et facturés une fois par jour.
3. **Frais Anti-Fraude Radar (`€0.05`) :** Déclenchés uniquement sur les transactions en ligne / saisies manuellement (comme le paiement QR ou la saisie manuelle de carte), jamais sur les paiements physiques sans contact.

## Sécurité & Confidentialité

* **Chiffré de Bout en Bout :** Toutes les transactions sans contact sont chiffrées et traitées via les composants de sécurité matériels de Stripe Terminal / Apple / Google.
* **Aucune Donnée Bancaire Stockée :** Les numéros de carte ne sont jamais enregistrés sur votre téléphone ni sur les serveurs de BandMath.

## Appareils Compatibles

* **iPhone :** iPhone XS ou modèle ultérieur exécutant la dernière version d'iOS.
* **Android :** NFC activé, services Google Play actifs et **Options pour les développeurs désactivées (OFF)** dans les paramètres Android (Stripe bloque la sécurité PIN/sans contact lorsque les Options pour les développeurs sont activées).

<br />
<small>

[Conditions applicables.](/fr/docs/Terms_of_Service#apple-disclaimers)

</small>
