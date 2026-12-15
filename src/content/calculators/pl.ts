// Darmowe kalkulatory, Polish. Informal "ty", with no gendered past tense.
// Terms match the rest of the Polish site (tracker, wartość docelowa, termin,
// szybkie akcje). Result sentences keep the page script’s counts ({pages},
// {books}, {glasses}) in the nominative, so "1 strona" reads right too.
// Search terms: kalkulator oszczędzania, ile odkładać miesięcznie, kalkulator
// spłaty długów, metoda kuli śnieżnej, metoda lawiny, ile stron dziennie,
// ile wody pić dziennie, kalkulator odchudzania, waga docelowa.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Darmowe kalkulatory: oszczędzanie, długi, czytanie | Postęp',
      description: 'Darmowe kalkulatory celów: ile odkładać, kiedy spłacisz długi, ile stron czytać dziennie, ile biegać w tygodniu, ile pić wody i kiedy osiągniesz wagę docelową.',
    },
    name: 'Kalkulatory',
    h1: 'Darmowe kalkulatory celów',
    intro: 'Zamień cel w plan. Każdy kalkulator oblicza, czego wymaga każdy miesiąc, tydzień lub dzień, i pokazuje, jak śledzić to w aplikacji Postęp.',
    resolutionsTitle: 'Planujesz postanowienia noworoczne?',
    resolutionsBody: 'Każdy kalkulator ma swój szablon postanowienia z wartościami do wpisania w aplikacji Postęp i wskazówkami, jak wytrwać.',
    resolutionsLink: 'Zobacz szablony postanowień',
    ctaTitle: 'Osiągaj cele z aplikacją Postęp',
    ctaBody: 'Aplikacja Postęp na iPhone’a, iPada i Maca.',
  },

  fromResolutions: {
    title: 'Oblicz własne liczby',
    body: 'Darmowe kalkulatory do oszczędzania, spłaty długów, czytania, biegania, picia wody i osiągania wagi docelowej.',
  },

  savings: {
    meta: {
      title: 'Kalkulator oszczędzania: ile odkładać miesięcznie? | Postęp',
      description: 'Oblicz, ile odkładać miesięcznie, tygodniowo i dziennie, żeby osiągnąć cel oszczędnościowy do wybranej daty, z odsetkami lub bez. Potem śledź go w aplikacji Postęp.',
    },
    name: 'Kalkulator oszczędzania',
    card: 'Ile odkładać miesięcznie, żeby osiągnąć cel w terminie',
    h1: 'Kalkulator oszczędzania',
    intro: 'Wpisz, ile chcesz odłożyć i na kiedy. Zobacz, czego wymaga każdy miesiąc, tydzień i dzień, i ustaw tracker, który doprowadzi cię do celu.',
    templateCta: 'Oblicz własny plan oszczędzania w kalkulatorze',
    trackBody: 'Dodaj tracker z tymi wartościami. Aplikacja Postęp pokaże, ile odkładać każdego dnia, zaktualizuje kwotę przy każdej zapisanej wpłacie i powie ci, czy idziesz zgodnie z planem.',
    howTitle: 'Jak działa kalkulator',
    how: [
      'Bierze kwotę, która została do odłożenia (cel minus to, co już masz), i rozkłada ją na czas do wybranej daty. Odłożenie {money:5000} od {date:01-01} do {date:12-31} to około {money:417} miesięcznie, {money:96} tygodniowo lub {money:14} dziennie.',
      'Jeśli dodasz oprocentowanie, kalkulator zakłada, że odsetki są dopisywane co miesiąc i zostają na koncie, więc wpłacać trzeba trochę mniej. Kwoty są zaokrąglane w górę, żeby cel na pewno był osiągnięty na czas.',
    ],
    faq: [
      { q: 'Ile odkładać co miesiąc?', a: 'Od celu odejmij to, co już masz, i podziel resztę przez liczbę pozostałych miesięcy. Kalkulator zrobi to za ciebie i pokaże też kwoty tygodniowe i dzienne, które często wydają się łatwiejsze do udźwignięcia.' },
      { q: 'Jak zaoszczędzić {money:5000} w rok?', a: 'Odkładaj około {money:417} miesięcznie, {money:96} tygodniowo lub {money:14} dziennie. Automatyczny przelew w dniu wypłaty sprawia, że oszczędzanie dzieje się samo, a tracker w aplikacji Postęp pokazuje, czy jesteś przed planem, czy za nim.' },
      { q: 'Co, jeśli zacznę później albo opuszczę miesiąc?', a: 'Zmień datę rozpoczęcia, a kalkulator przeliczy nową kwotę na podstawie pozostałego czasu. W aplikacji Postęp dzienne tempo aktualizuje się przy każdym wpisie, więc zawsze wiesz, czego trzeba, żeby nadrobić.' },
    ],
    fields: {
      goal: 'Cel oszczędnościowy',
      saved: 'Odłożone do tej pory',
      rate: 'Oprocentowanie',
      rateHint: 'Roczne oprocentowanie twojego konta oszczędnościowego.',
    },
    out: {
      label: 'Odkładaj miesięcznie',
      sentence: 'Odkładaj {month} miesięcznie od {start}, aby do {due} zebrać {goal}.',
      interest: 'Zarobione odsetki',
      done: 'Masz już odłożone {goal}. Czas na większy cel?',
    },
  },

  debt: {
    meta: {
      title: 'Kalkulator spłaty długów: kula śnieżna czy lawina | Postęp',
      description: 'Porównaj metodę kuli śnieżnej i metodę lawiny: zobacz, kiedy uwolnisz się od długów, ile zapłacisz odsetek i który dług spłacić najpierw.',
    },
    name: 'Kalkulator spłaty długów',
    card: 'Kula śnieżna czy lawina: kiedy uwolnisz się od długów',
    h1: 'Kalkulator spłaty długów: kula śnieżna czy lawina',
    intro: 'Wpisz swoje długi i kwotę, którą możesz spłacać co miesiąc. Zobacz, kiedy uwolnisz się od długów każdą z metod, ile zapłacisz odsetek i od którego długu zacząć.',
    templateCta: 'Porównaj kulę śnieżną i lawinę w kalkulatorze spłaty długów',
    trackBody: 'Dodaj tracker z tymi wartościami i zapisuj każdą wpłatę, gdy ją zrobisz. Aplikacja Postęp pokaże, jak daleko już jesteś i czy zdążysz spłacić wszystko w planowanym terminie. Wolisz śledzić każdy dług osobno? Dodaj osobny tracker dla każdego i zgrupuj je w kategorii.',
    howTitle: 'Kula śnieżna czy lawina?',
    how: [
      'W obu metodach płacisz minimalną ratę każdego długu, a resztę miesięcznego budżetu przeznaczasz na jeden dług naraz. Gdy ten dług zniknie, jego rata przechodzi na następny, więc co miesiąc płacisz tyle samo, aż pozbędziesz się wszystkich długów.',
      'Metoda kuli śnieżnej najpierw spłaca najmniejsze saldo. Pierwszego długu pozbywasz się szybciej, a takie szybkie sukcesy pomagają wielu osobom wytrwać. Metoda lawiny najpierw spłaca dług z najwyższym oprocentowaniem, więc w sumie płacisz mniej odsetek.',
      'Kalkulator nalicza odsetki od każdego długu co miesiąc i zakłada, że nie zaciągasz nowych. Dokładne kwoty w twoim banku mogą się nieco różnić.',
    ],
    faq: [
      { q: 'Na czym polega metoda kuli śnieżnej?', a: 'Płacisz minimalną ratę każdego długu, a każdą dodatkową kwotę przeznaczasz na najmniejsze saldo. Gdy je spłacisz, jego rata przechodzi na kolejny najmniejszy dług, więc twoje wpłaty rosną jak kula śnieżna.' },
      { q: 'Na czym polega metoda lawiny?', a: 'Płacisz minimalną ratę każdego długu, a każdą dodatkową kwotę przeznaczasz na dług z najwyższym oprocentowaniem. Ta metoda kosztuje najmniej odsetek, bo najdroższy dług znika jako pierwszy.' },
      { q: 'Która metoda jest lepsza?', a: 'Metoda lawiny kosztuje tyle samo odsetek albo mniej. Metoda kuli śnieżnej daje szybsze sukcesy. Najlepsza jest ta, przy której wytrwasz, więc jeśli różnica w odsetkach jest niewielka, wczesne sukcesy mogą być tego warte.' },
    ],
    fields: {
      debts: 'Twoje długi',
      name: 'Nazwa',
      balance: 'Saldo',
      rate: 'Oprocentowanie',
      minimum: 'Minimalna rata',
      samples: ['Karta kredytowa', 'Kredyt samochodowy', 'Pożyczka gotówkowa'],
      newName: 'Dług {n}',
      add: 'Dodaj dług',
      remove: 'Usuń: {name}',
      extra: 'Dodatkowa wpłata co miesiąc',
      extraHint: 'Ponad minimalne raty.',
    },
    out: {
      budget: 'Łącznie płacisz {amount} miesięcznie.',
      snowball: 'Kula śnieżna',
      snowballHint: 'Najpierw najmniejsze saldo',
      avalanche: 'Lawina',
      avalancheHint: 'Najpierw najwyższe oprocentowanie',
      debtFree: 'Bez długów',
      time: 'Czas',
      interest: 'Odsetki łącznie',
      first: 'Pierwszy spłacony dług',
      order: 'Kolejność',
      saves: 'Metoda lawiny oszczędza ci {amount} na odsetkach.',
      sooner: 'Metoda kuli śnieżnej spłaca pierwszy dług {time} wcześniej.',
      same: 'Obie metody spłacają te długi w tej samej kolejności, więc wynik jest taki sam.',
      never: 'Te wpłaty nie pokrywają odsetek, więc saldo wciąż rośnie. Zwiększ dodatkową wpłatę albo minimalne raty.',
      tooLong: 'Przy takich wpłatach spłata trwałaby ponad 50 lat. Spróbuj z większą dodatkową wpłatą.',
      incomplete: 'Wpisz saldo, oprocentowanie i minimalną ratę dla każdego długu.',
    },
  },

  reading: {
    meta: {
      title: 'Kalkulator czytania: ile stron dziennie czytać? | Postęp',
      description: 'Sprawdź, ile stron dziennie musisz czytać, żeby osiągnąć cel czytelniczy, czy to 12, 24 czy 52 książki w roku, i ile czasu zajmie ci to każdego dnia.',
    },
    name: 'Kalkulator celu czytelniczego',
    card: 'Ile stron dziennie, żeby osiągnąć cel czytelniczy',
    h1: 'Kalkulator celu czytelniczego',
    intro: 'Wpisz, ile książek chcesz przeczytać i do kiedy. Zobacz, ile stron dziennie to oznacza, ile czasu to zajmie i jak często skończysz książkę.',
    templateCta: 'Oblicz dzienną liczbę stron w kalkulatorze celu czytelniczego',
    trackBody: 'Dodaj tracker z tymi wartościami i stuknij szybką akcję za każdym razem, gdy skończysz książkę. Aplikacja Postęp pokaże, czy wyprzedzasz swój cel czytelniczy, czy musisz przyspieszyć.',
    howTitle: 'Jak działa kalkulator',
    how: [
      'Mnoży liczbę książek, które zostały ci do przeczytania, przez ich średnią objętość, a potem dzieli liczbę stron przez liczbę dni do wybranej daty. 24 książki po 300 stron w rok to {n:7200} stron, czyli około 20 stron dziennie.',
      'Czas czytania wynika z twojego tempa czytania. 40 stron na godzinę to spokojne tempo przy typowej powieści; zmierz czas przez dziesięć minut, żeby poznać swoje.',
    ],
    faq: [
      { q: 'Ile stron dziennie, żeby przeczytać 52 książki w roku?', a: 'Około 43 stron dziennie, jeśli twoje książki mają średnio 300 stron. Przy 40 stronach na godzinę to trochę ponad godzina dziennie.' },
      { q: 'Ile książek mogę przeczytać w rok?', a: '20 stron dziennie to około 24 książek po 300 stron w ciągu roku. Dziesięć stron dziennie to mniej więcej 12 książek.' },
      { q: 'Czy audiobooki się liczą?', a: 'To twój cel, więc ty decydujesz. Wielu czytelników je wlicza. Zapisuj je w tym samym trackerze albo dodaj osobny tracker do słuchania.' },
    ],
    fields: {
      books: 'Książki do przeczytania',
      pages: 'Stron w książce',
      read: 'Przeczytane do tej pory',
      speed: 'Tempo czytania',
      speedHint: 'Stron na godzinę.',
    },
    out: {
      label: 'Czytaj dziennie',
      sentence: '{pages} dziennie – tyle wystarczy, by do {due} osiągnąć cel: {books}.',
      minutes: 'Czas czytania dziennie',
      month: 'Książek miesięcznie',
      everyBook: 'Jedna książka co',
      done: 'Cel osiągnięty: {books} już za tobą. Czas na większe wyzwanie?',
    },
  },

  running: {
    meta: {
      title: 'Kalkulator biegowy: ile kilometrów tygodniowo? | Postęp',
      description: 'Zamień roczny cel biegowy, np. {distance:1000}, na tygodniowy dystans i dystans na jeden bieg, z planem bezpiecznego zwiększania kilometrażu.',
    },
    name: 'Kalkulator celu biegowego',
    card: 'Tygodniowy dystans dla rocznego celu biegowego',
    h1: 'Kalkulator celu biegowego',
    intro: 'Wpisz cel dystansowy i to, jak często biegasz. Zobacz, ile musisz przebiec w każdym tygodniu i podczas każdego biegu oraz jak do tego dojść.',
    templateCta: 'Zaplanuj tygodniowy dystans w kalkulatorze celu biegowego',
    trackBody: 'Dodaj tracker z tymi wartościami i zapisuj każdy bieg szybką akcją. Aplikacja Postęp pokaże twoje tempo i to, czy zdążysz na czas.',
    howTitle: 'Jak działa kalkulator',
    how: [
      'Dzieli dystans, który został ci do przebiegnięcia, przez liczbę tygodni do wybranej daty, a potem przez liczbę biegów w tygodniu. {distance:1000} w rok to około {distance:19.2} tygodniowo, czyli {distance:6.4} na bieg przy trzech biegach w tygodniu.',
      'Biegasz teraz mniej? Wpisz obecny tygodniowy dystans, a dostaniesz plan stopniowego zwiększania. Wielu trenerów radzi, by dokładać nie więcej niż około 10% tygodniowo, więc plan rośnie w tym tempie, a potem utrzymuje stały tygodniowy dystans, z którym wciąż zdążysz na czas.',
    ],
    faq: [
      { q: 'Ile tygodniowo to {distance:1000} w roku?', a: 'Około {distance:19.2} tygodniowo, czyli {distance:2.7} dziennie. Trzy biegi w tygodniu po około {distance:6.4} doprowadzą cię do celu.' },
      { q: 'Jak szybko zwiększać tygodniowy dystans?', a: 'Popularna zasada mówi: nie więcej niż około 10% tygodniowo, z lżejszym tygodniem co kilka tygodni. Zwiększaj dystans powoli i słuchaj swojego ciała.' },
      { q: 'Czy spacery liczą się do celu biegowego?', a: 'To twój cel, więc ty decydujesz. Spacery, wędrówki i bieganie na bieżni mogą się liczyć. Ustal z góry, co wliczasz, i zapisuj to w tym samym trackerze.' },
    ],
    fields: {
      goal: 'Cel dystansowy',
      done: 'Przebiegnięte do tej pory',
      runs: 'Biegi w tygodniu',
      now: 'Ile teraz biegasz tygodniowo',
      nowHint: 'Do planu, który stopniowo doprowadzi cię do celu.',
    },
    out: {
      label: 'Biegaj tygodniowo',
      sentence: 'Biegaj {week} tygodniowo, aby do {due} pokonać {goal}.',
      perRun: 'Na jeden bieg',
      ramp: 'Biegasz teraz {now} tygodniowo? Dokładaj co tydzień około 10%, a {date} dojdziesz do {target} tygodniowo. Utrzymaj ten poziom, a zdążysz na czas.',
      rampTooShort: 'Dokładając 10% tygodniowo od {now}, nie zdążysz do {due}. Wybierz późniejszą datę albo krótszy dystans.',
      already: 'Przy {now} tygodniowo biegasz już wystarczająco dużo, żeby zdążyć na czas.',
      done: 'Masz już za sobą {goal}. Czas na większy cel?',
    },
    tracker: { mile: 'Przebiegnięte mile', kilometer: 'Przebiegnięte km' },
  },

  water: {
    meta: {
      title: 'Kalkulator wody: ile wody pić dziennie? | Postęp',
      description: 'Oblicz, ile wody pić dziennie, na podstawie wagi i aktywności fizycznej, i sprawdź, ile to szklanek. Potem śledź to w aplikacji Postęp.',
    },
    name: 'Kalkulator wody',
    card: 'Ile wody pić dziennie',
    h1: 'Kalkulator wody: ile pić dziennie?',
    intro: 'Wpisz swoją wagę i to, ile ćwiczysz. Zobacz, ile mniej więcej wody pić każdego dnia i ile to szklanek.',
    templateCta: 'Wyznacz dzienny cel w kalkulatorze wody',
    trackBody: 'Dodaj tracker z tymi wartościami. Co rano zaczyna od nowa, a szybka akcja lub widżet zapisuje każdą szklankę jednym stuknięciem.',
    howTitle: 'Jak działa kalkulator',
    how: [
      'Opiera się na popularnej regule: około 33 ml wody na każdy kilogram masy ciała. Dodaje {volume:12|350} na każde 30 minut ćwiczeń i {volume:17|500}, jeśli jest gorąco albo mocno się pocisz.',
      'Dla porównania: [Narodowe Akademie Nauk USA](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) szacują całkowite zapotrzebowanie na wodę na około {volume:91|2700} dziennie dla kobiet i {volume:125|3700} dla mężczyzn, z czego około 80% pochodzi z napojów, a reszta z jedzenia.',
      'To szacunek dla zdrowych dorosłych, a nie porada medyczna. Dla większości osób pragnienie jest dobrym wskaźnikiem. Jeśli masz chorobę serca lub nerek albo jesteś w ciąży lub karmisz piersią, zapytaj lekarza, jaka ilość wody jest dla ciebie odpowiednia.',
    ],
    faq: [
      { q: 'Ile wody pić dziennie?', a: 'To zależy od twojej budowy ciała, aktywności i pogody. Popularny szacunek to około 33 ml na kilogram masy ciała: około {volume:80|2300} dla osoby ważącej {weight:160|70}, a więcej, gdy ćwiczysz.' },
      { q: 'Czy kawa i herbata się liczą?', a: 'Tak. Woda, mleko, herbata i kawa liczą się do potrzebnych płynów, tak samo jak woda w jedzeniu, np. w owocach, warzywach i zupach.' },
      { q: 'Jak pić więcej wody?', a: 'Trzymaj butelkę na widoku, wypijaj szklankę do każdego posiłku i zapisuj każdą w aplikacji Postęp. Widok tego, ile szklanek zostało na dziś, zachęca do następnej.' },
    ],
    fields: {
      weight: 'Twoja waga',
      exercise: 'Ćwiczenia dziennie',
      exerciseHint: 'W minutach.',
      hot: 'Mieszkam w gorącym klimacie albo mocno się pocę',
      glass: 'Wielkość szklanki',
    },
    out: {
      label: 'Pij dziennie',
      sentence: 'Twój cel: około {total} dziennie, czyli {glasses} po {size}.',
      base: 'Na twoją wagę',
      exercise: 'Na ćwiczenia',
      hot: 'Na upał',
      glasses: 'Szklanek dziennie',
      note: 'Szacunek dla zdrowych dorosłych. Część wody dostarcza też jedzenie, a pragnienie jest dobrym wskaźnikiem.',
    },
  },

  weight: {
    meta: {
      title: 'Kalkulator odchudzania: kiedy osiągnę wagę docelową? | Postęp',
      description: 'Sprawdź, kiedy osiągniesz wagę docelową w równym tempie. Wpisz obecną wagę, cel i tygodniowe tempo, a potem śledź postępy w aplikacji Postęp.',
    },
    name: 'Kalkulator wagi docelowej',
    card: 'Kiedy osiągniesz wagę docelową',
    h1: 'Kiedy osiągnę wagę docelową?',
    intro: 'Wpisz obecną wagę, cel i tygodniowe tempo. Zobacz, kiedy osiągniesz cel, i ustaw tracker, żeby śledzić postępy.',
    templateCta: 'Sprawdź datę osiągnięcia celu w kalkulatorze wagi docelowej',
    trackBody: 'Dodaj tracker z tymi wartościami i zapisuj wagę raz w tygodniu. Aplikacja Postęp pokaże, jak daleko już jesteś i czy zdążysz do wyznaczonej daty.',
    howTitle: 'Jak działa kalkulator',
    how: [
      'Dzieli wagę, którą chcesz zrzucić, przez tygodniowe tempo, żeby obliczyć liczbę tygodni, a potem odlicza je od daty rozpoczęcia. Zrzucenie {weight:20|10} w tempie {weight:1|0.5} tygodniowo zajmuje 20 tygodni, czyli około czterech i pół miesiąca.',
      'Prawdziwe postępy nie układają się w prostą linię. Waga zmienia się z dnia na dzień, więc waż się raz w tygodniu, o tej samej porze, i patrz na trend.',
      'Służby zdrowia, takie jak brytyjska NHS i amerykańskie CDC, zalecają chudnięcie w tempie od 0,5 do 1 kg tygodniowo. Ten kalkulator nie jest poradą medyczną; porozmawiaj z lekarzem o celu i tempie odpowiednich dla ciebie.',
    ],
    faq: [
      { q: 'Ile trwa zrzucenie {weight:20|10}?', a: 'Przy {weight:1|0.5} tygodniowo około 20 tygodni, czyli cztery i pół miesiąca. Przy {weight:2|1} tygodniowo około 10 tygodni.' },
      { q: 'Czy mogę go użyć, żeby przytyć?', a: 'Tak. Wpisz cel wyższy niż obecna waga, a kalkulator pokaże, kiedy go osiągniesz w swoim tygodniowym tempie.' },
      { q: 'Dlaczego nie chudnę co tydzień?', a: 'Codzienne wahania ilości wody, soli i jedzenia mogą przez tydzień lub dwa ukrywać twoje postępy. Patrz na trend w skali miesiąca; wykres w aplikacji Postęp pokazuje, w którą stronę zmierzasz.' },
    ],
    fields: {
      current: 'Obecna waga',
      goal: 'Waga docelowa',
      pace: 'Tempo',
      perWeek: '{amount} tygodniowo',
    },
    out: {
      label: 'Cel osiągniesz',
      sentence: 'Wagę {goal} osiągniesz {date}, w tempie {pace} tygodniowo.',
      lose: 'Do zrzucenia',
      gain: 'Do przybrania',
      note: 'NHS i CDC zalecają około 0,5–1 kg tygodniowo. Porozmawiaj z lekarzem o celu odpowiednim dla ciebie.',
      same: 'Twoja obecna waga to już waga docelowa.',
    },
  },

  labels: {
    kicker: 'Darmowy kalkulator',
    start: 'Data rozpoczęcia',
    due: 'Data docelowa',
    unit: 'Jednostka',
    optional: '(opcjonalnie)',
    resultTitle: 'Twój plan',
    trackTitle: 'Śledź to w aplikacji Postęp',
    templateLink: 'Szablon postanowienia: {name}',
    moreTitle: 'Więcej darmowych kalkulatorów',
    faqTitle: 'Pytania',
    noscript: 'Ten kalkulator wymaga JavaScriptu. Włącz go w przeglądarce, żeby zobaczyć swój plan.',
    per: { month: 'Miesięcznie', week: 'Tygodniowo', day: 'Dziennie' },
    timeLeft: 'Pozostało',
    dateOrder: 'Wybierz datę docelową późniejszą niż data rozpoczęcia.',
    number: 'Wpisz liczbę większą od zera.',
    counts: {
      pages: { one: '{n} strona', few: '{n} strony', many: '{n} stron', other: '{n} strony' },
      books: { one: '{n} książka', few: '{n} książki', many: '{n} książek', other: '{n} książki' },
      glasses: { one: '{n} szklanka', few: '{n} szklanki', many: '{n} szklanek', other: '{n} szklanki' },
    },
  },
};

export default content;
