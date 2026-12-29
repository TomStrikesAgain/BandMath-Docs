# Zusammenarbeit mit bezahlten Merch-Verkäufern

Wenn deine Band häufig lokale Stundenkräfte engagiert, um bei Konzerten Merchandise zu verkaufen, wirkt die Abrechnung ihrer Barkassen und Kreditkartenverkäufe vielleicht erst einmal kompliziert. Du kannst ihre Bargeld-Verwahrung jedoch perfekt nachverfolgen, ohne vorübergehende Helfer mit ihren privaten Telefonnummern oder E-Mail-Adressen in deinen BandMath-Workspace einladen zu müssen.

Stattdessen empfehlen wir, eigene generische „Merch Station“-Konten einzurichten.

## 1. Generische Konten erstellen

Anstatt die Einzelperson einzuladen, kann ein Admin ein generisches **Active Profile** für den Merch-Tisch anlegen.

1. Lege eine Dummy-E-Mail-Adresse an oder nutze einen Band-Alias (z. B. `merch1@yourband.com`).
2. Erzeuge auf der Seite **Band Settings** einen Invite Code für ein neues Mitglied namens „Merch Station 1“.
3. Lade die BandMath-App auf euer dediziertes Merch-iPad oder Smartphone herunter.
4. Nutze die Dummy-E-Mail, um ein Konto zu erstellen und der Band über den Invite Code beizutreten.
5. Das Gerät kann nun dauerhaft in diesem generischen Konto eingeloggt bleiben.

:::tip

Wenn ihr bei größeren Konzerten mehrere Merch-Stände betreibt, könnt ihr „Merch Station 2“, „Merch Station 3“ usw. anlegen – jeweils mit einem eigenen Gerät.

:::

## 2. Am Tisch arbeiten (POS)

Während der Show nutzt der engagierte Verkäufer das POS auf seinem dedizierten Gerät genau wie jedes andere Bandmitglied.

* **Barverkäufe:** Wenn der Verkäufer einen Barverkauf bucht, ordnet BandMath dieses Bargeld automatisch dem Profil „Merch Station 1“ zu. Im Ledger „schuldet“ Merch Station 1 der Band nun dieses Bargeld, weil es physisch in seiner Kasse liegt.
* **Kreditkartenverkäufe:** Wenn er einen Kartenverkauf bucht, fließt das Geld direkt in eure Band Bank (oder auf das verknüpfte Stripe-/Bankkonto). Kreditkartentransaktionen wirken sich in BandMath nicht auf den physischen Bargeldsaldo des Verkäufers aus.

## 3. Bargeldübergabe am Ende des Abends

Am Ende der Nacht ist es Zeit für den Kassensturz und das Einsammeln des Bargelds. Das BandMath-Ledger zeigt anhand der Barverkäufe auf den Cent genau, wie viel Bargeld „Merch Station 1“ in der Kasse haben müsste.

1. Der bezahlte Verkäufer zählt seine Kasse und übergibt das Bargeld physisch einem Bandmitglied oder dem Tour Manager.
2. Buche in BandMath eine **Transfer**-Transaktion:
   * **Who Paid:** Merch Station 1
   * **Who Owes:** Tour Manager (oder wer auch immer das Geld entgegengenommen hat)
   * **Amount:** Das insgesamt übergebene Bargeld (z. B. 500 $)
3. **Der Effekt:** Dadurch wird der Saldo von Merch Station sofort auf null gesetzt (sie schuldet der Band nichts mehr) und die Bargeld-Verwahrung geht auf den Tour Manager über, der nun für die Einzahlung oder sichere Aufbewahrung verantwortlich ist!

:::note

Da die engagierten Merch-Verkäufer separat bezahlt werden (z. B. auf Stundenbasis über eine spätere Abrechnung), ist ihr Lohn komplett vom abendlichen Kassensturz entkoppelt. Wenn du sie schließlich bezahlst, kannst du das einfach als ganz normale Expense über die Band Bank verbuchen!

:::