# Przyjmowanie gotówki

System zarządzania gotówką w BandMath opiera się na zasadzie **Opieki nad gotówką (Cash Custody)**. Ponieważ BandMath śledzi każdy grosz zarobiony przez Twój zespół, agencję promotorską, klub lub trasę, rejestruje dokładnie, kto fizycznie trzyma banknoty na koniec nocy, aby salda zawsze się zgadzały.

## Jak przyjąć płatność gotówką

Gdy fan płaci fizyczną gotówką przy stoisku z merchem lub w kasie biletowej:
1. Zbuduj zamówienie w **Merch Store** (lub stuknij **Add Ticket** w Door Ticket POS) i otwórz **`SHOPPING CART`**.
2. Wybierz **`Cash`** w sekcji **`Payment Method`**.
3. **Przypisz opiekuna gotówki (`SELECT PAYEE` / `Who received it?`):** Wskaż **`Cashbox`** (wspólną kasetkę na merch/bramkę) albo konkretnego członka zespołu, który fizycznie przyjął banknoty.
4. Włóż gotówkę do kasetki lub kieszeni i zatwierdź zamówienie.

![Payee & Cash Custody Selector](./assets/cash-custody-selector.png)

## Jak księga rozlicza opiekę nad gotówką

Gdy przypiszesz gotówkę do członka zespołu (np. `James`), BandMath zapisuje, że James trzyma gotówkę zespołu — a jeśli wybierzesz **`Cashbox`**, dodaje kwotę do stanu fizycznej kasy widocznego w **Standings**:
* Rejestruje przychód ze sprzedaży i kieruje skonfigurowany podatek do **`VAT RES.` (VAT Bank)**.
* Odejmuje sprzedane rozmiary merchu ze stanu **Merch Warehouse** (lub zapisuje liczbę biletów bramkowych).
* Automatycznie wylicza podział zysku między aktywnych członków z prawem do udziału w merchu (`Merch cut`).
* Obciąża opiekuna (`Cashbox` lub członka trzymającego gotówkę), co później bezproblemowo rozliczysz przez **`RECONCILE`** (`COUNT & RECONCILE PHYSICAL TILL`) lub **Settle Up**.

:::tip Gotówka na bramce u wielu opiekunów i kasy biletowe
Gdy **Promoter**, **Venue**, **Tour Manager**, **Sparowany Terminal Sprzętowy** lub **Band** sprzedaje bilety bramkowe za gotówkę, BandMath śledzi sumy gotówkowe według opiekunów w **[Raportach zmianowych i zrzutach gotówki (Shift Reports & Cash Drops)](../Events_and_Closing_Room/03_Door_Tickets_and_Bouncer_Mode.md)** i automatycznie kompensuje już zebraną gotówkę z końcowymi wypłatami za koncert w **[Closing Room](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md)**. W przypadku tras w obcych walutach zobacz **[Trasy wielowalutowe](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**.
:::
