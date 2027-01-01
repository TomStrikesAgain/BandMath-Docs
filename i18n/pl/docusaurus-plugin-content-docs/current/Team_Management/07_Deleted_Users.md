# Usunięci użytkownicy

Zgodnie z przepisami o ochronie prywatności takimi jak RODO (GDPR) i CCPA użytkownicy mają prawo do usunięcia swojego konta osobistego oraz danych osobowych. Jednak w księdze podwójnego zapisu takiej jak BandMath twarde usunięcie rekordu członka zespołu zepsułoby każdy historyczny paragon i podział kosztów, w których brał udział, burząc bilans całego zespołu.

BandMath rozwiązuje ten problem czysto poprzez **Anonimizację profilu (Profile Anonymization)** połączoną z **Blokadą jedynego Admina (Sole Admin Ownership Guard)**.

## 1. Rozwiązanie własności zespołu przed usunięciem (`RESOLVE BAND OWNERSHIP`)

Po wejściu w **`Menu (≡)` → `Settings` → `USER SETTINGS` → `Delete Account`** BandMath sprawdza, czy jesteś obecnie **jedynym Adminem** jakiejkolwiek aktywnej przestrzeni zespołu, która ma jeszcze innych członków:

![Resolve Band Ownership Guard](./assets/delete-account-guard.png)

* Jeśli jesteś jedynym Adminem współdzielonego zespołu, BandMath wstrzyma usuwanie komunikatem **`RESOLVE BAND OWNERSHIP`** i poprosi Cię najpierw o **awansowanie innego członka na Admina** w `BAND SETTINGS` → `Current Roster` albo **usunięcie przestrzeni zespołu** (`Delete Band Forever`).

## 2. Anonimizacja profilu (`"Deleted User"`)

Gdy kwestia własności zespołu zostanie rozwiązana i potwierdzisz usunięcie, BandMath wymaże wszystkie dane osobowe (PII):
* Twoja wyświetlana nazwa w archiwalnych księgach zespołów zmieni się na **`"Deleted User"`**.
* Twój identyfikator uwierzytelniania `user_id`, adres e-mail oraz powiązanie logowania zostaną trwale usunięte.
* Twój slot członka zostanie oznaczony jako nieaktywny (`Active = false`, `Merch cut = false`), co wykluczy Cię ze wszystkich przyszłych podziałów i sprzedaży.

## 3. Zachowanie matematycznej spójności księgi

Ponieważ archiwalne wiersze księgi zachowują zanonimizowane odniesienie zastępcze, każdy historyczny paragon za paliwo, rozliczenie koncertu i spłata z poprzednich tras pozostają w 100% zbilansowane dla pozostałych członków zespołu.

:::note Opuszczenie jednego zespołu a usunięcie całego konta
Jeśli po prostu odchodzisz z jednego zespołu (albo kończysz trasę jako wynajęty muzyk sesyjny) i chcesz zachować swój login BandMath oraz inne zespoły, stuknij **`Leave This Band`** na dole `BAND SETTINGS` zamiast usuwać konto. Zobacz [Admini a członkowie zespołu](/pl/docs/Team_Management/Admins_vs_Members).
:::
