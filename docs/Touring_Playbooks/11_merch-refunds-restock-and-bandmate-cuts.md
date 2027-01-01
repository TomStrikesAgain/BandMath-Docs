---
slug: merch-refunds-restock-and-bandmate-cuts
locale: en
category: Touring Playbooks
priority: P11
target_keywords:
  - band merch refund inventory restock
  - bandmate merch cut exclusion
  - hired gun band merch split
  - touring merch accounting rules
title: "Hidden Gems: Merch Refunds With Auto-Restock & Bandmate Merch-Cut Exclusions (Hired Guns Solved)"
seo_description: "How working bands handle merch refunds without wrecking inventory counts, and cleanly exclude hired guns or session players from merch splits."
sidebar_position: 11
sidebar_label: "Merch Refunds & Bandmate Cuts"
---

# Hidden Gems: Merch Refunds With Auto-Restock & Bandmate Merch-Cut Exclusions (Hired Guns Solved)

Real touring bands run into messy edge cases that generic small-business POS apps completely ignore. Two of the most common happen at almost every weekend run: **size-swap refunds at the merch booth** and **session players ("hired guns") who shouldn't receive a share of merch profits**.

Here is how BandMath handles both cleanly right out of the box.

---

## 1. Merch Refunds With Automatic Inventory Restock

A fan buys a Large hoodie, walks ten feet away, realizes they meant Medium, or asks for a refund on an accidental double-tap.

In most spreadsheets—and many basic cash registers—refunding a sale fixes the dollar total while silently leaving your **Large hoodie stock permanently off by 1**. Multiply that by 15 tour stops and your warehouse counts are fiction.

In BandMath **Merch POS**:
* Open the transaction (`Merch Transaction Modify / Refund`) and reverse or adjust the sale cleanly.
* BandMath automatically **restocks the exact returned item and size** back into your Merch Warehouse inventory, adjusts your sales margin analytics, and updates your Cashbox / VAT Bank balances in sync.

![Modify Merch Transaction & Refund Trigger](./assets/merch-modify-refund.png)

![Process Refund & Auto Restock Sheet](./assets/merch-process-refund.png)

---

## 2. Bandmate Merch-Cut Exclusion (`receives_merch_cut`)

Not every person on stage owns a piece of the band's t-shirt investment.

Maybe your touring drummer is a paid hired gun getting a flat €100 per show, or a brand-new bassist joined two weeks after the founding three members paid €2,500 out of pocket to press vinyl and print hoodies. Splitting merch profits equally across everyone creates instant resentment—and doing manual side-math on every shirt is brutal.

Inside BandMath's **Band Charter & Member Settings**:
* Toggle **`Receives Merch Cut`** off for any hired gun, session player, or non-equity member.
* They can still be included on shared van gas, hotel splits, and show performance payouts—while **100% of merch profits route exclusively to the eligible bandmates** (or Band Bank) automatically on every single sale.

![Band Settings & Member Merch-Cut Rules](./assets/merch-roster-cut-settings.png)

### Working With Hired Merch Sellers (Without Corrupting Band Splits)

If you hire a local merch seller for the night, **never create a dummy active bandmate profile** (which would charge them `1/N` of shared fuel and hotel expenses). Instead, either:
* Give a recurring crew member a profile with **`Receives Merch Cut` toggled off** and log their flat wage as a standard Band Bank expense, **or**
* Ring walk-up cash merch into your built-in **`Cashbox`** (automatically excluded from member expense splits) and log a simple end-of-night cash handoff via **`RECONCILE`** or **Transfer**.

---

## 3. Clean Merch Categories & Venue Merch-Cut Protection

Need to keep t-shirts/hoodies separate from vinyl/CDs when a club takes a 15% venue cut on soft goods only? Organize your stock with **Merch Categories** (`Apparel`, `Music`, `Accessories`) so your venue Closing Room calculates exact category-level cuts without overcharging your vinyl sales.

**Related Guides:**
* [Tap to Pay at the Merch Table With Zero Extra Hardware](/docs/Touring_Playbooks/tap-to-pay-merch-table-no-card-reader)
* [How to Split Band Expenses Without Breaking Up](/docs/Touring_Playbooks/how-to-split-band-expenses-without-breaking-up)
