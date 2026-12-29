# Zarządzanie metodami płatności

BandMath współpracuje ze **Stripe**, aby bezpiecznie obsługiwać wszystkie rozliczenia i dane subskrypcyjne. Dzięki temu dane Twojej karty płatniczej nigdy nie są przechowywane bezpośrednio na serwerach BandMath.

## Aktualizacja karty płatniczej

Jeśli Twoja karta wygasła lub po prostu chcesz przełączyć rozliczenia na inną kartę, możesz to zrobić w portalu klienta Stripe (Stripe Customer Portal).

1. Otwórz **[account.itsbandmath.com](https://account.itsbandmath.com)** w przeglądarce internetowej.
2. Zaloguj się i wybierz **Manage Subscription**.
3. Otworzy się bezpieczny portal Stripe Customer Portal.
4. W sekcji **Payment Methods** możesz dodać nową kartę, usunąć starą lub ustawić nową domyślną metodę płatności.

![Portal klienta Stripe](./assets/stripe-customer-portal.png)

## Nieudane płatności

Jeśli cykliczna płatność za subskrypcję nie powiedzie się, Stripe automatycznie spróbuje ponowić obciążenie za kilka dni. Otrzymasz powiadomienie e-mail z prośbą o aktualizację metody płatności.

Jeśli płatność nadal będzie kończyć się niepowodzeniem po kilku próbach, przestrzeń robocza Twojego zespołu zostanie automatycznie obniżona do darmowego planu podstawowego aż do momentu rozwiązania problemu z płatnością.
