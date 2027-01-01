# Utilisateurs Supprimés (`Deleted Users`)

En vertu des lois sur la confidentialité comme le RGPD et le CCPA, les utilisateurs ont le droit de supprimer leur compte et leurs données personnelles. Cependant, dans un grand livre en partie double comme BandMath, supprimer brutalement la fiche d'un membre casserait chaque reçu historique et chaque partage auquel il a participé, déséquilibrant les comptes du groupe.

BandMath résout ce problème proprement grâce à l'**Anonymisation de Profil** combinée à la **Protection du Seul Admin (`Sole Admin Ownership Guard`)**.

## 1. Résoudre la Propriété du Groupe avant Suppression (`RESOLVE BAND OWNERSHIP`)

Depuis **`Menu (≡)` → `Settings` → `USER SETTINGS` → `Delete Account`**, BandMath vérifie si vous êtes actuellement le **seul Admin** d'un espace groupe actif comptant encore d'autres membres :

![Resolve Band Ownership Guard](./assets/delete-account-guard.png)

* Si vous êtes l'unique Admin sur un groupe partagé, BandMath met la suppression en pause avec **`RESOLVE BAND OWNERSHIP`** et vous invite soit à **promouvoir un autre membre en Admin** dans `BAND SETTINGS` → `Current Roster`, soit à **supprimer l'espace groupe** (`Delete Band Forever`) au préalable.

## 2. Anonymisation du Profil (`"Deleted User"`)

Une fois la propriété des groupes résolue et la suppression confirmée, BandMath efface toutes les Informations Personnellement Identifiables (PII) :
* Votre nom affiché sur les anciens grands livres du groupe devient **`"Deleted User"`**.
* Votre `user_id` d'authentification, votre adresse e-mail et votre connexion personnelle sont définitivement supprimés.
* Votre fiche membre passe en inactive (`Active = false`, `Merch cut = false`) afin de vous exclure de tout futur partage ou vente.

## 3. Préserver l'Intégrité Mathématique

Parce que les écritures passées conservent la référence anonymisée, chaque plein d'essence historique, règlement de concert et virement des tournées précédentes reste équilibré à 100 % pour le reste du groupe.

:::note Quitter un Seul Groupe vs. Supprimer Tout votre Compte
Si vous quittez simplement un groupe (ou terminez une tournée en tant que musicien remplaçant) et souhaitez conserver votre identifiant BandMath et vos autres groupes intacts, appuyez sur **`Leave This Band`** tout en bas de `BAND SETTINGS` au lieu de supprimer votre compte. Consultez [Admins vs. Membres](/fr/docs/Team_Management/Admins_vs_Members).
:::
