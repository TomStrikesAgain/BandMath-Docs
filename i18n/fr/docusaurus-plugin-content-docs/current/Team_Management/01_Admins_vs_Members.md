# Admins vs. Membres

BandMath utilise un système de permissions par rôle simple mais rigoureux dans **`BAND SETTINGS` → `Current Roster`** afin que votre grand livre financier reste propre et sécurisé.

![Band Settings Current Roster Matrix](./assets/admin-member-roles.png)

## Contrôles de `Current Roster` (`Active`, `Merch cut`, `Admin`)

Depuis **`Menu (≡)` → `Settings`** (`BAND SETTINGS`), les Admins gèrent directement chaque ligne de membre dans **`Current Roster`** :
* **`Active` :** Les membres actifs apparaissent dans les listes de partage de dépenses (`WHO OWES?`) et dans **`Standings`**.
* **`Merch cut` :** Contrôle si un membre participe aux partages de revenus du **`Merch Store`** et aux ajustements d'écart de caisse *(idéal pour exclure les techniciens embauchés ou un membre absent sur un lot de merch)*.
* **`Admin` :** Accorde les droits d'administration. Maintenez appuyé sur n'importe quel membre pour copier son code d'accès, ou appuyez deux fois pour le renommer.

## Admins

L'utilisateur qui crée l'espace groupe est automatiquement désigné comme premier **Admin**. Les Admins peuvent :
* **Gérer l'Équipe & les Rôles :** Ajouter des membres (`+ ADD`), promouvoir/rétrograder des Admins, activer/désactiver **`Active`** et **`Merch cut`**, et copier les codes d'accès.
* **Configurer les Paramètres du Groupe :** Modifier le nom du groupe, importer un **Logo du Groupe** et une **Fiche Technique / Plan de Scène (`BAND TECH SHEET / STAGE PLOT`)** par défaut (`PDF`, `PNG`, `JPG`, `WEBP` dans **`Band Details`**), définir **`DEFAULT TAX RATE (%)`**, connecter **Stripe Payouts**, exporter **`Ledger CSV`** / **`Fan Emails`**, ou utiliser **`Delete Band Forever`**.
* **Gérer la Facturation :** Mettre à niveau ou mettre en pause les abonnements sur `account.itsbandmath.com`.
* **Gérer le `Merch Warehouse` :** Ajouter du stock, personnaliser les catégories et modifier coûts/prix.

## Membres (`Members`)

Les Membres standards participent pleinement à la tournée avec des garde-fous sur les réglages critiques :
* **Enregistrer & Modifier des Transactions :** Ajouter dépenses, revenus et virements dans **`Add Transaction` (`+`)** et modifier les écritures dans **`Transaction Feed`**.
* **Consulter `Standings` & Régler (`Settle Up`) :** Voir les soldes en direct et enregistrer les remboursements.
* **Vendre au `Merch Store` & `Events` :** Réaliser des encaissements POS, rejoindre des concerts et organiser les setlists.

Les Membres **ne peuvent pas** supprimer d'autres membres, modifier les réglages fiscaux ou Stripe, gérer la facturation ni supprimer le groupe.

:::tip Plusieurs Admins Recommandés
Un groupe peut compter autant d'Admins que souhaité — nommer au moins deux Admins garantit que votre groupe ne reste jamais bloqué si quelqu'un change de téléphone ou s'éloigne.
:::

## Quitter un Groupe vs. Supprimer un Membre

Les line-ups évoluent, et BandMath permet à chacun de partir proprement sans casser les soldes passés du grand livre :

![Leave Band Unsettled Balance Advisory](./assets/leave-band-sheet.png)

* **Départ Volontaire (`Leave This Band`) :** Tout membre peut appuyer sur **`Leave This Band`** tout en bas de `BAND SETTINGS`. Si vous avez un solde ouvert (argent qui vous est dû ou que vous devez), BandMath affiche un rappel **`Unsettled Balance Advisory`** avant confirmation — passant votre profil en inactif tout en conservant 100 % de l'historique comptable intact.
* **Protection de l'Admin Unique :** Chaque groupe actif comptant des membres exige au moins un Admin. Si vous êtes le **seul Admin**, BandMath bloque le départ ou la suppression de compte tant que vous n'avez pas promu un autre membre en Admin (ou supprimé le groupe).
* **Quitter un Groupe vs. Supprimer votre Compte :** Quitter un groupe vous déconnecte uniquement de cet espace de travail tout en conservant votre identifiant et vos autres groupes intacts. Pour la suppression de compte RGPD/CCPA, consultez [Utilisateurs Supprimés](/fr/docs/Team_Management/Deleted_Users).
