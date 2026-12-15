// Polish copy. Informal "ty", as on Apple’s Polish pages, with no gendered past
// tense, so the copy speaks to everyone. The app is Postęp in Polish; as in the
// app, running text says "aplikacja Postęp" (the name can't decline, so
// "aplikacja" takes the case), and its buttons and screens are quoted as the
// Polish app shows them („Ustawienia”, „Eksportuj trackery”, karta „Postęp”).
// iOS labels follow Apple’s Polish wording (ekran początkowy, ekran blokady,
// Konto Apple, Chmura rodzinna, Skróty). Search terms: tracker nawyków, habit
// tracker, aplikacja do celów, oszczędzanie, poduszka finansowa, spłata długów,
// postanowienia noworoczne.

import type { SiteContent } from './types';
import resolutions from './resolutions/pl';
import calculators from './calculators/pl';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Postęp: tracker celów i nawyków na iPhone’a, iPada i Maca',
      description: 'Oszczędzanie, spłata długów, książki, treningi i nawyki. Ustaw termin celu, a zobaczysz w aplikacji Postęp, ile robić każdego dnia i kiedy go osiągniesz.',
    },
    heroBefore: 'Tracker celów, który pokazuje, ',
    heroAccent: 'kiedy dotrzesz do mety',
    heroAfter: '',
    intro: 'Osiągnij cele, które wyznaczasz sobie na ten rok. Aplikacja Postęp śledzi wszystko, co da się policzyć, od oszczędności i książek po kilometry i treningi, i na pierwszy rzut oka pokazuje, jak daleko już jesteś.',
    heroChips: { savings: 'Oszczędzanie', debt: 'Spłata długów', reading: 'Czytanie', running: 'Bieganie', water: 'Woda', weight: 'Waga', habits: 'Nawyki' },
    forecastKicker: 'Prognozy i terminy',
    forecastTitle: 'Każdego dnia wiesz, czy idziesz zgodnie z planem',
    forecastBody: 'Gdy ustawisz termin celu, aplikacja Postęp obliczy, ile musisz robić każdego dnia. Zapisuj postępy na bieżąco i sprawdzaj, czy jesteś przed planem, czy za nim, i kiedy osiągniesz cel.',
    forecastPoints: [
      { title: 'Prognozy celów', body: 'Sprawdzaj swoje tempo, przewagę lub zaległości i dzień, w którym osiągniesz wartość docelową.' },
      { title: 'Terminy i dzienne tempo', body: 'Wiesz dokładnie, ile zrobić dziś, żeby zdążyć na czas.' },
    ],
    trackTitle: 'Śledź wszystko, co da się policzyć',
    trackIntro: 'Pieniądze, czas, dystans, waga, książki, strony, szklanki wody, kroki albo własna jednostka. Jeśli coś da się policzyć, aplikacja Postęp może to śledzić.',
    trackItems: [
      { title: 'Oszczędzanie', body: 'Zbuduj poduszkę finansową albo odkładaj na wyjazd' },
      { title: 'Spłata długów', body: 'Spłać kartę kredytową do wybranego dnia' },
      { title: 'Czytanie', body: 'Przeczytaj 24 książki w tym roku albo czytaj 20 stron dziennie' },
      { title: 'Bieganie i treningi', body: 'Przebiegnij 800 kilometrów albo trenuj trzy razy w tygodniu' },
      { title: 'Woda', body: 'Pij 8 szklanek dziennie, co rano od zera' },
      { title: 'Waga', body: 'Schudnij 7 kg w równym tempie' },
      { title: 'Nawyki i nauka', body: 'Ćwicz grę na gitarze albo ucz się języka kilka godzin w tygodniu' },
      { title: 'Wszystko inne', body: 'Licz sprzedaż, subskrybentów, godziny nauki i co tylko chcesz' },
    ],
    widgetsKicker: 'Widżety i szybkie akcje',
    widgetsTitle: 'Zapisuj postępy jednym stuknięciem',
    widgetsBody: 'Umieść trackery na ekranie początkowym lub ekranie blokady i aktualizuj je prosto z widżetu. W aplikacji szybkie akcje jednym stuknięciem dodają lub odejmują wartość albo oznaczają cel jako osiągnięty.',
    widgetsPoints: [
      'Widżety na ekran początkowy, ekran blokady i biurko Maca',
      'Dwie szybkie akcje w każdym trackerze, np. +1 książka albo +100 zł',
      'Siri i Skróty aktualizują tracker bez otwierania aplikacji',
    ],
    moreTitle: 'Wszystko, czego jeszcze potrzebujesz',
    more: [
      { title: 'Cele, które się resetują', body: 'Cele dzienne, tygodniowe, miesięczne, kwartalne lub roczne, które same zaczynają się od nowa.' },
      { title: 'Trendy i historia', body: 'Wykresy wszystkich wpisów według dnia, tygodnia, miesiąca, roku lub całego okresu.' },
      { title: 'Dopasowane jednostki', body: 'Waluty, czas, waga, dystans, książki, strony, szklanki, kroki albo własne jednostki.' },
      { title: 'Przypomnienia', body: 'Delikatne przypomnienie o zapisaniu postępów w dni, które ci pasują.' },
      { title: 'Twój styl', body: 'Kategorie, kolory, motywy i ikony aplikacji.' },
      { title: 'iPhone, iPad i Mac', body: 'Twoje trackery synchronizują się między urządzeniami przez iCloud.' },
    ],
    faqTitle: 'Pytania',
    faq: [
      { q: 'Co mogę śledzić w aplikacji Postęp?', a: 'Wszystko, co da się policzyć: zaoszczędzone pieniądze lub spłacone długi, przeczytane książki lub strony, przebiegnięte kilometry, treningi, szklanki wody, wagę, godziny ćwiczeń albo własną jednostkę. Każdy tracker ma bieżącą wartość i wartość docelową, a do tego może mieć termin albo resetować się codziennie, co tydzień, co miesiąc, co kwartał lub co rok.' },
      { q: 'Jak działają prognozy celów?', a: 'Aplikacja Postęp oblicza twoje obecne tempo z zapisanych wpisów. Dzięki temu pokazuje, czy jesteś przed planem, czy za nim, i w którym dniu osiągniesz wartość docelową, jeśli utrzymasz tempo. Jeśli cel ma termin, zobaczysz też, ile musisz robić każdego dnia, żeby zdążyć na czas.' },
      { q: 'Czy aplikacja Postęp działa na iPadzie i Macu?', a: 'Tak. Aplikacja Postęp działa na iPhonie i iPadzie z systemem iOS 17 lub nowszym oraz na Macach z systemem macOS 14 Sonoma lub nowszym, a twoje trackery synchronizują się między nimi przez iCloud.' },
      { q: 'W jakich językach dostępna jest aplikacja Postęp?', a: 'W 33 językach: polskim, angielskim, arabskim, chińskim (uproszczonym i tradycyjnym), czeskim, duńskim, filipińskim, fińskim, francuskim, greckim, hebrajskim, hindi, hiszpańskim, indonezyjskim, japońskim, katalońskim, koreańskim, malajskim, niderlandzkim, niemieckim, norweskim, portugalskim, rosyjskim, rumuńskim, słowackim, szwedzkim, tajskim, tureckim, ukraińskim, węgierskim, wietnamskim i włoskim.' },
    ],
    ctaTitle: 'Zacznij śledzić swoje cele',
    ctaBody: 'Aplikacja Postęp na iPhone’a, iPada i Maca.',
  },

  features: {
    meta: {
      title: 'Funkcje: prognozy celów, widżety i nie tylko | Postęp',
      description: 'Prognozy celów, terminy z dziennym tempem, wykresy trendów, widżety, szybkie akcje, przypomnienia i synchronizacja przez iCloud. Zobacz, co potrafi aplikacja Postęp.',
    },
    h1: 'Wszystko, co potrafi aplikacja Postęp',
    intro: 'Aplikacja Postęp śledzi wszystko, co da się policzyć, i pokazuje, jak daleko już jesteś. Oto wszystkie funkcje, od prognoz celów po widżety.',
    sections: [
      {
        title: 'Prognozy celów',
        body: 'Aplikacja Postęp oblicza twoje tempo z zapisanych wpisów, a potem pokazuje, czy jesteś przed planem, czy za nim, i w którym dniu osiągniesz wartość docelową.',
        points: ['Twoje obecne tempo, dzienne lub tygodniowe', 'Ile dni jesteś przed planem albo za nim', 'Data osiągnięcia celu, aktualizowana przy każdym wpisie'],
        screen: 'forecast',
      },
      {
        title: 'Terminy i dzienne tempo',
        body: 'Gdy ustawisz termin celu, aplikacja Postęp pokaże dokładnie, ile musisz robić każdego dnia, żeby zdążyć na czas.',
        points: ['Data rozpoczęcia i termin dla każdego celu', 'Dzienne tempo widoczne od razu na liście trackerów', 'Zmień termin, a tempo przeliczy się samo'],
        screen: 'due-date',
      },
      {
        title: 'Trendy i historia',
        body: 'Na stronie trackera masz w jednym miejscu postępy, trendy i wszystkie wpisy.',
        points: ['Wykresy według dnia, tygodnia, miesiąca, roku lub całego okresu', 'Wszystkie wpisy z notatkami, gotowe do edycji', 'Resety zaznaczone na wykresie'],
        screen: 'debt',
      },
      {
        title: 'Szybkie akcje',
        body: 'Każdy tracker ma dwie szybkie akcje, które jednym stuknięciem dodają lub odejmują wartość albo oznaczają cel jako osiągnięty, więc zapis zajmuje kilka sekund.',
        points: ['Dodawaj lub odejmuj stałą wartość albo wpisz własną', 'Oznacz cel jako osiągnięty jednym stuknięciem', 'Dotknij i przytrzymaj tracker na iPhonie i iPadzie albo kliknij go prawym przyciskiem na Macu'],
        screen: 'quick-actions',
      },
      {
        title: 'Widżety',
        body: 'Oglądaj trackery na ekranie początkowym, ekranie blokady i biurku Maca i zapisuj postępy prosto z widżetu.',
        points: ['Paski postępu lub wykresy, dla jednego trackera albo kilku', 'Szybkie akcje prosto w widżecie', 'Widżety na ekranie blokady, które pokazują postępy na pierwszy rzut oka'],
        screen: 'widgets',
      },
      {
        title: 'Cele, które się resetują',
        body: 'Przy celach, które się powtarzają, tracker sam zaczyna od nowa, a każdy miniony okres zostaje w jego historii.',
        points: ['Reset codzienny, cotygodniowy, comiesięczny, kwartalny lub roczny', 'Wybierz, w który dzień zaczyna się twój tydzień lub miesiąc', 'Minione okresy zostają w historii'],
        screen: 'habits',
      },
    ],
    moreTitle: 'A to jeszcze nie wszystko',
    more: [
      { title: 'Dopasowane jednostki', body: 'Waluty, czas, waga, dystans, książki, strony, szklanki, kroki albo własna jednostka o dowolnej nazwie.' },
      { title: 'Przypomnienia', body: 'Delikatne przypomnienie o zapisaniu postępów: codziennie, co tydzień albo w dni, które ci pasują.' },
      { title: 'Siri i Skróty', body: 'Zwiększaj, zmniejszaj lub ustawiaj wartość trackera albo sprawdzaj postępy bez otwierania aplikacji.' },
      { title: 'Kategorie i archiwum', body: 'Grupuj trackery w kategorie, a ukończone przenoś do archiwum.' },
      { title: 'Twój styl', body: 'Wybierz kolory każdego trackera, jasny lub ciemny motyw i ikonę aplikacji.' },
      { title: 'iPhone, iPad i Mac', body: 'Twoje trackery synchronizują się między urządzeniami przez iCloud.' },
      { title: 'Dziel się postępami', body: 'Udostępnij kartę z postępami dowolnego trackera, jeśli chcesz, także z wykresem.' },
      { title: 'Import i eksport', body: 'Zapisz trackery w pliku i przywróć je na dowolnym urządzeniu.' },
    ],
  },

  support: {
    meta: {
      title: 'Centrum pomocy aplikacji Postęp: cele, widżety, synchronizacja',
      description: 'Odpowiedzi na częste pytania o aplikację Postęp: dodawanie trackerów, terminy i prognozy, widżety, synchronizacja z iCloud, zakupy i kontakt z nami.',
    },
    h1: 'Centrum pomocy',
    intro: 'Odpowiedzi na najczęstsze pytania o aplikację Postęp. Jeśli nie ma tu twojego pytania, napisz do nas, a odpowiemy w ciągu kilku dni.',
    jumpTo: 'Przejdź do',
    sections: [
      {
        id: 'getting-started',
        title: 'Pierwsze kroki',
        faq: [
          { q: 'Jak dodać tracker?', a: 'Na karcie „Postęp” stuknij +. Nadaj trackerowi nazwę, jednostkę, bieżącą wartość i wartość docelową. Możesz też dodać termin, harmonogram resetów, szybkie akcje, kategorię i kolory.' },
          { q: 'Jak zapisywać postępy?', a: 'Stuknij tracker, aby go otworzyć, i dodaj wpis, który zwiększa, zmniejsza lub ustawia jego wartość. Szybciej: dotknij i przytrzymaj tracker (na Macu kliknij go prawym przyciskiem), aby użyć szybkich akcji, albo skorzystaj z widżetu.' },
          { q: 'Czy cel może odliczać w dół zamiast w górę?', a: 'Tak. Ustaw wartość docelową niższą niż początkowa, jak przy wadze do zrzucenia czy długu do spłaty. Aplikacja Postęp będzie wtedy śledzić spadek.' },
          { q: 'Jak pogrupować trackery w kategorie?', a: 'Edytuj tracker i wybierz kategorię albo utwórz kategorie na ekranie „Ustawienia”. Żeby uporządkować listę, przenieś ukończone trackery do archiwum: zostaną tam razem z historią.' },
          { q: 'Na jakich urządzeniach działa aplikacja Postęp?', a: 'Na iPhonie i iPadzie z systemem iOS 17 lub nowszym oraz na Macach z systemem macOS 14 Sonoma lub nowszym.' },
        ],
      },
      {
        id: 'goals',
        title: 'Cele, terminy i prognozy',
        faq: [
          { q: 'Jak ustawić termin?', a: 'Edytuj tracker i w sekcji „Ramy czasowe” ustaw datę rozpoczęcia i termin. Aplikacja Postęp pokaże wtedy, ile musisz robić każdego dnia, żeby zdążyć na czas.' },
          { q: 'Jak obliczane jest dzienne tempo?', a: 'Aplikacja Postęp dzieli to, co zostało do wartości docelowej, przez liczbę dni pozostałych do terminu. Przy celu, który się resetuje, bierze pod uwagę dni do następnego resetu.' },
          { q: 'Dlaczego nie widzę jeszcze prognozy?', a: 'Żeby obliczyć twoje tempo, prognoza potrzebuje wartości docelowej i wpisów z co najmniej trzech różnych dni. Zapisuj dalej postępy, a pojawi się na stronie trackera.' },
          { q: 'Co się dzieje, gdy tracker się resetuje?', a: 'W dniu resetu tracker wraca do wartości początkowej i zaczyna nowy okres. Wcześniejsze okresy zostają w jego historii, więc widzisz, jak poszedł każdy z nich.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widżety i Skróty',
        faq: [
          { q: 'Jak dodać widżet aplikacji Postęp?', a: 'Dotknij i przytrzymaj puste miejsce na ekranie początkowym, stuknij w „Edycja”, a następnie w „Dodaj widżet” i wybierz aplikację Postęp. Aby wybrać trackery, dotknij i przytrzymaj widżet, a potem wybierz „Edycja widżetu”. Apple opisuje te kroki dla [ekranu początkowego i ekranu blokady iPhone’a](https://support.apple.com/pl-pl/118610) oraz [biurka Maca](https://support.apple.com/pl-pl/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Aplikacja Postęp nie pojawia się na liście widżetów', a: 'Otwórz aplikację Postęp przynajmniej raz po instalacji, a potem uruchom urządzenie ponownie.' },
          { q: 'Mój widżet się nie aktualizuje', a: 'Uruchom urządzenie ponownie i upewnij się, że masz najnowszą wersję aplikacji Postęp oraz systemu iOS, iPadOS lub macOS.' },
          { q: 'Czy mogę aktualizować tracker za pomocą Siri?', a: 'Tak. Aplikacja Postęp dodaje do aplikacji Skróty czynności, które zwiększają, zmniejszają lub ustawiają wartość trackera i sprawdzają jego postępy. Uruchamiaj je przez Siri, z ekranu początkowego albo we własnych skrótach.' },
        ],
      },
      {
        id: 'sync',
        title: 'Synchronizacja i twoje dane',
        faq: [
          { q: 'Moje trackery nie synchronizują się między urządzeniami', a: 'Na każdym urządzeniu sprawdź, czy używasz tego samego Konta Apple i czy aplikacja Postęp jest włączona w Ustawieniach > [twoje imię i nazwisko] > iCloud > Zapisane w iCloud (na Macu: Ustawienia systemowe > [twoje imię i nazwisko] > iCloud). Upewnij się, że masz wystarczająco dużo miejsca w iCloud, zaktualizuj aplikację Postęp i system, a potem uruchom urządzenia ponownie.' },
          { q: 'Czy mogę zrobić kopię zapasową trackerów?', a: 'Tak. Na ekranie „Ustawienia” wybierz „Eksportuj trackery”, aby zapisać je w pliku, i „Importuj trackery”, aby przywrócić je na dowolnym urządzeniu.' },
          { q: 'Jak usunąć wszystkie dane?', a: 'Na ekranie „Ustawienia” wybierz „Usuń wszystkie dane”. Spowoduje to usunięcie wszystkich trackerów i wpisów i nie da się tego cofnąć, więc jeśli możesz ich jeszcze potrzebować, najpierw wyeksportuj kopię zapasową.' },
          { q: 'Czy aplikacja Postęp zbiera moje dane?', a: 'Aplikacja Postęp nie zbiera żadnych danych, które pozwalają cię zidentyfikować. Twoje trackery synchronizują się przez twoje własne konto iCloud. Szczegóły znajdziesz w [polityce prywatności](/policies/) (po angielsku).' },
        ],
      },
      {
        id: 'purchases',
        title: 'Zakupy',
        faq: [
          { q: 'Jak przywrócić zakup?', a: 'Na ekranie „Ustawienia” otwórz „Postęp Premium” i stuknij „Przywróć”. Upewnij się, że w App Store używasz tego samego Konta Apple, za pomocą którego dokonano zakupu.' },
          { q: 'Jak anulować subskrypcję?', a: 'Subskrypcjami zarządza Apple. Na iPhonie lub iPadzie otwórz Ustawienia, stuknij swoje imię i nazwisko, a potem Subskrypcje. Anuluj co najmniej 24 godziny przed odnowieniem, aby uniknąć kolejnej opłaty.' },
          { q: 'Czy działa Chmura rodzinna?', a: 'Tak. Chmura rodzinna obejmuje wszystkie zakupy i subskrypcje.' },
          { q: 'Jak uzyskać zwrot pieniędzy?', a: 'Zwrotów może dokonać tylko Apple, na stronie [reportaproblem.apple.com](https://reportaproblem.apple.com/). Jeśli coś nie działa, najpierw napisz do nas, a zrobimy wszystko, żeby to naprawić.' },
        ],
      },
    ],
    contactTitle: 'Nadal potrzebujesz pomocy?',
    contactBody: 'Napisz na adres support@shayesapps.com, jeśli masz pytania, chcesz zgłosić błąd albo podzielić się pomysłem. Czytamy każdą wiadomość i odpowiadamy w ciągu kilku dni.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Poduszka finansowa',
    debt: 'Spłata kredytówki',
    books: 'Przeczytane książki',
    distance: 'Przebiegnięte km',
    water: 'Woda',
    weight: 'Waga',
    practice: 'Nauka angielskiego',
    booksProgress: '{value} / {target} książki',
    glassesProgress: '{value} / {target} szklanek',
    minutesProgress: '{value} / {target} minut',
    perDay: '{amount}/dzień',
    onTrack: 'Zgodnie z planem',
    daysAhead: '14 dni przewagi',
    due: 'Termin: {date}',
    paceByDue: '{pace}, aby zdążyć do {date}.',
    finishAtPace: 'W obecnym tempie ({pace}) osiągniesz cel {date}.',
    recentPace: 'Obecne tempo',
    scopes: ['Dzień', 'Tydzień', 'Miesiąc', 'Rok', 'Całość'],
    listLabel: 'Przykładowe trackery w aplikacji Postęp',
  },

  screenAlt: {
    list: 'Lista trackerów w aplikacji Postęp z celami: oszczędzanie, czytanie, bieganie i waga',
    forecast: 'Cel oszczędnościowy w aplikacji Postęp z prognozą i datą osiągnięcia',
    'due-date': 'Cel czytelniczy z terminem i tempem potrzebnym, żeby zdążyć na czas',
    debt: 'Tracker spłaty długu z wykresem trendu i historią',
    'quick-actions': 'Szybkie akcje trackera w aplikacji Postęp',
    widgets: 'Widżety aplikacji Postęp na ekranie początkowym iPhone’a',
    habits: 'Dzienny tracker wody, który codziennie zaczyna od nowa',
  },

  labels: {
    readMore: 'Wszystkie funkcje',
    lastUpdated: 'Ostatnia aktualizacja',
    version: 'Wersja',
  },
};

export default content;
