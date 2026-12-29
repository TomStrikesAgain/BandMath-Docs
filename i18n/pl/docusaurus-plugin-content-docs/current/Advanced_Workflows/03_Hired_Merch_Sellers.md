# Współpraca z wynajętymi sprzedawcami merchu

Jeśli Twój zespół często zatrudnia lokalnych pracowników godzinowych do sprzedaży merchu na koncertach, śledzenie ich kasetek z gotówką i sprzedaży kartą może wydawać się skomplikowane. Możesz jednak bezbłędnie kontrolować powierzoną im gotówkę bez konieczności zapraszania tymczasowych pracowników do przestrzeni roboczej BandMath przy użyciu ich prywatnych numerów telefonów czy adresów e-mail.

Zamiast tego zalecamy utworzenie dedykowanych, ogólnych kont „Merch Station”.

## 1. Tworzenie kont ogólnych

Zamiast zapraszać konkretną osobę, Admin może utworzyć ogólny **Aktywny Profil (`Active Profile`)** dla stoiska z merchem.

1. Utwórz roboczy adres e-mail lub użyj aliasu zespołu (np. `merch1@yourband.com`).
2. Wygeneruj kod zaproszenia na stronie **Band Settings** dla nowego członka o nazwie „Merch Station 1”.
3. Pobierz aplikację BandMath na dedykowanego iPada lub telefon do obsługi merchu.
4. Użyj roboczego adresu e-mail, aby założyć konto i dołączyć do zespołu za pomocą kodu zaproszenia.
5. Urządzenie może teraz pozostać na stałe zalogowane na tym ogólnym koncie.

:::tip

Jeśli na dużych obiektach prowadzisz kilka stoisk z merchem, możesz utworzyć „Merch Station 2”, „Merch Station 3” itd., każde z własnym urządzeniem.

:::

## 2. Praca przy stoisku (POS)

Podczas koncertu wynajęty sprzedawca korzysta z POS na swoim dedykowanym urządzeniu dokładnie tak samo jak każdy inny członek zespołu.

* **Sprzedaż gotówkowa:** Gdy sprzedawca rejestruje sprzedaż za gotówkę, BandMath automatycznie przypisuje tę gotówkę do profilu „Merch Station 1”. W księdze „Merch Station 1” jest teraz „winien” zespołowi tę gotówkę, ponieważ fizycznie trzyma ją w swojej kasetce.
* **Sprzedaż kartą:** Gdy rejestruje sprzedaż kartą, pieniądze trafiają bezpośrednio do Waszego Band Banku (lub podłączonego konta Stripe/bankowego). Transakcje kartowe nie wpływają na saldo fizycznej gotówki sprzedawcy w BandMath.

## 3. Przekazanie gotówki na koniec nocy

Na koniec wieczoru przychodzi czas na rozliczenie kasetki i odbiór gotówki. Księga BandMath pokaże dokładnie, ile gotówki „Merch Station 1” powinien mieć w kasetce na podstawie sprzedaży gotówkowej.

1. Wynajęty sprzedawca liczy zawartość kasetki i fizycznie przekazuje gotówkę członkowi zespołu lub Tour Managerowi.
2. W BandMath zapisz transakcję **Transfer**:
   * **Who Paid:** Merch Station 1
   * **Who Owes:** Tour Manager (lub osoba, która odebrała gotówkę)
   * **Amount:** Łączna przekazana kwota gotówki (np. `$500`)
3. **Magia w praktyce:** To natychmiast zeruje saldo Merch Station (nie są już nic winni zespołowi) i przenosi odpowiedzialność za gotówkę na Tour Managera, który odpowiada teraz za jej wpłatę lub bezpieczne przechowanie!

:::note

Ponieważ wynajęci sprzedawcy otrzymują wynagrodzenie osobno (np. stawkę godzinową wypłacaną przelewem lub gotówką), ich pensja jest całkowicie oddzielona od nocnego rozliczenia kasetki z merchem. Gdy im zapłacisz, po prostu zapisujesz to jako standardowy wydatek (**Expense**) opłacony przez Band Bank!

:::
