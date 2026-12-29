# Travailler avec des vendeurs de merch embauchés

Si votre groupe engage régulièrement des vendeurs locaux rémunérés à l'heure pour tenir le stand de merch lors des concerts, suivre leurs caisses en espèces et leurs ventes par carte peut sembler complexe. Pourtant, vous pouvez suivre avec exactitude l'argent liquide qu'ils détiennent sans avoir à inviter ces travailleurs temporaires dans votre espace BandMath avec leur numéro de téléphone ou leur e-mail personnel.

À la place, nous recommandons de configurer des comptes génériques dédiés « Merch Station ».

## 1. Créer des comptes génériques

Plutôt que d'inviter une personne nominativement, un Admin peut créer un **Profil Actif** générique pour le stand de merch.

1. Créez une adresse e-mail fictive ou utilisez un alias du groupe (par exemple, `merch1@votregroupe.com`).
2. Générez un code d'invitation depuis la page **`Band Settings`** pour un nouveau membre nommé « Merch Station 1 ».
3. Téléchargez l'application BandMath sur votre iPad ou téléphone dédié au merch.
4. Utilisez l'adresse e-mail dédiée pour créer un compte et rejoindre le groupe avec le code d'invitation.
5. L'appareil peut désormais rester connecté en permanence à ce compte générique.

:::tip

Si vous tenez plusieurs stands de merch dans de grandes salles, vous pouvez créer « Merch Station 2 », « Merch Station 3 », etc., chacun avec son propre appareil.

:::

## 2. Tenir le stand (POS)

Pendant le concert, le vendeur embauché utilise la caisse (POS) sur son appareil dédié exactement comme n'importe quel membre du groupe.

* **Ventes en espèces :** Lorsque le vendeur enregistre une vente en espèces, BandMath attribue automatiquement cet argent liquide au profil « Merch Station 1 ». Dans le grand livre, Merch Station 1 « doit » désormais cet argent au groupe parce qu'il le détient physiquement dans sa caisse.
* **Ventes par carte bancaire :** Lorsqu'il enregistre une vente par carte, l'argent va directement sur votre Band Bank (ou le compte Stripe/bancaire connecté). Les transactions par carte n'affectent pas le solde d'espèces physiques du vendeur dans BandMath.

## 3. Remise des espèces en fin de soirée

À la fin du concert, il est temps de faire les comptes de la caisse et de récupérer le liquide. Le grand livre BandMath indique exactement combien d'espèces « Merch Station 1 » est censé détenir d'après ses ventes en liquide.

1. Le vendeur embauché compte sa caisse et remet physiquement les espèces à un membre du groupe ou au Tour Manager.
2. Dans BandMath, enregistrez une transaction **`Transfer`** (Virement) :
   * **Qui a payé (`Who Paid`) :** Merch Station 1
   * **Qui doit (`Who Owes`) :** Tour Manager (ou la personne qui a récupéré l'argent)
   * **Montant (`Amount`) :** Le total des espèces remises (par exemple, 500 $)
3. **La magie opère :** Cela remet instantanément à zéro le solde de la Merch Station (elle ne doit plus rien au groupe) et transfère la garde de ces espèces au Tour Manager, qui est désormais chargé de les déposer ou de les garder en sécurité !

:::note

Comme les vendeurs embauchés sont payés séparément (par exemple à l'heure sur une paie ultérieure), leur rémunération est totalement découplée du rapprochement de caisse nocturne du merch. Lorsque vous les paierez, vous pourrez simplement enregistrer ce salaire comme une Dépense (`Expense`) classique payée par la Band Bank !

:::