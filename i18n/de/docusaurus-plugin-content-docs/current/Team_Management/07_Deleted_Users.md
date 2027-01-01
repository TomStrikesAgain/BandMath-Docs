# Gelöschte Benutzer

Nach Datenschutzgesetzen wie der DSGVO und dem CCPA haben Nutzer das Recht, ihre persönlichen Konten und personenbezogenen Daten zu löschen. In einem System der doppelten Buchführung wie BandMath würde das harte Löschen eines Mitgliedsdatensatzes jedoch jeden historischen Beleg und jede Aufteilung zerstören, an der diese Person beteiligt war – und damit die Buchhaltung der gesamten Band aus dem Gleichgewicht bringen.

BandMath löst dies sauber über **Profil-Anonymisierung** in Kombination mit der **Schutzregel für den alleinigen Admin (Sole Admin Ownership Guard)**.

## 1. Band-Eigentümerschaft vor dem Löschen klären (`RESOLVE BAND OWNERSHIP`)

Unter **`Menu (≡)` → `Settings` → `USER SETTINGS` → `Delete Account`** prüft BandMath, ob du aktuell der **alleinige Admin** eines aktiven Band-Arbeitsbereichs bist, in dem noch weitere Mitglieder vorhanden sind:

![Resolve Band Ownership Guard](./assets/delete-account-guard.png)

* Bist du der einzige Admin einer gemeinsam genutzten Band, pausiert BandMath die Löschung mit **`RESOLVE BAND OWNERSHIP`** und fordert dich auf, zuerst unter `BAND SETTINGS` → `Current Roster` **ein anderes Mitglied zum Admin zu ernennen** oder **den Band-Arbeitsbereich zu löschen** (`Delete Band Forever`).

## 2. Profil-Anonymisierung (`"Deleted User"`)

Sobald die Band-Eigentümerschaft geklärt ist und du die Löschung bestätigst, entfernt BandMath alle personenbezogenen Daten (PII):
* Dein Anzeigename in historischen Band-Ledgern wird dauerhaft zu **`"Deleted User"`**.
* Deine Authentifizierungs-`user_id`, E-Mail-Adresse und persönliche Login-Verknüpfung werden endgültig gelöscht.
* Dein Mitglieder-Slot wird auf inaktiv gesetzt (`Active = false`, `Merch cut = false`), sodass du von allen zukünftigen Splits und Verkäufen ausgeschlossen bist.

## 3. Erhalt der mathematischen Integrität

Da vergangene Ledger-Zeilen die anonymisierte Platzhalter-Referenz behalten, bleibt jede historische Tankquittung, Show-Abrechnung und Ausgleichszahlung aus früheren Touren für deine verbleibenden Bandkollegen zu 100 % ausgeglichen.

:::note Eine Band verlassen vs. dein gesamtes Konto löschen
Wenn du dich lediglich aus einer Band zurückziehst (oder eine Tour als gebuchter Session-Musiker beendest) und deinen BandMath-Login sowie andere Bands behalten möchtest, tippe ganz unten in `BAND SETTINGS` auf **`Leave This Band`**, statt dein Konto zu löschen. Siehe [Admins vs. Mitglieder](/de/docs/Team_Management/Admins_vs_Members).
:::
