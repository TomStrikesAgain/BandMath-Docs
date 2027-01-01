# Deleted Users

Under privacy laws like GDPR and CCPA, users have the right to delete their personal accounts and personal data. However, in a double-entry ledger like BandMath, hard-deleting a member record would break every historical receipt and split they participated in, throwing the band's accounting out of balance.

BandMath solves this cleanly through **Profile Anonymization** combined with the **Sole Admin Ownership Guard**.

## 1. Resolving Band Ownership Before Deleting (`RESOLVE BAND OWNERSHIP`)

From **`Menu (≡)` → `Settings` → `USER SETTINGS` → `Delete Account`**, BandMath checks whether you are currently the **sole Admin** of any active band workspace that still has other members:

![Resolve Band Ownership Guard](./assets/delete-account-guard.png)

* If you are the only Admin on a shared band, BandMath pauses deletion with **`RESOLVE BAND OWNERSHIP`** and prompts you to either **promote another member to Admin** inside `BAND SETTINGS` → `Current Roster` or **delete the band workspace** (`Delete Band Forever`) first.

## 2. Profile Anonymization (`"Deleted User"`)

Once band ownership is resolved and you confirm deletion, BandMath wipes all Personally Identifiable Information (PII):
* Your display name on past band ledgers becomes **`"Deleted User"`**.
* Your authentication `user_id`, email address, and personal login connection are permanently removed.
* Your member slot is marked inactive (`Active = false`, `Merch cut = false`) so you are excluded from all future splits and sales.

## 3. Preserving Mathematical Integrity

Because past ledger rows keep the anonymized placeholder reference, every historical gas receipt, show settlement, and settlement payout from previous tours remains 100% balanced for your remaining bandmates.

:::note Leaving One Band vs. Deleting Your Entire Account
If you are simply stepping away from one band (or wrapping up a tour as a hired session player) and want to keep your BandMath login and other bands intact, tap **`Leave This Band`** at the bottom of `BAND SETTINGS` instead of deleting your account. See [Admins vs. Members](/docs/Team_Management/Admins_vs_Members).
:::
