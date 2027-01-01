---
sidebar_position: 5
sidebar_label: Terminaux Porte, Remises de Caisse & Mode Bouncer
---
# POS Billetterie Porte, Caisses Guichet (`Box Office Tills`) & Mode Bouncer

Dès l'ouverture des portes d'un club ou d'un festival, le public sur place achète des **Billets Porte (`Door Tickets`)** tandis que les acheteurs en prévente font scanner leurs **Billets QR**. BandMath offre aux promoteurs, salles, tour managers et groupes un workflow complet de billetterie multi-téléphones et de scan à l'entrée — sans jamais exposer le grand livre de gestion.

---

## 1. POS Billetterie Porte Multi-Dépositaires (`+ SELL` & `ADD TICKET`)

Sur un concert, l'organisateur qui a géré les préventes en ligne n'est pas toujours la personne qui encaisse les espèces ou cartes à l'entrée. Tout participant autorisé sur le concert peut encaisser des **Billets sur place** sur son propre Compte Marchand connecté ou sa propre **Caisse** :

### Étape 1 : Ouvrir l'onglet `TICKETS` du concert & appuyer sur `+ SELL`
Ouvrez le concert du jour depuis votre terminal d'entrée appairé ou votre téléphone organisateur, passez sur l'onglet **`TICKETS`** et appuyez sur **`+ SELL`** sur n'importe quel tarif de billet.

![Tarifs Billets Porte (+ SELL)](./assets/terminal-event-tickets.png)

### Étape 2 : Choisir la quantité & la validation à la porte (`ADD TICKET`)
Choisissez la quantité et indiquez s'il faut valider l'entrée immédiatement à la porte (**`Check in immediately (Walk-up door entry)`**) ou laisser la case décochée pour une **vente anticipée en personne** *(qui envoie par e-mail un billet QR actif et non scanné pour le soir du concert)*.

![Add Door Ticket Sheet](./assets/door-add-ticket.png)

### Étape 3 : Encaisser le paiement (`SHOPPING CART`)
Ouvrez **`SHOPPING CART`** et encaissez le fan via **`Card`** (**Tap to Pay**), **`Cash`** ou **`Pay by QR Code`**. Dans [La Salle de Clôture](/fr/docs/Events_and_Closing_Room/Multi_Band_Closing_Room), BandMath sépare `Web Sales Net` et `Door Sales Net` par dépositaire et déduit automatiquement les espèces porte déjà encaissées des versements finaux.

![Panier Billetterie Porte](./assets/door-pos-cart.png)

### Étape 4 : Envoyer les billets QR ou le reçu par e-mail
Si le fan doit recevoir un pass QR par e-mail, saisissez son adresse sur **`Sold! Send QR Tickets`** (avec option facultative RGPD **`Join Mailing List`**) — ou pour une entrée immédiate sur place (`Check in immediately`), saisissez l'e-mail ou appuyez sur **`Skip Receipt`** sur **`Sold! Email Receipt?`** pour fluidifier la file aux heures d'affluence !

![Sold! Send QR Tickets](./assets/email-qr-tickets.png)

![Sold! Email Receipt with Skip Option](./assets/email-receipt-skip.png)

---

## 2. Personnel & Caisses Guichet (`6-Character Till Codes` & Appairage QR de Terminal)

Les grandes salles et festivals utilisent plusieurs téléphones à l'entrée simultanément. Dans votre espace `Promoter`, `Venue` ou `Tour Manager`, ouvrez le 3e onglet du bas — **`Staff & Box Office Tills`** — pour gérer chaque opérateur d'entrée :

![Staff & Box Office Tills Hub](./assets/promoter-staff-tills.png)

* **Appairer & Renommer des Appareils Dédiés Porte / Bouncer (`PAIR AS DOOR / BOUNCER TERMINAL`) :** Les nouveaux terminaux reçoivent automatiquement des noms uniques incrémentés (ex. `Door 1`, `Door 2`), et vous pouvez appuyer sur l'icône crayon **`Rename Terminal`** sur n'importe quelle ligne dans **`Staff & Box Office Tills`** pour l'identifier clairement (ex. `Main Gate Scanner` ou `VIP Door`). Appuyez sur **`QR / RE-PAIR`** sur une ligne **`HARDWARE TERMINAL`** pour afficher son QR code d'appairage à usage unique ainsi que son **Code d'Appairage Terminal à 6 Caractères (`6-Character Terminal Pairing Code`)**. Sur l'écran de connexion du téléphone d'entrée, appuyez sur **`PAIR AS DOOR / BOUNCER TERMINAL`** et soit **scannez le QR code**, soit **saisissez directement le Code d'Appairage Terminal à 6 Caractères** — liant immédiatement l'appareil à votre compte marchand sans saisir de mot de passe administrateur.
* **Rattacher un Compte Personnel d'Agent (`JOIN ORGANIZATION WITH TILL CODE`) :** Les agents d'accueil embauchés disposant déjà de leur propre connexion BandMath peuvent aussi ouvrir **`Settings` → `USER SETTINGS`** et saisir un **code Till à 6 caractères** sous **`JOIN ORGANIZATION WITH TILL CODE`** pour opérer avec l'accès restreint **`DOOR & BOX OFFICE STAFF`**.

![Terminal QR Pairing Sheet](./assets/terminal-qr-pairing-sheet.png)

---

## 3. Fonds de Caisse Actifs & Rapports de Shift (`SHIFT REPORTS`)

Chaque shift de billetterie suit indépendamment son fond de caisse initial, ses ventes par carte et ses ventes en espèces afin que les soirées multi-opérateurs s'équilibrent sans erreur :

* **Appuyez sur `CHECK OUT TERMINAL & START SHIFT` sur l'appareil d'entrée :** Avant de scanner ou de vendre des billets sur place, l'opérateur à la porte saisit son nom et son fond de caisse initial facultatif dans **`STANDBY / READY FOR SHIFT`** pour ouvrir son shift auditable.
* **Consulter les Totaux de Shift en Direct, le Débit & Clôturer un Shift (`SHIFT REPORTS` vs. Terminal Porte) :** Les **Terminaux Porte (`Door Terminals`)** appairés restent limités à la vente de billets et au scan QR (ils n'exposent pas le bouton administrateur `SHIFT REPORTS` de l'organisateur). Les organisateurs auditent à tout moment le total brut espèces, les ventes par carte et les shifts actifs/clôturés depuis **`Event Details` → `TICKETS` → `SHIFT REPORTS`** ou depuis **`Staff & Box Office Tills` → `CHECK IN / CASH DROP`**. Le rapport inclut un résumé **`LIVE DOOR THROUGHPUT (15M)`** affichant les scans de chaque terminal sur les 15 dernières minutes (`scans/min` + total des scans) ainsi que les commandes/ventes porte des 15 dernières minutes, trie les terminaux en **`ACTIVE SHIFT`** au-dessus des shifts **`CLOSED`**, et suit `Tickets Scanned`, `Card / Tap to Pay Sales`, `Starting Cash Float`, `Cash Tickets / Orders Sold`, `Expected Total in Pouch`, `Expected Net Cash Drop` et **`Actual Cash Dropped`** avec indicateurs automatiques **`EXACT MATCH`** ou d'écart.

![Terminal Shift Check-Out Screen](./assets/terminal-shift-checkout.png)

![Terminal Shift Reports Sheet](./assets/end-shift-cash-drop-modal.png)

---

## 4. Mode Bouncer, Guest List & Verrou de Sécurité « Hand-Off »

### Scan QR en Direct & Alerte Mauvais Concert (`Wrong Show Date`)
Ouvrez le **Mode Bouncer (`Bouncer Mode`)** et activez le **Verrou de Sécurité Bouncer (`Bouncer Safety Lock`)** avant de prêter votre appareil à un agent de porte ou bénévole :

![Bouncer Scanner Live](./assets/bouncer-scanner-live.png)

* **Validation QR Instantanée & Alerte Mauvais Jour :** Valide les billets des acheteurs instantanément avec retour haptique et déclenche un avertissement explicite **`Wrong Show Date`** si un fan présente un billet pour une autre date sur une résidence de plusieurs soirs.
* **Sortie Protégée par Biométrie / Code :** Tenter de quitter le Mode Bouncer vers `Standings`, `Ledger` ou `Settings` exige l'authentification de l'appareil (Face ID, Touch ID ou code d'accès).

![Bouncer Wrong Show Date Guard](./assets/bouncer-wrong-show-date.png)

### Enregistrement en Direct & Annulations de Billets Espèces (`Guest List`)
Depuis **`Event Details` → `TICKETS`** (tout en bas) ou depuis le mode porte, ouvrez **`Guest List`** pour suivre l'avancement des entrées en direct (`116 / 191 checked in`), consulter les e-mails et nombres de billets (`1 Ticket`, `Scanned`, `All Scanned`), valider manuellement les spectateurs dont le téléphone n'a plus de batterie, ou **annuler/rembourser proprement des commandes de billets porte en espèces erronées** afin que les comptages d'entrée et le calcul de remise de caisse restent exacts.

![Event Guest List Sheet](./assets/guest-list-sheet.png)

### Verrouiller Aussi le Retour Accueil : Épinglage d'App Android & Accès Guidé iOS

Le **Bouncer Safety Lock** de BandMath empêche le personnel d'entrée de changer d'onglet dans BandMath. Associez-le au verrouillage kiosque de votre système pour bloquer également le **geste Accueil / Sélecteur d'apps** :

#### Sur Android (Épinglage d'application / `App Pinning`)
1. **Configuration unique :** Ouvrez **Paramètres** Android → **Sécurité et confidentialité** (ou **Sécurité**) → **Plus de paramètres de sécurité et de confidentialité** (ou **Avancé**) → **Épinglage d'application** *(appelé **Épingler les fenêtres** sur Samsung One UI)*, activez-le (**On**) ainsi que **Demander le code PIN avant de désépingler**.
2. **Épingler BandMath :** Activez **Bouncer Safety Lock** dans BandMath, puis ouvrez **Aperçu** *(écran **Applications récentes** d'Android)* :
   * **Navigation par gestes :** Balayez lentement vers le haut depuis le bord inférieur et **maintenez** jusqu'à ce que les cartes d'applications apparaissent.
   * **Navigation à 3 boutons :** Appuyez sur le bouton **carré (`■`) Récents**.
3. Appuyez sur l'**icône de l'application BandMath** au-dessus de l'aperçu, puis appuyez sur **Épingler** (ou **Épingler cette application**).
4. **Pour désépingler :** Balayez vers le haut et **maintenez** *(ou maintenez **Retour (`◀`) + Récents (`■`)** en mode 3 boutons)* puis saisissez votre code PIN / biométrie.

#### Sur iPhone & iPad (Accès Guidé / `Guided Access`)
1. **Configuration unique :** Ouvrez **Réglages** iOS → **Accessibilité** → **Accès guidé** → **Activé**, et configurez **Réglages des codes** / **Face ID / Touch ID**.
2. **Verrouiller dans BandMath :** Activez **Bouncer Safety Lock**, **appuyez trois fois sur le bouton latéral** *(ou bouton principal)* et touchez **Démarrer**.
3. **Pour quitter :** **Appuyez trois fois sur le bouton latéral** *(ou double-clic avec Face ID / Touch ID)*, authentifiez-vous et touchez **Fin**.

:::note Caméra Mobile Requise pour le Scan QR en Direct
Le scan QR par caméra en direct en **Mode Bouncer** est disponible sur les applications mobiles **iOS et Android**. Sur navigateur web, utilisez la liste **`Guest List`** en direct pour le pointage manuel.
:::
