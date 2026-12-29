# Błędna transakcja merchu

**Scenariusz:**
Członek zespołu spieszył się przy stoliku z merchem i przypadkowo nabił zły produkt lub rozmiar (np. rozliczył koszulkę M zamiast L). Zorientował się po kilku minutach i musi to naprawić.

**Rozwiązanie: ręczna korekta stanu magazynowego**
Niezależnie od tego, czy klient zapłacił gotówką czy kartą, **nie powinieneś usuwać transakcji**, jeśli łączna pobrana kwota była prawidłowa. Usunięcie transakcji opłaconej kartą w BandMath nie powoduje automatycznego zwrotu środków u operatora płatności (takiego jak Stripe czy Square), a z pewnością nie chcesz zmuszać klienta do ponownego przykładania karty ani zwracania gotówki z powodu zwykłej pomyłki w ewidencji rozmiaru.

Aby naprawić błąd:
1. Zostaw transakcję w księdze bez zmian. Kwota finansowa idealnie zgadza się z pieniędzmi, które trafiły do kasetki lub na konto bankowe.
2. Admin powinien przejść na stronę **Merch Inventory** i przytrzymać palcem dany produkt.
3. Ręcznie skoryguj stany magazynowe, aby odzwierciedlały rzeczywistość (np. ręcznie dodaj `+1` do stanu koszulki M i odejmij `-1` od stanu koszulki L).

To natychmiast koryguje fizyczne stany magazynowe na resztę trasy, bez tworzenia bałaganu z usuniętymi transakcjami w księdze finansowej.
