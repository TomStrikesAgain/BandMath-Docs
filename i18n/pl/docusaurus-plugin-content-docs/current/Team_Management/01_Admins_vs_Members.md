# Admini a członkowie zespołu

BandMath stosuje prosty, lecz rygorystyczny system uprawnień oparty na rolach w **`BAND SETTINGS` → `Current Roster`**, aby Wasza księga finansowa pozostała przejrzysta i bezpieczna.

![Band Settings Current Roster Matrix](./assets/admin-member-roles.png)

## Kontrolki w `Current Roster` (`Active`, `Merch cut`, `Admin`)

W **`Menu (≡)` → `Settings`** (`BAND SETTINGS`) Admini zarządzają każdym wierszem członka bezpośrednio w **`Current Roster`**:
* **`Active`:** Aktywni członkowie pojawiają się na listach podziału wydatków (`WHO OWES?`) oraz w saldach **Standings**.
* **`Merch cut`:** Określa, czy dany członek uczestniczy w podziałach przychodów w **Merch Store** i korektach różnic kasowych *(świetne do wykluczenia zatrudnionej ekipy lub osób, które pominęły daną partię merchu)*.
* **`Admin`:** Nadaje uprawnienia administratora. Stuknij i przytrzymaj dowolnego członka, aby skopiować jego kod dołączenia, albo stuknij dwukrotnie, aby zmienić jego nazwę.

## Admini

Użytkownik tworzący przestrzeń roboczą zespołu automatycznie zostaje pierwszym **Adminem**. Admini mogą:
* **Zarządzać składem i rolami:** Dodawać członków (`+ ADD`), awansować/degradować Adminów, przełączać **`Active`** i **`Merch cut`** oraz kopiować kody dołączenia.
* **Konfigurować ustawienia zespołu:** Edytować nazwę zespołu, ustawiać **`DEFAULT TAX RATE (%)`**, podpinać **Stripe Payouts**, eksportować **`Ledger CSV`** / **`Fan Emails`** lub użyć **`Delete Band Forever`**.
* **Zarządzać subskrypcją:** Podnosić lub wstrzymywać plany na `account.itsbandmath.com`.
* **Zarządzać Merch Warehouse:** Dodawać stany magazynowe, tworzyć własne kategorie i edytować koszty/ceny.

## Członkowie (`Members`)

Standardowi członkowie mogą w pełni uczestniczyć w życiu trasy z bezpiecznymi blokadami kluczowych ustawień:
* **Zapisywanie i edycja transakcji:** Dodawanie wydatków, przychodów i transferów w **Add Transaction (`+`)** oraz edycja wpisów w **Transaction Feed**.
* **Podgląd Standings i rozliczenia:** Przeglądanie bieżących sald i zapisywanie spłat.
* **Sprzedaż w Merch Store i obsługa Events:** Realizacja zamówień POS, dołączanie do koncertów i układanie setlist.

Członkowie **nie mogą** usuwać innych członków, zmieniać ustawień podatkowych/Stripe, zarządzać planami subskrypcji ani usunąć zespołu.

:::tip Wielu Adminów mile widzianych
Zespół może mieć tylu Adminów, ilu zechce — awansowanie co najmniej dwóch Adminów daje gwarancję, że zespół nigdy nie straci dostępu, gdy ktoś zmieni telefon lub wyjedzie.
:::

## Opuszczenie zespołu a usunięcie członka

Składy ewoluują, a BandMath pozwala każdemu odejść czysto, bez psucia historycznych sald w księdze:

![Leave Band Unsettled Balance Advisory](./assets/leave-band-sheet.png)

* **Dobrowolne odejście (`Leave This Band`):** Każdy członek może stuknąć **`Leave This Band`** na dole ustawień **Band Settings**. Jeśli masz otwarte saldo (pieniądze należne Tobie lub od Ciebie), BandMath wyświetli przed potwierdzeniem przypomnienie **Unsettled Balance Advisory** — oznaczając Twój profil jako nieaktywny przy zachowaniu 100% historii księgowej.
* **Ochrona przed brakiem Admina (Sole Admin Guard):** Każdy aktywny zespół z członkami wymaga co najmniej jednego Admina. Jeśli jesteś **jedynym Adminem**, BandMath zablokuje opuszczenie zespołu lub usunięcie konta, dopóki nie awansujesz innego członka na Admina (albo nie usuniesz zespołu).
* **Opuszczenie zespołu a usunięcie konta:** Opuszczenie zespołu odłącza Cię wyłącznie od tej jednej przestrzeni roboczej, pozostawiając Twoje konto logowania i inne zespoły nienaruszone. Informacje o usunięciu konta w ramach RODO/GDPR i CCPA znajdziesz w artykule [Usunięci użytkownicy](/pl/docs/Team_Management/Deleted_Users).
