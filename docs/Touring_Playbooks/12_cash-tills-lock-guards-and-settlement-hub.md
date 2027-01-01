---
slug: cash-tills-lock-guards-and-settlement-hub
locale: en
category: Touring Playbooks
priority: P12
target_keywords:
  - physical cashbox reconciliation band
  - closing room settlement lock guard
  - promoter external settlement hub
  - venue cash till sign off
title: "Hidden Gems: Physical Cashbox Reconciliation, Settlement Lock Guards & The External Settlement Hub"
seo_description: "Audit-grade financial guardrails for venues, promoters, tour managers, and working bands: 1-tap physical till counts, post-settlement lock guards, and multi-show partner payouts."
sidebar_position: 12
sidebar_label: "Cash Tills & Settlement Locks"
---

# Hidden Gems: Physical Cashbox Reconciliation, Settlement Lock Guards & The External Settlement Hub

When real cash is moving across a merch table, a club door till, and four bands on a Friday night, small accounting drifts turn into big trust problems fast.

BandMath ships with three quiet, rock-solid accounting guardrails built specifically for live music cash handling and multi-show organizers.

---

## 1. One-Tap Physical Cashbox & Till Reconciliation (`RECONCILE`)

Paper bills get crumpled, someone gives back the wrong change in a dark club, or a band forgets to log a €5 tip before counting the tin.

Inside BandMath's **Standings → Cashbox** card:
* **Non-Negative Cashbox Guard:** Your Cashbox enforces a strict `>= 0` floor (seed your starting change float via `Transfer → Cashbox` so cash math never goes mysteriously negative).
* **1-Tap `RECONCILE` (`Count & Reconcile Physical Till`):** Enter the actual physical cash you just counted in the tin, optionally tap **`DEPOSIT ALL`** to drop it into **Band Bank**, and BandMath atomically logs the deposit plus any tiny cash-count variance cleanly—keeping your audit trail honest instead of silently fudging numbers.

![Reconcile Physical Cashbox Sheet](./assets/tills-reconcile-cashbox.png)

---

## 2. Closing Room Lock Guards (`Settled` + `UNMARK / REVERT`)

Nothing creates more post-show drama than someone accidentally tapping a slider or editing a door expense *after* bands have already been paid and left the club.

In BandMath's **Closing Room**:
* The moment a band or partner payout is marked **Settled**, **Lock Guards** freeze those deal terms against accidental edits.
* Made a genuine mistake that both sides agree needs fixing? Authorized organizers can explicitly **`UNMARK / REVERT`** the settlement—creating a clean, deliberate reversal instead of silent math drift.

![Closing Room Deal Sheet & Settlement Lock](./assets/tills-closing-room-lock.png)

---

## 3. The External Settlement Hub (For Venues, Promoters & Tour Managers)

If you're a venue booking 20 shows a month or a promoter running multi-night runs with recurring local bands, chasing open payouts show-by-show gets exhausting.

BandMath's **External Settlement Hub** gives Venues, Promoters, and Tour Managers one centralized dashboard showing:
* Server-calculated KPIs across your active and historical shows.
* Every connected external partner's settled vs. pending payout balance in one paginated view.
* Direct access to **External Staff Tills** so every door worker's physical till sign-off reconciles straight into your House Cashbox without hunting through individual event tabs.

![External Settlement Hub](./assets/tills-external-settlement-hub.png)

**Related Guides:**
* [The 1:30 AM Show Settlement Sheet Guide](/docs/Touring_Playbooks/1am-show-settlement-sheet-guide)
* [Bouncer Mode: Turn Any Phone Into a Club Door QR Scanner](/docs/Touring_Playbooks/bouncer-mode-door-qr-scanning-guide)
