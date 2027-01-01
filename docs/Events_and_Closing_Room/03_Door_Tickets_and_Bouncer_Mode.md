---
sidebar_position: 5
sidebar_label: Door Terminals, Cash Drops & Bouncer Mode
---
# Door Ticket POS, Box Office Tills & Bouncer Mode

Once doors open at a club or festival, walk-up fans are buying **Door Tickets** while pre-sale buyers are getting their **QR Tickets** scanned. BandMath gives promoters, venues, tour managers, and bands a complete multi-phone box office and entrance scanner workflow—without exposing back-office ledgers.

---

## 1. Multi-Custodian Door Ticket POS (`+ SELL` & `ADD TICKET`)

At a live show, the organizer who ran online pre-sales isn't always the person taking cash or cards at the entrance. Any authorized participant on the show can ring up walk-up admissions into their own connected Merchant Account or Cashbox:

### Step 1: Open the Event `TICKETS` Tab & Tap `+ SELL`
Open today's show from your paired Door Terminal or organizer phone, switch to the **`TICKETS`** tab, and tap **`+ SELL`** on any ticket tier.

![Door POS Ticket Tiers (+ SELL)](./assets/terminal-event-tickets.png)

### Step 2: Choose Quantity & Walk-Up Check-In (`ADD TICKET`)
Choose quantity and pick whether to check the fan right in at the door (**`Check in immediately (Walk-up door entry)`**) or leave the checkbox unchecked for an **advance in-person sale** *(which emails an active, un-scanned QR ticket for show night)*.

![Add Door Ticket Sheet](./assets/door-add-ticket.png)

### Step 3: Ring Up Payment (`SHOPPING CART`)
Open **`SHOPPING CART`** and ring the fan up via **`Card`** (**Tap to Pay**), **`Cash`**, or **`Pay by QR Code`**. In [The Closing Room](/docs/Events_and_Closing_Room/Multi_Band_Closing_Room), BandMath separates `Web Sales Net` from `Door Sales Net` by custodian and nets collected door cash against final payouts automatically.

![Door Ticket Shopping Cart](./assets/door-pos-cart.png)

### Step 4: Send QR Tickets or Email Receipt
If the fan is receiving a QR pass by email, collect their address on **`Sold! Send QR Tickets`** (with optional **`Join Mailing List`** GDPR opt-in)—or for instant walk-up door entries (`Check in immediately`), collect or **`Skip Receipt`** on **`Sold! Email Receipt?`** to keep lines moving at peak door rush!

![Sold! Send QR Tickets](./assets/email-qr-tickets.png)

![Sold! Email Receipt with Skip Option](./assets/email-receipt-skip.png)

---

## 2. Staff & Box Office Tills (`6-Character Till Codes` & QR Terminal Pairing)

Busy rooms and festivals run multiple door phones at once. Inside your Promoter, Venue, or Tour Manager workspace, open the 3rd bottom tab—**`Staff & Box Office Tills`**—to manage every entrance operator:

![Staff & Box Office Tills Hub](./assets/promoter-staff-tills.png)

* **Pair & Rename Dedicated Door / Bouncer Devices (`PAIR AS DOOR / BOUNCER TERMINAL`):** New terminals automatically receive unique auto-incremented names (e.g., `Door 1`, `Door 2`), and you can tap the **`Rename Terminal`** pencil icon on any row in **`Staff & Box Office Tills`** to label it clearly (e.g., `Main Gate Scanner` or `VIP Door`). Tap **`QR / RE-PAIR`** on a **`HARDWARE TERMINAL`** row to display its one-time pairing QR code and **6-Character Terminal Pairing Code**. On the door phone's login screen, tap **`PAIR AS DOOR / BOUNCER TERMINAL`** and either **scan the QR code** or **type the 6-Character Terminal Pairing Code** directly—binding the device immediately to your merchant account with zero admin password entry.
* **Attach a Personal Staff Account (`JOIN ORGANIZATION WITH TILL CODE`):** Hired door staff who already have their own BandMath login can also open **`Settings` → `USER SETTINGS`** and enter a **6-character Till Code** under **`JOIN ORGANIZATION WITH TILL CODE`** to operate as scoped **`DOOR & BOX OFFICE STAFF`**.

![Terminal QR Pairing Sheet](./assets/terminal-qr-pairing-sheet.png)

---

## 3. Active Shift Floats & Event Shift Reports (`SHIFT REPORTS`)

Every box-office shift tracks its own starting cash float, card sales, and cash sales independently so multi-staff nights balance cleanly:

* **Tap `CHECK OUT TERMINAL & START SHIFT` on the Door Device:** Before scanning or selling walk-up tickets, the door operator enters their name and optional starting change float inside **`STANDBY / READY FOR SHIFT`** to open their auditable shift.
* **Viewing Live Shift Totals, Throughput & Ending a Shift (`SHIFT REPORTS` vs. Door Terminal):** Paired **Door Terminals** stay scoped to ticket sales and QR scanning (they do not expose the organizer's `SHIFT REPORTS` admin button). Organizers audit live gross cash, card sales, and active/closed shifts at any time from **`Event Details` → `TICKETS` → `SHIFT REPORTS`** or from **`Staff & Box Office Tills` → `CHECK IN / CASH DROP`**. The report includes a **`LIVE DOOR THROUGHPUT (15M)`** summary showing each terminal's scans in the last 15 minutes (`scans/min` + total scans) and 15-minute door orders/sales, sorts **`ACTIVE SHIFT`** terminals above **`CLOSED`** shifts, and tracks `Tickets Scanned`, `Card / Tap to Pay Sales`, `Starting Cash Float`, `Cash Tickets / Orders Sold`, `Expected Total in Pouch`, `Expected Net Cash Drop`, and **`Actual Cash Dropped`** with automatic **`EXACT MATCH`** or discrepancy flags.

![Terminal Shift Check-Out Screen](./assets/terminal-shift-checkout.png)

![Terminal Shift Reports Sheet](./assets/end-shift-cash-drop-modal.png)

---

## 4. Bouncer Mode, Guest List & The "Hand-Off" Safety Lock

### Live QR Scanning & Wrong-Show Guard
Open **Bouncer Mode** and enable the **Bouncer Safety Lock** before handing your device to a door person or volunteer:

![Bouncer Scanner Live](./assets/bouncer-scanner-live.png)

* **Instant QR Validation & Wrong-Show Alert:** Validates buyer passes instantly with haptic feedback and triggers an unmistakable **Wrong Show Date** warning if a fan scans a pass for a different night on a multi-night run.
* **Exit Protected by Biometrics / Passcode:** Attempting to leave Bouncer Mode for `Standings`, `Ledger`, or `Settings` requires device authentication (Face ID, Touch ID, or Passcode).

![Bouncer Wrong Show Date Guard](./assets/bouncer-wrong-show-date.png)

### Live Guest List Check-In & Cash Door Voids (`Guest List`)
From **`Event Details` → `TICKETS`** (scroll to bottom) or inside door mode, open **`Guest List`** to view live check-in progress (`116 / 191 checked in`), inspect buyer emails and ticket counts (`1 Ticket`, `Scanned`, `All Scanned`), manually admit attendees whose phone battery died, or **void/refund mistaken cash door ticket orders** cleanly so door counts and till cash drop math stay exact.

![Event Guest List Sheet](./assets/guest-list-sheet.png)

### Locking the Home Swipe Too: Android App Pinning & iOS Guided Access

BandMath's **Bouncer Safety Lock** keeps door staff from switching tabs inside BandMath. Pair it with your phone's OS kiosk lock to block the **Home swipe / App Switcher** too:

#### On Android (App Pinning)
1. **One-time setup:** Open Android **Settings** → **Security & privacy** (or **Security**) → **More security & privacy** (or **Advanced**) → **App pinning** *(called **Pin windows** on Samsung One UI)* and toggle it **On**, plus **Ask for PIN before unpinning**.
2. **Pin BandMath:** Turn on **Bouncer Safety Lock** in BandMath, then open **Overview** *(Android's **Recents / App Switcher** screen)*:
   * **Gesture navigation:** Swipe up slowly from the bottom edge and **hold** until your app cards appear.
   * **3-button navigation:** Tap the **square (`■`) Recents button**.
3. Tap the **BandMath app icon** above the preview card, then tap **Pin** (or **Pin this app**).
4. **To unpin:** Swipe up and **hold** *(or hold **Back (`◀`) + Recents (`■`)** in 3-button mode)* and enter your PIN / biometric unlock.

#### On iPhone & iPad (Guided Access)
1. **One-time setup:** Open iOS **Settings** → **Accessibility** → **Guided Access** → **On**, and configure **Passcode Settings** / **Face ID / Touch ID**.
2. **Lock into BandMath:** Turn on **Bouncer Safety Lock**, **triple-click the Side button** *(or Home button)*, and tap **Start**.
3. **To exit:** **Triple-click the Side button** *(or double-click with Face ID / Touch ID)*, authenticate, and tap **End**.

:::note Mobile Camera Requirement for Live QR Scanning
Live camera QR ticket scanning in **Bouncer Mode** is available on the **iOS and Android** mobile apps. On web browsers, use the live **Guest List** sheet for manual check-in.
:::
