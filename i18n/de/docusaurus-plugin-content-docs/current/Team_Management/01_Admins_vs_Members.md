# Admins vs. Mitglieder

BandMath nutzt in **`BAND SETTINGS` → `Current Roster`** ein einfaches, aber striktes rollenbasiertes Berechtigungssystem, damit euer Finanzbuch sauber und geschützt bleibt.

![Band Settings Current Roster Matrix](./assets/admin-member-roles.png)

## Steuerung in Current Roster (`Active`, `Merch cut`, `Admin`)

Über **`Menu (≡)` → `Settings`** (`BAND SETTINGS`) verwalten Admins jede Mitgliederzeile direkt in **`Current Roster`**:
* **`Active`:** Aktive Mitglieder erscheinen in den Ausgaben-Aufteilungen (`WHO OWES?`) und in den Standings.
* **`Merch cut`:** Steuert, ob ein Mitglied an Merch-Store-Erlösen und Kassen-Differenzbuchungen beteiligt wird *(ideal, um engagierte Crew oder Mitglieder auszuschließen, die eine Merch-Auflage übersprungen haben)*.
* **`Admin`:** Gewährt administrative Rechte. Halte ein Mitglied gedrückt, um seinen Join-Code zu kopieren, oder tippe doppelt darauf, um es umzubenennen.

## Admins

Der Benutzer, der den Band-Arbeitsbereich anlegt, wird automatisch als erster **Admin** eingetragen. Admins können:
* **Roster & Rollen verwalten:** Mitglieder hinzufügen (`+ ADD`), Admins ernennen oder herabstufen, **`Active`** und **`Merch cut`** umschalten und Join-Codes kopieren.
* **Band-Einstellungen konfigurieren:** Den Bandnamen bearbeiten, **`DEFAULT TAX RATE (%)`** festlegen, **Stripe Payouts** verknüpfen, **`Ledger CSV`** / **`Fan Emails`** exportieren oder **`Delete Band Forever`** auslösen.
* **Abrechnung verwalten:** Tarife unter `account.itsbandmath.com` upgraden oder pausieren.
* **Merch Warehouse verwalten:** Lagerbestand hinzufügen, Kategorien anpassen sowie Einkaufs- und Verkaufspreise bearbeiten.

## Mitglieder (Members)

Reguläre Mitglieder können auf Tour voll mitarbeiten – mit sicheren Leitplanken bei sensiblen Einstellungen:
* **Transaktionen erfassen & bearbeiten:** Ausgaben, Einnahmen und Umbuchungen über **Add Transaction (`+`)** erfassen und Einträge im **Transaction Feed** bearbeiten.
* **Standings ansehen & ausgleichen:** Live-Kontostände prüfen und Ausgleichszahlungen erfassen.
* **Im Merch Store & bei Events verkaufen:** POS-Checkouts durchführen, Shows beitreten und Setlists pflegen.

Mitglieder können **keine** anderen Mitglieder entfernen, Steuer-/Stripe-Einstellungen ändern, Abo-Tarife verwalten oder die Band löschen.

:::tip Mehrere Admins sind ausdrücklich erwünscht
Eine Band kann beliebig viele Admins haben – mindestens zwei Admins zu ernennen stellt sicher, dass eure Band niemals ausgesperrt wird, falls jemand sein Handy wechselt oder ausfällt.
:::

## Eine Band verlassen vs. ein Mitglied entfernen

Besetzungen verändern sich, und BandMath ermöglicht es jedem, sauber auszusteigen, ohne historische Kontostände zu zerstören:

![Leave Band Unsettled Balance Advisory](./assets/leave-band-sheet.png)

* **Freiwillig austreten (`Leave This Band`):** Jedes Mitglied kann ganz unten in den Band Settings auf **`Leave This Band`** tippen. Besteht noch ein offener Saldo (Guthaben oder Schulden), zeigt BandMath vor der Bestätigung einen Hinweis (**Unsettled Balance Advisory**) an – dein Profil wird als inaktiv markiert, während 100 % der historischen Buchhaltung erhalten bleiben.
* **Schutzregel für den letzten Admin:** Jede aktive Band mit Mitgliedern benötigt mindestens einen Admin. Wenn du der **einzige Admin** bist, blockiert BandMath den Austritt oder die Kontolöschung so lange, bis du ein anderes Mitglied zum Admin ernennst (oder die Band löschst).
* **Band verlassen vs. Konto löschen:** Wenn du eine Band verlässt, trennst du dich nur von diesem einen Arbeitsbereich – dein Login und andere Bands bleiben erhalten. Informationen zur DSGVO-/CCPA-Kontolöschung findest du unter [Gelöschte Benutzer](/de/docs/Team_Management/Deleted_Users).
