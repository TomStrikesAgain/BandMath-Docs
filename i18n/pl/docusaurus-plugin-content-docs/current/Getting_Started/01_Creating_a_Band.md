---
sidebar_position: 2
sidebar_label: Typy kont i tworzenie zespołu
---
# Wybór typu konta i tworzenie zespołu

Witamy w BandMath! Niezależnie od tego, czy grasz w koncertującym zespole DIY, organizujesz lokalne wydarzenia klubowe, prowadzisz niezależny klub muzyczny, czy zarządzasz trasami wielu artystów — BandMath dopasowuje przestrzeń roboczą dokładnie do Twojej roli na koncercie.

## 1. Logowanie (jednorazowy kod e-mail OTP, Google, hasło i parowanie terminala)

Po otwarciu aplikacji BandMath (lub wejściu na **[account.itsbandmath.com](https://account.itsbandmath.com)** w celu zarządzania rozliczeniami w przeglądarce) możesz zalogować się na kilka sposobów:
* **Logowanie bez hasła (e-mail OTP):** Wpisz adres e-mail i stuknij **`Continue`**, aby uwierzytelnić się jednorazowym kodem z wiadomości e-mail — idealne rozwiązanie w trakcie głośnego rozładunku przed koncertem.
* **Zaloguj przez Google (Sign in with Google):** Logowanie OAuth jednym stuknięciem powiązane z Twoim adresem e-mail.
* **E-mail + Hasło:** Rozwijane logowanie klasycznym hasłem przez **`Login with Password`**.
* **`PAIR AS DOOR / BOUNCER TERMINAL`:** Natychmiastowe parowanie sprzętowego terminala przez QR dla telefonów na kasie biletowej i tabletów na bramce bez wpisywania prywatnych danych logowania.

![Login / Sign Up](./assets/login-screen.png)

## 2. Przestrzenie robocze i typy kont (`Artist`, `Promoter`, `Venue`, `Tour Manager`)

BandMath obsługuje cztery organizacyjne role przestrzeni roboczej — oraz wydzielony dostęp **Door / Box Office Staff** (personel bramki i kasy):
* **Band / Artist (Domyślne):** Odblokowuje pełną 5-zakładkową przestrzeń zespołu (**Standings**, **Transaction Feed**, **Add Transaction**, **Merch Store**, **Events**) oraz menu hamburgerowe (`≡`) z **Merch Warehouse**, **Setlist Organizer**, **Settings** i **Switch Workspace**.
* **Promoter (Organizator):** Odblokowuje dedykowaną 3-zakładkową przestrzeń kasy biletowej i rozliczeń (**Ledger**, **Shows Calendar**, **Staff & Box Office Tills**) do bukowania składów, ustalania stawek gwarantowanych, zbierania przychodu z bramki, zarządzania sparowanymi terminalami na wejściu oraz wystawiania nocnych zestawień rozliczeniowych.
* **Venue (Klub / Obiekt):** Odblokowuje ten sam przejrzysty, 3-zakładkowy panel rozliczeń i obsługi bramki dopasowany do kalendarza klubu, opłat obiektowych / prowizji od merchu oraz rozliczeń sali.
* **Tour Manager:** Odblokowuje 3-zakładkową przestrzeń rozliczeń i produkcji trasową stworzoną do advance'owania koncertów, zarządzania wspólną pulą koncertową (Shared Show Pot) przy wielozespołowych składach oraz weryfikacji wypłat.

:::tip Przełączaj przestrzenie robocze w dowolnej chwili (`Switch Workspace`)
Łączysz kilka ról na lokalnej scenie — na przykład grasz na basie w dwóch zespołach, a w weekendy organizujesz koncerty klubowe? Otwórz **Menu Drawer (`≡`)** w prawym górnym rogu i stuknij **`Switch Workspace`**, aby płynnie przeskakiwać między profilami **Artist**, **Promoter**, **Venue** i **Tour Manager** na jednym koncie. Zobacz [Szybki start dla Promoterów, Klubów i Tour Managerów](/pl/docs/Getting_Started/Venues_and_Tour_Managers), aby poznać scenariusze pracy organizacji zewnętrznych.
:::

## 3. Konfiguracja profilu zespołu (2-etapowy onboarding i logo zespołu)

Podczas tworzenia nowej przestrzeni **Band** (podczas rejestracji lub przez **Create new band**) BandMath prowadzi Cię przez szybki **2-etapowy kreator wdrożenia**:
1. **Dane zespołu i opcjonalne logo zespołu (Band Logo):** Wpisz nazwę zespołu, swoją nazwę członka w zespole, wybierz **Walutę bazową (`Base Currency`)** (`EUR €`, `USD $`, `GBP £` itd.) i opcjonalnie wgraj **Band Logo** (`PNG`, `JPG` lub `WebP`). Twoje logo pojawi się automatycznie na górze 1-stronicowych plików **Setlist PDF** do druku — a później w każdej chwili możesz je wgrać, podmienić lub usunąć w **`Menu (≡)` → `Settings` → `BAND SETTINGS` → `Band Details`**.
2. **Skład i Karta Zespołu (Roster & Band Charter):** Od razu dodaj kolegów i koleżanki z zespołu jako [Shadow Profiles](/pl/docs/Team_Management/Shadow_Profiles) (każda osoba z 6-znakowym kodem zaproszenia) i przejrzyj zasady swojej [Karty Zespołu](/pl/docs/Getting_Started/The_Band_Charter) — w tym to, czy poszczególni członkowie uczestniczą w podziale przychodów z merchu.

![Onboarding zespołu i logo](./assets/onboarding-new-band.png)

![Karta Zespołu (Band Charter)](./assets/band-charter-sheet.png)

:::note Waluta domowa blokuje się trwale po pierwszej aktywności (`BASE CURRENCY 🔒 LOCKED`)
BandMath prowadzi wszystkie księgi `1:1` w dokładnych centach/groszach całkowitych w wybranej **Walucie domowej (Home Currency)**. W nowym, pustym zespole możesz jeszcze przejrzeć ustawienia waluty przed startem, jednak **z chwilą zapisania jakiejkolwiek transakcji, zamówienia merchu lub wydarzenia Twoja Base Currency zostaje trwale zablokowana (`LOCKED`)**, aby zachować spójność historycznej księgowości, wyceny kosztów magazynu oraz wypłat Stripe. Gdy ruszasz w trasę zagraniczną, przeczytaj **[Trasy wielowalutowe](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**.
:::

## 4. Domyślne konta systemowe

Każda nowa przestrzeń zespołu automatycznie tworzy trzy wbudowane konta systemowe w składzie zespołu, które zasilają księgowość podwójnego zapisu:
1. **[The Band Bank](/pl/docs/Ledger_and_Treasury/The_Band_Bank):** Reprezentuje wspólne środki zgromadzone na firmowym koncie bankowym zespołu.
2. **[The Cash Box (`Cashbox`)](/pl/docs/Ledger_and_Treasury/The_Cash_Box):** Śledzi fizyczne banknoty leżące w kasetce przy stoisku z merchem lub w saszetce z rozliczeń koncertowych przed wpłatą lub uzgodnieniem.
3. **[The VAT Bank (`VAT RES.`)](/pl/docs/Ledger_and_Treasury/The_VAT_Bank):** Automatycznie odkłada podatek VAT lub podatek od sprzedaży pobrany od fanów, abyście nigdy przypadkowo nie wydali pieniędzy należnych urzędowi skarbowemu.

Tych kont systemowych nie można usunąć i są one automatycznie wykluczane z podziału kosztów między członkami zespołu.

## 5. Przełączanie między zespołami i organizacjami (`Switch Workspace`)

BandMath obsługuje wiele przestrzeni roboczych w ramach jednego loginu! Możesz należeć do dowolnej kombinacji zespołów (jako aktywny członek lub Admin maksymalnie 5 utworzonych przez siebie zespołów) wraz z profilami Promoter, Venue i Tour Manager.

Aby przełączyć aktywną przestrzeń roboczą w dowolnym momencie:
1. Otwórz **Menu Drawer (`≡`)** w prawym górnym rogu.
2. Stuknij **`Switch Workspace`**.
3. Wybierz dowolną przestrzeń z listy (czytelnie oznaczoną jako **`ARTIST`**, **`PROMOTER`**, **`VENUE`** lub **`TOUR MANAGER`**).

![Switch Workspace Sheet](./assets/band-dropdown.png)

## Kolejne kroki

Po utworzeniu przestrzeni zespołu automatycznie otrzymujesz rolę **Admin**. Następnie uzupełnij skład zespołu, [zapraszając członków zespołu](/pl/docs/Getting_Started/Inviting_the_Band).
