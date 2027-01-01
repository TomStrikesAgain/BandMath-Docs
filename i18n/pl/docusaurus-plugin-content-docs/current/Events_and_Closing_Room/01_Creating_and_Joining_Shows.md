---
sidebar_position: 3
sidebar_label: Tworzenie i dołączanie do koncertów
---
# Tworzenie i dołączanie do wielozespołowych koncertów

Koncerty na żywo rzadko bywają operacją jednoosobową. Każdego wieczoru wydarzenie łączy **Klub (Venue)**, **Promotera**, **Tour Managera**, **Headlinera** oraz jeden lub kilka zespołów **Support / Opener**. BandMath spina każdy zespół ze składu w jedno wspólne wydarzenie — widoczne na karcie **Show Call Sheet (`BILL & INFO`)** — za pomocą indywidualnych **6-znakowych kodów zaproszeń zespołów (6-Character Band Invite Codes)** dla każdego slotu.

![Venue Shows Calendar](./assets/venue-settlement-hub.png)

---

## 1. Każdy może utworzyć koncert (w 100% za darmo)

Nie musisz czekać na konkretną osobę, aby założyć koncert w BandMath:
* **Zespoły (Bands):** Utwórz **Live Show** w zakładce **Events** (`+ ADD` w dowolnym dniu kalendarza).
* **Promoterzy, Kluby i Tour Managerowie:** Utwórz wydarzenie w zakładce **Calendar / Shows** swojego 3-zakładkowego centrum rozliczeń i dodaj sloty zespołów, pule biletów oraz godziny wejścia/prób (call times).

Utworzenie wydarzenia, konfiguracja pul biletowych, przypisanie obsługi bramki, zaproszenie zespołów do składu oraz prowadzenie wyliczeń w **The Closing Room** są **w 100% darmowe** dla każdego typu konta.

![Event Details Show Call Sheet](./assets/event-call-sheet.png)

---

## 2. 6-znakowe kody zaproszeń zespołów dla każdego slotu (`JOIN SHOW`)

Gdy organizator tworzy koncert i dodaje sloty składu na karcie **Show Call Sheet (`BILL & INFO`)**, BandMath generuje osobny **6-znakowy Band Invite Code** dla każdego slotu zespołu (na przykład `SY32QT` dla Headlinera i `2MXRE8` dla Supportu).

### Dołączanie jako Zespół (`Headliner`, `Co-Headliner`, `Support`, `Opener`)
Gdy Twój zespół dociera do klubu (lub na etapie advance'owania daty z wielotygodniowym wyprzedzeniem):
1. Otwórz zakładkę **Events** i stuknij **`JOIN SHOW`**, a następnie wpisz **6-znakowy Band Invite Code** przypisany do slotu Waszego zespołu przez Promotera, Klub lub Tour Managera.
2. Potwierdź swój slot na liście (`Headliner`, `Support` lub `Opener`) oraz godzinę występu na **Show Call Sheet (`BILL & INFO`)**.

### Dołączenie w trakcie koncertu (wsteczna synchronizacja merchu i podziałów)
Zapomnieliście wpisać kodu przed otwarciem drzwi? **Żaden problem.** Zespół może użyć swojego Band Invite Code w dowolnym momencie — nawet w trakcie trwania gigu albo tuż przed wejściem do biura na rozliczenie:
* **Wsteczne przypisanie merchu:** BandMath automatycznie podpina każdą sprzedaż POS merchu nabitą przez Wasz zespół w trakcie skonfigurowanego okna **Event Merch Window** prosto do Waszego arkusza Deal Sheet.
* **Dynamiczne przeliczanie wspólnej puli:** Wszelkie nierozliczone równe podziały (`1/N`) wspólnych kosztów lub przychodów koncertowych przeliczają się automatycznie z `1/N` na `1/(N+1)` na zaktualizowanym składzie bez naruszania już rozliczonych pozycji.

### Podłączanie Klubu (`VENUE INVITE CODE`) i przestrzenie Organizatorów
**Promoter**, **Venue** lub **Tour Manager**, który zakłada wydarzenie, zarządza nim bezpośrednio ze swojej przestrzeni roboczej. Gdy żadna przestrzeń Klubu (`Venue`) nie jest jeszcze podpięta, stuknij wiersz **`VENUE`** na **`BILL & INFO` → `SHOW CALL SHEET`**, aby wyświetlić **`VENUE INVITE CODE`** wydarzenia — dzięki temu klub może bezpośrednio podpiąć swoją przestrzeń Venue w BandMath do składu, zarządzać kasami bramkowymi, śledzić atrybucję i rozliczyć koncert.

:::note Koncerty międzynarodowe i zasada wspólnej waluty przy łączeniu
Aby księga każdego uczestnika pozostała w 100% dokładna, **wszystkie przestrzenie robocze połączone jednym Show Code muszą mieć tę samą walutę domową (Home Currency)** (np. wszystkie w `€ EUR` lub wszystkie w `£ GBP`). Jeśli Twój zespół koncertuje za granicą i gra w klubie, którego Closing Room działa w innej walucie (na przykład zespół z `€ EUR` grający w warszawskim klubie rozliczającym się w `PLN`), **nie łączcie się przez Show Code** — zamiast tego poproś Organizatora o pozostawienie Waszego zespołu jako **slot offline / niepodpięty (offline/unlinked slot)** z Waszym adresem e-mail, dzięki czemu i tak otrzymacie oficjalne, szczegółowe **Event Closing Statement** na skrzynkę! Zobacz **[Trasy wielowalutowe](/docs/Touring_Playbooks/cross-border-touring-one-home-currency#b-foreign-venue-closing-rooms-vs-diy-headline-shows-abroad)**.
:::

---

## 3. Czasy sceniczne Run-of-Show a konfigurowalne okna merchowe koncertu

BandMath oddziela **czas występu zespołu na scenie** od **okna czasowego, w którym sprzedaż merchu przypisuje się do koncertu**:

| Okno harmonogramu | Jak działa |
| :--- | :--- |
| **Slot sceniczny Run-of-Show** (`8:15 PM · 45 min`) | Opcjonalna godzina występu wyświetlana na karcie **`BILL & INFO` Show Call Sheet**, spójna z Twoim [Setlist Organizer](/pl/docs/Events_and_Closing_Room/Setlist_Organizer) oraz kartą **`TONIGHT'S SETLIST`** (gdzie zespoły mogą wybrać dzisiejszą setlistę i stuknąć **`Download Setlist`**, **`Copy Setlist Link`** w przeglądarce lub **`Send Setlist`** na telefonie, aby uzyskać 1-stronicowy PDF do druku). |
| **Okno sprzedaży merchu (`MERCH WINDOW`)** | Określa, które transakcje **Merch Store** i Tap to Pay przypisują się automatycznie do tego koncertu w **`DEAL SHEET`**. Wybierz szybkie presety (**`Show Day (12 AM – 4 AM)`**, **`Evening (3 PM – 4 AM)`**, **`Full Day (24h)`** lub **`Weekend Festival (48h)`**) albo ustaw dowolną własną datę i godzinę startu oraz końca. |

![Merch Sales Time Window Sheet](./assets/event-merch-window.png)

:::tip Kolejny krok: przejęcie biletów online
Gdy wydarzenie jest gotowe, przeczytaj [Bilety online, blokada po pierwszej sprzedaży i linki promocyjne](/pl/docs/Events_and_Closing_Room/Online_Ticketing_and_Promoter_Links), aby zobaczyć, jak dowolny podpięty sprzedawca ze składu może prowadzić przedsprzedaż i udostępniać ulotki QR ze śledzeniem źródeł.
:::
