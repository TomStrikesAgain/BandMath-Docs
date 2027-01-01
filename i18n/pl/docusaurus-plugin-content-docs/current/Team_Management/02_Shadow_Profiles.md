# Profile Cienia (`Shadow Profiles`)

Architektura BandMath została zaprojektowana wokół unikalnej koncepcji o nazwie **Shadow Profiles (Profile Cienia)**. Funkcja ta powstała, ponieważ rozumiemy realia zespołów w trasie: nie każdy chce pobierać kolejną aplikację finansową.

Niezależnie od tego, czy chodzi o opornego perkusistę, czy o tymczasowego muzyka sesyjnego, nadal musisz dokładnie śledzić ich udziały finansowe i rozliczenia.

## Czym jest Profil Cień?

Gdy Admin dodaje nowego członka do składu zespołu, BandMath tworzy w bazie danych „Profil Cień” (`Shadow Profile`). Taki profil ma imię i rolę, ale nie jest jeszcze powiązany z prawdziwym kontem użytkownika.

Ponieważ Profil Cień istnieje w księdze zespołu, możesz od razu przypisywać do niego transakcje. Możesz zapisać, że Profil Cień zapłacił za paliwo albo że jest winien swoją część rachunku za hotel. BandMath obliczy jego salda i rozliczenia bezbłędnie — dokładnie tak samo, jak dla aktywnego użytkownika.

## Aktywne profile vs. Profile Cienia

* **Aktywne profile (`Active Profiles`):** To członkowie, którzy pobrali aplikację BandMath, założyli konto i dołączyli do zespołu za pomocą kodu zaproszenia. Mogą się logować i sprawdzać swoje salda na własnym telefonie.
* **Profile Cienia (`Shadow Profiles`):** To zastępcze profile w Waszej księdze. Admin prowadzi ich rozliczenia w ich imieniu.

## Przejście na aktywny profil

Jeśli członek posiadający Profil Cień zdecyduje się jednak pobrać aplikację, może z łatwością przejąć swój profil i natychmiast uzyskać dostęp do całej swojej historii danych. Zobacz [Przejęcie Profilu](/pl/docs/Team_Management/Claiming_a_Profile), aby dowiedzieć się, jak przebiega ten proces.
