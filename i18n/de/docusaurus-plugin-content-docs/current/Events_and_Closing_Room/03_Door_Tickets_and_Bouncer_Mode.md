---
sidebar_position: 5
sidebar_label: Türterminals, Cash Drops & Bouncer Mode
---
# Abendkassen-POS, Box Office Tills & Bouncer Mode

Sobald sich im Club oder auf dem Festival die Türen öffnen, kaufen spontane Gäste **Door Tickets** (Abendkassentickets), während Vorverkaufsgäste ihre **QR-Tickets** scannen lassen. BandMath gibt Promotern, Venues, Tour Managern und Bands einen durchgängigen Workflow für mehrere Einlass-Smartphones und Scanner – ohne Backoffice-Finanzen offenzulegen.

---

## 1. Multi-Custodian Abendkassen-POS (`ADD TICKET`)

Bei einer Live-Show ist der Veranstalter, der den Online-Vorverkauf abgewickelt hat, nicht immer die Person, die an der Tür Bargeld oder Karten annimmt. Jeder berechtigte Teilnehmer der Show kann Abendkassentickets direkt auf sein eigenes verknüpftes Händlerkonto oder in seine Cashbox buchen:

1. Tippe auf eine Ticketstufe der Show (öffnet **`ADD TICKET`**), wähle die Anzahl und entscheide, ob der Gast sofort am Einlass eingecheckt werden soll (**`Check in immediately (Walk-up door entry)`**) – oder lasse das Häkchen weg für einen **Vor-Ort-Vorverkauf**, der ein aktives, noch nicht gescanntes QR-Ticket per E-Mail verschickt.

![Add Door Ticket Sheet](./assets/door-add-ticket.png)

2. Öffne **`SHOPPING CART`** und kassiere den Gast per **`Card`** (**Tap to Pay**), **`Cash`** oder **`Pay by QR Code`** ab.
3. Wenn der Gast einen QR-Pass per E-Mail erhält, erfasse seine Adresse auf **`Sold! Send QR Tickets`** (inklusive optionalem **`Join Mailing List`**-DSGVO-Opt-in) – oder bei direktem Walk-up-Einlass (`Check in immediately`) erfasse einen Beleg auf **`Sold! Email Receipt?`** oder tippe auf **`Skip Receipt`**, damit die Schlange an der Tür schnell vorankommt!

![Sold! Send QR Tickets](./assets/email-qr-tickets.png)

![Sold! Email Receipt with Skip Option](./assets/email-receipt-skip.png)

4. **Automatische Verrechnung am Closing Table:** In [The Closing Room](/de/docs/Events_and_Closing_Room/Multi_Band_Closing_Room) trennt BandMath `Web Sales Net` sauber von `Door Sales Net` je Verwahrer und verrechnet bereits eingenommenes Tür-Bargeld automatisch mit den Endauszahlungen.

---

## 2. Staff & Box Office Tills (`6-Character Till Codes` & QR-Terminal-Kopplung)

Größere Clubs und Festivals arbeiten parallel mit mehreren Einlassgeräten. Öffne in deinem Promoter-, Venue- oder Tour-Manager-Workspace den 3. unteren Tab – **`Staff & Box Office Tills`** – um jede Einlasskraft zu steuern:

![Staff & Box Office Tills Hub](./assets/promoter-staff-tills.png)

* **Dedizierte Door- / Bouncer-Geräte koppeln & umbenennen (`PAIR AS DOOR / BOUNCER TERMINAL`):** Neue Terminals erhalten automatisch fortlaufende, eindeutige Namen (z. B. `Door 1`, `Door 2`), und du kannst in **`Staff & Box Office Tills`** in jeder Zeile auf das Stiftsymbol **`Rename Terminal`** tippen, um das Gerät eindeutig zu benennen (z. B. `Main Gate Scanner` oder `VIP Door`). Tippe in einer **`HARDWARE TERMINAL`**-Zeile auf **`QR / RE-PAIR`**, um den einmaligen Kopplungs-QR-Code sowie den **6-stelligen Terminal Pairing Code** anzuzeigen. Auf dem Login-Bildschirm des Einlass-Smartphones tippst du auf **`PAIR AS DOOR / BOUNCER TERMINAL`** und kannst dann entweder **den QR-Code scannen** oder **den 6-stelligen Terminal Pairing Code direkt eintippen** – so bindest du das Gerät sofort ohne Eingabe eines Admin-Passworts an dein Händlerkonto.
* **Persönliches Mitarbeiterkonto verknüpfen (`JOIN ORGANIZATION WITH TILL CODE`):** Engagierte Türsteher oder Kassenkräfte, die bereits einen eigenen BandMath-Login besitzen, können außerdem unter **`Settings` → `USER SETTINGS`** einen **6-stelligen Till Code** unter **`JOIN ORGANIZATION WITH TILL CODE`** eingeben, um eingeschränkt als **`DOOR & BOX OFFICE STAFF`** zu arbeiten.

![Terminal QR Pairing Sheet](./assets/terminal-qr-pairing-sheet.png)

---

## 3. Aktive Schicht-Floats & Event-Schichtberichte (`SHIFT REPORTS`)

Jede Abendkassenschicht führt ihr eigenes Start-Wechselgeld (Float) sowie Karten- und Barverkäufe unabhängig, damit Abende mit mehreren Mitarbeitern exakt aufgehen:

* **Tippe auf dem Türgerät auf `CHECK OUT TERMINAL & START SHIFT`:** Bevor Tickets gescannt oder an der Abendkasse verkauft werden, gibt die Einlasskraft in **`STANDBY / READY FOR SHIFT`** ihren Namen sowie das optionale Start-Wechselgeld ein, um ihre prüfbare Schicht zu eröffnen.
* **Live-Schichtsummen & Durchsatz prüfen, Schicht beenden (`SHIFT REPORTS` vs. Door Terminal):** Gekoppelte **Door Terminals** bleiben auf Ticketverkauf und QR-Scanning beschränkt (sie zeigen keinen Admin-Button für `SHIFT REPORTS` des Veranstalters an). Veranstalter prüfen laufende Bareinnahmen, Kartenumsätze sowie aktive und geschlossene Schichten jederzeit unter **`Event Details` → `TICKETS` → `SHIFT REPORTS`** oder unter **`Staff & Box Office Tills` → `CHECK IN / CASH DROP`**. Der Bericht enthält die Übersicht **`LIVE DOOR THROUGHPUT (15M)`**, die für jedes Terminal die Scans der letzten 15 Minuten (`scans/min` + Gesamtscans) sowie die Türbestellungen/-umsätze der letzten 15 Minuten ausweist, **`ACTIVE SHIFT`**-Terminals über **`CLOSED`**-Schichten sortiert und `Tickets Scanned`, `Card / Tap to Pay Sales`, `Starting Cash Float`, `Cash Tickets / Orders Sold`, `Expected Total in Pouch`, `Expected Net Cash Drop` sowie **`Actual Cash Dropped`** mit automatischer Markierung **`EXACT MATCH`** oder Abweichungshinweis erfasst.

![Terminal Shift Check-Out Screen](./assets/terminal-shift-checkout.png)

![Terminal Shift Reports Sheet](./assets/end-shift-cash-drop-modal.png)

---

## 4. Bouncer Mode, Guest List & die „Hand-Off“-Sicherheitssperre

### Live-QR-Scanning & Schutz vor falschem Show-Datum
Öffne den **Bouncer Mode** und aktiviere den **Bouncer Safety Lock**, bevor du dein Gerät an eine Einlasskraft oder einen Helfer übergibst:

![Bouncer Scanner Live](./assets/bouncer-scanner-live.png)

* **Sofortige QR-Prüfung & Wrong-Show-Warnung:** Prüft Käufer-Tickets blitzschnell mit haptischem Feedback und löst eine unübersehbare Warnung (**Wrong Show Date**) aus, wenn ein Fan bei einer mehrtägigen Konzertreihe ein Ticket für einen anderen Abend vorzeigt.
* **Beenden nur per Biometrie / Passcode:** Der Versuch, den Bouncer Mode in Richtung `Standings`, `Ledger` oder `Settings` zu verlassen, erfordert die Geräte-Authentifizierung (Face ID, Touch ID oder Passcode).

![Bouncer Wrong Show Date Guard](./assets/bouncer-wrong-show-date.png)

### Live-Gästeliste & Bar-Stornos an der Tür (`Guest List`)
Öffne über **`Event Details` → `TICKETS`** (ganz nach unten scrollen) oder direkt im Tür-Modus die **`Guest List`**, um den Live-Check-in-Fortschritt (`116 / 191 checked in`), Käufer-E-Mails und Ticketanzahlen (`1 Ticket`, `Scanned`, `All Scanned`) einzusehen, Gäste mit leerem Handyakku manuell einzuchecken oder **versehentlich bar verbuchte Abendkassen-Bestellungen sauber zu stornieren**, damit Einlasszahlen und Kassensturz exakt bleiben.

![Event Guest List Sheet](./assets/guest-list-sheet.png)

### Auch die Home-Geste sperren: Android App Pinning & iOS Guided Access

Der **Bouncer Safety Lock** von BandMath verhindert, dass Einlasspersonal innerhalb von BandMath den Tab wechselt. Kombiniere ihn mit der Kiosk-Sperre deines Betriebssystems, um auch **Home-Wischen / App-Wechsler** zu blockieren:

#### Auf Android (App Pinning / Fenster anheften)
1. **Einmaliges Setup:** Öffne Android **Einstellungen** → **Sicherheit & Datenschutz** (bzw. **Sicherheit**) → **Weitere Sicherheits- & Datenschutzeinstellungen** (bzw. **Erweitert**) → **App-Pinning** *(bei Samsung One UI: **Fenster anheften**)* und aktiviere die Funktion inklusive **Vor dem Aufheben nach PIN fragen**.
2. **BandMath anheften:** Aktiviere **Bouncer Safety Lock** in BandMath und öffne dann die **Übersicht** *(Android-Ansicht **Letzte Apps / App-Wechsler**)*.
   * **Gestensteuerung:** Wische langsam vom unteren Bildschirmrand nach oben und **halte**, bis die App-Karten erscheinen.
   * **3-Tasten-Navigation:** Tippe auf die **quadratische (`■`) Übersichtstaste**.
3. Tippe oben über der Vorschaukarte auf das **BandMath-App-Symbol** und dann auf **Anheften** (bzw. **Diese App anheften**).
4. **Zum Lösen:** Wische nach oben und **halte** *(oder halte im 3-Tasten-Modus **Zurück (`◀`) + Übersicht (`■`)** gedrückt)* und entsperre per PIN / Biometrie.

#### Auf iPhone & iPad (Geführter Zugriff / Guided Access)
1. **Einmaliges Setup:** Öffne iOS **Einstellungen** → **Bedienungshilfen** → **Geführter Zugriff** → **Ein** und richte **Codeeinstellungen** / **Face ID / Touch ID** ein.
2. **In BandMath sperren:** Aktiviere **Bouncer Safety Lock**, **drücke dreimal schnell die Seitentaste** *(bzw. Home-Taste)* und tippe auf **Starten**.
3. **Zum Beenden:** **Drücke dreimal die Seitentaste** *(bzw. zweimal mit Face ID / Touch ID)*, authentifiziere dich und tippe auf **Beenden**.

:::note Mobile Kamera für Live-QR-Scanning erforderlich
Das Live-Kamera-Scanning von QR-Tickets im **Bouncer Mode** ist in den mobilen Apps für **iOS und Android** verfügbar. Im Webbrowser nutzt du für den manuellen Check-in die Live-**Guest List**.
:::
