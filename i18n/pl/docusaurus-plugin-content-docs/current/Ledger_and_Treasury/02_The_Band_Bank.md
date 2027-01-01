# Band Bank (Konto Zespołu)

**Band Bank** to stały profil w BandMath, który działa jako odpowiednik Waszego prawdziwego konta bankowego.

BandMath korzysta z **księgowości opartej na podmiotach (Entity-Based Accounting)**. Oznacza to, że nie wylicza po prostu płaskiego procentu z całkowitego salda bankowego (np. „Alice posiada 25% całkowitego przychodu”). Zamiast tego śledzi indywidualny udział każdego członka na poziomie *pojedynczej transakcji*. Dzięki temu, gdy pieniądze trafiają do Band Banku, Bank jest od tego momentu *winien* każdemu członkowi zespołu jego odpowiedni udział z tej wpłaty.

## Jak śledzi własność środków

Zamiast czekać do końca roku na krojenie jednego wielkiego tortu, BandMath wylicza to zobowiązanie natychmiast. Za każdym razem, gdy sprzedaż merchu za `$100` trafia do Band Banku, księga rejestruje, że Bank jest teraz winien poszczególnym członkom zespołu ich konkretny udział z tych `$100` (wykorzystując algorytm [Penny Catcher](/pl/docs/Ledger_and_Treasury/The_Penny_Catcher), aby bezbłędnie bilansować ułamkowe grosze i centy).

Band Bank nie jest kontem oszczędnościowym, na którym pieniądze po prostu leżą bez właściciela. Te pieniądze zawsze do kogoś należą. Ponieważ działa wyłącznie jako pojemnik przechowujący gotówkę, dokładna kwota należna każdemu członkowi trafia bezpośrednio do ogólnego algorytmu rozliczania długów BandMath. Oznacza to, że saldo Band Banku staje się po prostu częścią końcowego równania rozliczeniowego.

Gdy przychodzi czas wypłaty na koniec trasy, wystarczy spojrzeć na **Standings** i zapisać **Transfer** z Band Banku do poszczególnych członków, aby uregulować te konkretne zobowiązania.

## Utrzymanie synchronizacji

Chociaż Band Bank nie jest połączony cyfrowo z Waszym prawdziwym bankiem, jego saldo w aplikacji powinno zawsze pozostać idealnie zsynchronizowane z rzeczywistą kwotą wspólnych pieniędzy, jakie posiadacie.

Dzieje się to na dwa sposoby:
1. **Automatyczne wypłaty:** Gdy przyjmujesz bezgotówkową sprzedaż merchu, środki automatycznie trafiają na saldo Band Banku, gdy tylko Stripe przetworzy wypłatę.
2. **Ręczne przychody (`Income`):** Gdy klub przelewa Wam gwarancję za koncert (lub jakikolwiek inny przychód trafiający bezpośrednio na konto bankowe), ręcznie zapisujesz go jako transakcję **Income**. Ustawiając **Band Bank** jako odbiorcę i wybierając aktywnych członków w sekcji **Split By**, aplikacja wie, że bank przechowuje pieniądze, ale jest je winien tym konkretnym członkom.

Traktując zespół jako osobny profil, BandMath elegancko radzi sobie ze scenariuszami, w których arkusze kalkulacyjne zawodzą — na przykład z opłacaniem lokalnego realizatora dźwięku ze wspólnych środków zespołu czy rozliczaniem [Cash Boxa](/pl/docs/Ledger_and_Treasury/The_Cash_Box) — utrzymując jednocześnie matematyczną dokładność sald każdego członka.
