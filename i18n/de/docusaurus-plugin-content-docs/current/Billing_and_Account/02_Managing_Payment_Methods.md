# Zahlungsmethoden verwalten

BandMath arbeitet mit **Stripe** zusammen, um alle Abrechnungs- und Abonnementdaten sicher abzuwickeln. Dadurch werden deine Kreditkartendaten niemals direkt auf den Servern von BandMath gespeichert.

## Deine Kreditkarte aktualisieren

Wenn deine Kreditkarte abgelaufen ist oder du die Abrechnung einfach auf eine andere Karte umstellen möchtest, kannst du dies über das Stripe-Kundenportal erledigen.

1. Öffne **[account.itsbandmath.com](https://account.itsbandmath.com)** in deinem Webbrowser.
2. Logge dich ein und wähle **Manage Subscription**.
3. Dadurch öffnet sich das sichere Stripe-Kundenportal.
4. Im Bereich **Payment Methods** kannst du eine neue Karte hinzufügen, eine alte Karte löschen oder eine neue Standard-Zahlungsmethode festlegen.

![Stripe Customer Portal](./assets/stripe-customer-portal.png)

## Fehlgeschlagene Zahlungen

Schlägt eine wiederkehrende Abo-Zahlung fehl, versucht Stripe automatisch einige Tage später erneut, den Betrag abzubuchen. Du erhältst eine E-Mail-Benachrichtigung mit der Aufforderung, deine Zahlungsmethode zu aktualisieren.

Schlägt die Zahlung auch nach mehreren Versuchen weiterhin fehl, wird der Workspace deiner Band automatisch auf den kostenlosen Core-Tarif herabgestuft, bis das Zahlungsproblem behoben ist.