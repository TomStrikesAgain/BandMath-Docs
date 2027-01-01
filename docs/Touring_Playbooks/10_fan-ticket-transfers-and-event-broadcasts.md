---
slug: fan-ticket-transfers-and-event-broadcasts
locale: en
category: Touring Playbooks
priority: P10
target_keywords:
  - concert ticket transfer fan portal
  - send update to concert ticket holders
  - event broadcast email ticket buyers
  - direct fan ticketing experience
title: "Hidden Gems: Self-Serve Fan Ticket Transfers, Order Portals & Direct Event Broadcasts"
seo_description: "Eliminate 'I lost my ticket' DMs and last-minute schedule panic. Learn how BandMath's Fan Order Portal, Bulk Ticket Transfer, and Event Broadcasts work out of the box."
sidebar_position: 10
sidebar_label: "Fan Ticket Transfers & Broadcasts"
---

# Hidden Gems: Self-Serve Fan Ticket Transfers, Order Portals & Direct Event Broadcasts

Selling direct tickets shouldn't mean becoming a 24/7 customer-support desk on Instagram DMs the afternoon of your gig.

When an organizer uses **BandMath Ticketing (`tix.itsbandmath.com`)**, three built-in fan-experience tools run automatically so fans help themselves and promoters can reach the entire room in one tap.

---

## 1. Self-Serve Fan Order Portal (`/o/[orderId]`) — Zero Password Friction

Fans hate creating yet another password just to re-download a QR ticket they bought three weeks ago.

Every BandMath ticket confirmation email links straight to the fan's **Order Portal (`/o/[orderId]`)**, protected by fast **one-time email OTP verification**:
* Fans can pull up their live QR codes anytime on mobile at the club door.
* No forgotten passwords, no app download forced on the fan, and far fewer *"Hey, can you resend my ticket?"* messages at soundcheck.

![QR Ticket Email Delivery](./assets/fan-email-qr-tickets.png)

---

## 2. Bulk Ticket Transfer (`/t/[ticketId]`) — When One Friend Buys for the Whole Crew

Almost every club gig has one friend who buys four tickets on their card—and then shows up 40 minutes after the other three friends arrive at the door.

With **BandMath Ticket Transfers (`/t/[ticketId]`)**:
* The original buyer opens their Order Portal and transfers one or multiple tickets directly to their friends' emails in seconds.
* Each friend gets their own valid QR pass, while the original transferred QR automatically invalidates so screenshots can never be double-scanned in **Bouncer Mode**.

![Event Tickets Overview](./assets/fan-event-tickets.png)

---

## 3. Direct Event Broadcasts to Ticket Holders

Doors moved back 30 minutes because the opener's van got stuck in traffic? Venue changed? Merch table opening early for VIPs?

Instead of hoping the Instagram algorithm shows your Story to the people who actually bought tickets, use **Event Broadcasts** straight inside BandMath's Event Details screen:
* Send a direct, clean email announcement to **every ticket holder for that specific show** in one tap.

![Guest List & Event Broadcast Sheet](./assets/fan-guest-list-broadcast.png)
* Pair that with **automatic Stripe refund handling** (`charge.refunded` webhooks immediately void refunded QR passes at the door so refunded tickets never sneak past Bouncer Mode).

**Related Guides:**
* [How to Sell Concert Tickets Directly to Fans With 0% Commission](/docs/Touring_Playbooks/sell-concert-tickets-zero-platform-commission)
* [Bouncer Mode: Turn Any Phone Into a Club Door QR Scanner](/docs/Touring_Playbooks/bouncer-mode-door-qr-scanning-guide)
