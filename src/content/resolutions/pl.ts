// Postanowienia noworoczne, Polish. Informal "ty", as on the rest of the Polish
// site, with no gendered past tense. The app is Postęp ("aplikacja Postęp" in
// running text), and the Add Tracker card and the quoted labels and units are
// the Polish app's own strings („Książki”, „Strony”, „Szklanki”, „Treningi”,
// „Zaktualizuj wartość”). Search terms: postanowienia noworoczne, jak dotrzymać
// postanowień, cel oszczędnościowy, wyzwanie 52 tygodni, spłata długów,
// metoda kuli śnieżnej, cel czytelniczy, odchudzanie, tracker nawyków.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Postanowienia noworoczne {year}: tracker celów | Postęp',
      description: 'Zamień postanowienia na {year} rok w cele, które widać: wartość docelowa, termin i tempo. Szablony: oszczędzanie, czytanie, bieganie i więcej.',
    },
    name: 'Postanowienia noworoczne',
    h1: 'Tracker postanowień noworocznych, który motywuje przez cały rok',
    intro: 'Nadaj każdemu postanowieniu liczbę i datę. Aplikacja Postęp pokazuje, jak daleko już jesteś, ile robić każdego dnia i czy zdążysz do {date:12-31}.',
    whyTitle: 'Dlaczego postanowienia gasną i jak pomaga śledzenie postępów',
    whyBody: 'Większość postanowień nie kończy się decyzją, żeby odpuścić. Gasną po trochu, z każdym opuszczonym dniem, bo nic nie pokazuje, że zostajesz w tyle, dopóki nie wydaje się za późno na nadrabianie. Dzięki śledzeniu postępy masz przed oczami każdego dnia.',
    benefits: [
      { title: 'Liczba zamiast życzenia', body: '„Więcej czytać” zmienia się w 24 książki do {date:12-31}. Jasna wartość docelowa mówi dokładnie, kiedy cel jest osiągnięty.' },
      { title: 'Tempo na dziś', body: 'Aplikacja Postęp oblicza, ile musisz robić każdego dnia, żeby zdążyć na czas, i aktualizuje to przy każdym wpisie.' },
      { title: 'Zawsze na widoku', body: 'Widżety na ekranie początkowym i ekranie blokady trzymają postanowienia tam, gdzie widzisz je każdego dnia.' },
    ],
    templatesTitle: 'Szablony postanowień',
    templatesIntro: 'Zacznij od gotowego celu: z wartościami do wpisania w aplikacji Postęp i tym, czego wymaga każdy miesiąc, tydzień i dzień.',
    stepsTitle: 'Ustaw postanowienia w trzech krokach',
    steps: [
      { title: 'Wybierz od jednego do trzech postanowień', body: 'Mniej celów to więcej uwagi dla każdego z nich. Zacznij od tych, które w tym roku są dla ciebie najważniejsze.' },
      { title: 'Dodaj tracker dla każdego z nich', body: 'Nadaj mu wartość docelową i termin {date:12-31} albo dzienny lub tygodniowy cel, który sam zaczyna się od nowa.' },
      { title: 'Zapisuj postępy na bieżąco', body: 'Stuknij szybką akcję lub widżet za każdym razem, gdy zrobisz krok naprzód, i raz w tygodniu sprawdź swoje tempo.' },
    ],
    guideKicker: 'Poradnik',
    guideTitle: 'Jak dotrzymać postanowień noworocznych',
    guideBody: 'Osiem nawyków popartych badaniami, dzięki którym postanowienia przetrwają dłużej niż styczeń.',
    guideLink: 'Przeczytaj poradnik',
    faqTitle: 'Pytania',
    faq: [
      { q: 'Jak śledzić postanowienia noworoczne?', a: 'Dodaj w aplikacji Postęp tracker dla każdego postanowienia. Nadaj mu wartość docelową, np. 24 książki albo {money:5000}, i termin na koniec roku. Zapisuj postępy na bieżąco, a zobaczysz, jak daleko już jesteś i ile zostało do zrobienia każdego dnia.' },
      { q: 'Jakie postanowienie noworoczne jest dobre?', a: 'Takie, które da się zmierzyć. Zamiast „oszczędzać więcej” wybierz kwotę i datę. Duże badanie postanowień wykazało też, że lepiej sprawdzają się cele, by coś zacząć robić, niż by z czymś skończyć, więc „codziennie chodzić na spacer” wygrywa z „mniej siedzieć”.' },
      { q: 'Co, jeśli zostanę w tyle?', a: 'Nie przestawaj. Dzienne tempo aktualizuje się przy każdym wpisie, więc zawsze wiesz, czego trzeba, żeby nadrobić. Jeśli wartość docelowa przestała pasować do twojego roku, zmień ją albo przesuń termin. Mniejszy cel, który osiągniesz, jest lepszy niż duży, który porzucisz.' },
      { q: 'Czy mogę śledzić postanowienie, które powtarza się codziennie lub co tydzień?', a: 'Tak. Ustaw reset trackera na codzienny, cotygodniowy lub comiesięczny, np. 8 szklanek wody dziennie albo 3 treningi w tygodniu. Tracker sam zaczyna od nowa, a każdy miniony okres zostaje w jego historii.' },
      { q: 'Czy muszę zacząć {date:01-01}?', a: 'Nie. Tracker może wystartować dowolnego dnia, a jego tempo jest liczone z dni, które ci zostały. Start w połowie stycznia albo w marcu sprawdzi się równie dobrze.' },
    ],
    ctaTitle: 'Zacznij realizować postanowienia na {year} rok',
    ctaBody: 'Aplikacja Postęp na iPhone’a, iPada i Maca.',
  },

  guide: {
    meta: {
      title: 'Jak dotrzymać postanowień noworocznych w {year} | Postęp',
      description: 'Osiem popartych badaniami sposobów na to, by postanowienia noworoczne przetrwały styczeń: mierzalne cele, tempo, śledzenie postępów i powrót po potknięciu.',
    },
    name: 'Jak ich dotrzymać',
    h1: 'Jak dotrzymać postanowień noworocznych',
    intro: 'W jednym dużym badaniu 55% osób, które podjęły postanowienia noworoczne, rok później twierdziło, że ich dotrzymało. Te osiem nawyków pomoże ci znaleźć się w tej grupie.',
    sections: [
      {
        title: 'Podejmij mniej postanowień',
        body: ['Każde postanowienie konkuruje o ten sam czas i tę samą siłę woli. Wybierz od jednego do trzech, które w tym roku są dla ciebie najważniejsze, i poświęć im pełną uwagę. Kolejne możesz dodać, gdy pierwsze staną się nawykami.'],
      },
      {
        title: 'Zacznij coś, zamiast z czymś kończyć',
        body: ['W badaniu z udziałem ponad 1000 osób ci, których postanowienia dotyczyły rozpoczęcia czegoś, po roku częściej odnosili sukces niż ci, którzy próbowali z czymś skończyć: 59% wobec 47% ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). „Codziennie chodzić na spacer” działa lepiej niż „mniej siedzieć”.'],
      },
      {
        title: 'Zamień je w liczbę i datę',
        body: ['„Poprawić kondycję” to życzenie. „150 treningów do {date:12-31}” to cel, który możesz sprawdzić. Wartość docelowa mówi, gdzie jest meta, a data, w jakim tempie do niej zmierzać.'],
      },
      {
        title: 'Oblicz tempo',
        body: ['Podziel wartość docelową przez liczbę tygodni lub dni, które masz. Zaoszczędzenie {money:5000} w ciągu roku to około {money:96} tygodniowo, a przeczytanie 24 książek to około 20 stron dziennie. Liczbę na dzień lub tydzień o wiele łatwiej przełożyć na działanie niż liczbę na cały rok. Aplikacja Postęp liczy to za ciebie i aktualizuje przy każdym wpisie.'],
      },
      {
        title: 'Śledź postępy',
        body: ['Przegląd 138 badań wykazał, że osoby, które monitorowały swoje postępy, częściej osiągały cele, a efekt był silniejszy, gdy zapisywały postępy lub dzieliły się nimi z innymi ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Zapisuj każdy krok naprzód od razu, póki masz go świeżo w pamięci.'],
      },
      {
        title: 'Zaplanuj, kiedy i gdzie',
        body: ['Zdecyduj dokładnie, kiedy zaczniesz działać: „Po kolacji czytam przez 20 minut”. Przegląd 94 badań wykazał, że takie plany typu „jeśli–to” mają średni lub duży wpływ na osiąganie celów ([Gollwitzer i Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Pomaga też przypomnienie ustawione na tę porę.'],
      },
      {
        title: 'Miej je na widoku',
        body: ['Co z oczu, to z serca. Umieść trackery w widżecie na ekranie początkowym lub ekranie blokady, żeby widzieć swoje postępy za każdym razem, gdy bierzesz telefon do ręki.'],
      },
      {
        title: 'Licz się z potknięciami i zaplanuj powrót',
        body: ['Każdemu zdarza się opuścić dzień. Liczy się to, co robisz potem: staraj się nigdy nie opuścić dwóch dni z rzędu. Jeśli zostaniesz w tyle, tempo pokaże dokładnie, czego trzeba, żeby nadrobić. A jeśli cel przestał pasować do twojego życia, zmień wartość docelową albo datę, zamiast się poddawać.'],
      },
    ],
    templatesTitle: 'Zacznij od szablonu',
  },

  templates: {
    savings: {
      meta: {
        title: 'Cel oszczędnościowy: odłóż {money:5000} w {year} roku | Postęp',
        description: 'Szablon postanowienia: zaoszczędź {money:5000} w {year} roku, czyli około {money:96} tygodniowo. Zobacz plan, ustaw go w aplikacji Postęp i patrz, jak rosną oszczędności.',
      },
      name: 'Oszczędzanie',
      card: 'Odłóż {money:5000} do końca roku',
      h1: 'Zaoszczędź {money:5000} w {year} roku',
      intro: 'Cel oszczędnościowy to jedno z najłatwiejszych postanowień do śledzenia, bo każda wpłata to konkretna liczba. Oto jak go ustawić i czego wymaga każdy miesiąc, tydzień i dzień.',
      setup: 'Dodaj tracker w swojej walucie z wartością docelową {money:5000} i terminem {date:12-31}. Aplikacja Postęp pokaże wtedy, ile musisz odkładać każdego dnia, żeby osiągnąć cel, a dwie szybkie akcje zapiszą wpłatę jednym stuknięciem.',
      pace: [
        { label: 'Miesięcznie', value: '{money:417}' },
        { label: 'Tygodniowo', value: '{money:96}' },
        { label: 'Dziennie', value: '{money:14}' },
      ],
      paceNote: 'Zaczynasz później niż {date:01-01}? Aplikacja Postęp obliczy tempo z dni, które ci zostały.',
      tips: [
        { title: 'Najpierw zapłać sobie', body: 'Ustaw automatyczny przelew w dniu wypłaty i tego samego dnia zapisz go w aplikacji Postęp.' },
        { title: 'Zapisuj małe zwycięstwa', body: 'Pieniądze, które zostają w portfelu, bo odpuszczasz zakup pod wpływem impulsu, też się liczą. Przelej je na oszczędności i zapisz.' },
        { title: 'Nazwa, która przypomina o celu', body: 'Nazwij tracker tym, na co oszczędzasz, np. Poduszka finansowa albo Wakacje. Cel, który ma sens, łatwiej utrzymać.' },
      ],
      variant: { title: 'Wypróbuj wyzwanie 52 tygodni', body: 'Odłóż {money:1} w pierwszym tygodniu, {money:2} w drugim i tak dalej, aż do {money:52} w 52. tygodniu. Ustaw wartość docelową na sumę, czyli {money:1378}, i zapisuj kwotę każdego tygodnia, gdy ją odłożysz.' },
    },
    debt: {
      meta: {
        title: 'Spłata długów: spłać {money:6000} w {year} roku | Postęp',
        description: 'Szablon postanowienia: spłać {money:6000} długu w {year} roku, po {money:500} miesięcznie. Zapisuj każdą ratę i zobacz, kiedy uwolnisz się od długów.',
      },
      name: 'Spłata długów',
      card: 'Spłać {money:6000} długu w rok',
      h1: 'Spłać {money:6000} długu w {year} roku',
      intro: 'Patrzenie, jak saldo maleje, motywuje jak mało co. Śledź, ile masz już spłacone, a każda rata popchnie cię do przodu.',
      setup: 'Dodaj tracker, który liczy w górę od {money:0} do kwoty, którą chcesz spłacić, z terminem {date:12-31}, i zapisuj każdą wpłatę, gdy ją zrobisz. Wolisz patrzeć, jak saldo spada? Ustaw wartość początkową na kwotę zadłużenia, a wartość docelową na {money:0}.',
      pace: [
        { label: 'Miesięcznie', value: '{money:500}' },
        { label: 'Tygodniowo', value: '{money:115}' },
        { label: 'Dziennie', value: '{money:16}' },
      ],
      paceNote: 'Płacisz więcej niż minimum? Zapisuj też nadpłaty i patrz, jak data spłaty się przybliża.',
      tips: [
        { title: 'Wybierz metodę', body: 'Spłacaj najpierw najmniejsze saldo, żeby szybko widzieć efekty (metoda kuli śnieżnej), albo dług z najwyższym oprocentowaniem, żeby w sumie zapłacić mniej (metoda lawiny).' },
        { title: 'Jeden tracker na każdy dług', body: 'Śledź każdą kartę i każdy kredyt osobno i zgrupuj je w kategorii, żeby widzieć wszystkie razem.' },
        { title: 'Zapisuj raty w dniu wypłaty', body: 'Comiesięczne przypomnienie w dniu wypłaty pomaga utrzymać nawyk.' },
      ],
      variant: { title: 'Bez długów do konkretnej daty', body: 'Masz na myśli konkretną datę, np. przed przeprowadzką albo ślubem? Ustaw ją jako termin: aplikacja Postęp pokaże, ile musisz spłacać każdego dnia, żeby zdążyć.' },
    },
    reading: {
      meta: {
        title: 'Cel czytelniczy: przeczytaj 24 książki w {year} roku | Postęp',
        description: 'Szablon postanowienia: 24 książki w {year} roku, czyli dwie miesięcznie. Zapisuj każdą książkę, sprawdzaj tempo i wiedz, czy realizujesz swój cel czytelniczy.',
      },
      name: 'Czytanie książek',
      card: 'Przeczytaj 24 książki w tym roku',
      h1: 'Przeczytaj 24 książki w {year} roku',
      intro: 'Dwie książki miesięcznie to 24 do końca roku. Zapisuj każdą przeczytaną książkę i sprawdzaj, czy wyprzedzasz swój cel czytelniczy, czy musisz przyspieszyć.',
      setup: 'Dodaj tracker z jednostką „Książki”, wartością docelową 24 i terminem {date:12-31}. Stuknij szybką akcję za każdym razem, gdy skończysz książkę. Wolisz liczyć strony? Wybierz jednostkę „Strony”.',
      pace: [
        { label: 'Miesięcznie', value: '2 książki' },
        { label: 'Tygodniowo', value: 'Około 140 stron' },
        { label: 'Dziennie', value: 'Około 20 stron' },
      ],
      paceNote: 'Liczba stron zakłada książki o objętości około 300 stron.',
      tips: [
        { title: 'Czytaj codziennie o tej samej porze', body: 'Dziesięć stron do porannej kawy albo przed snem to książka w miesiąc.' },
        { title: 'Miej następną książkę pod ręką', body: 'Wybierz kolejną lekturę, zanim skończysz obecną, żeby nie było przerwy między książkami.' },
        { title: 'Audiobooki też się liczą', body: 'Słuchanie się liczy. Tak samo krótka książka, która pomaga wrócić do nawyku.' },
      ],
      variant: { title: 'Zrób z tego codzienny nawyk', body: 'Wybierz jednostkę „Strony”, ustaw wartość docelową 20 i codzienny reset trackera. Każdego ranka zacznie od nowa.' },
    },
    running: {
      meta: {
        title: 'Cel biegowy: {distance:1000} w {year} roku | Postęp',
        description: 'Szablon postanowienia: {distance:1000} w {year} roku, czyli około {distance:19.2} tygodniowo. Zapisuj każdy bieg, sprawdzaj tempo i wiedz, kiedy dotrzesz do mety.',
      },
      name: 'Bieganie',
      card: 'Przebiegnij {distance:1000} w rok',
      h1: 'Przebiegnij {distance:1000} w {year} roku',
      intro: '{distance:1000} w rok to sporo. W rozbiciu wychodzi około {distance:19.2} tygodniowo, czyli trzy lub cztery spokojne biegi. Oto jak to śledzić.',
      setup: 'Dodaj tracker dystansu z wartością docelową {distance:1000} i terminem {date:12-31}. Zapisuj każdy bieg szybką akcją dla swojego typowego dystansu albo wpisz dokładną liczbę.',
      pace: [
        { label: 'Miesięcznie', value: '{distance:83.3}' },
        { label: 'Tygodniowo', value: '{distance:19.2}' },
        { label: 'Dziennie', value: '{distance:2.7}' },
      ],
      paceNote: 'Mało kto biega codziennie, więc patrz na liczbę tygodniową, a prognoza powie ci, czy idziesz zgodnie z planem.',
      tips: [
        { title: 'Zwiększaj dystans stopniowo', body: 'Wielu trenerów radzi, żeby za jednym razem zwiększać tygodniowy dystans o nie więcej niż około 10%.' },
        { title: 'Zdecyduj, co się liczy', body: 'Spacery, wędrówki i bieganie na bieżni mogą się liczyć do celu dystansowego. Ustal z góry, co wliczasz.' },
        { title: 'Zaplanuj słabsze tygodnie', body: 'Urlopy i przeziębienia się zdarzają. Trochę więcej w dobre tygodnie daje zapas, gdy potrzebujesz przerwy.' },
      ],
      variant: { title: 'Licz biegi zamiast dystansu', body: 'Dopiero zaczynasz? Licz biegi, nie kilometry: wybierz jednostkę „Treningi” z wartością docelową 150, czyli około trzech biegów w tygodniu.' },
    },
    water: {
      meta: {
        title: 'Aplikacja do picia wody: 8 szklanek dziennie | Postęp',
        description: 'Szablon postanowienia: pij 8 szklanek wody dziennie z trackerem, który co rano zaczyna od zera. Zapisuj każdą szklankę jednym stuknięciem w widżecie lub aplikacji.',
      },
      name: 'Picie wody',
      card: '8 szklanek dziennie, każdego dnia',
      h1: 'Pij 8 szklanek wody dziennie',
      intro: 'Picie większej ilości wody to postanowienie, które możesz realizować każdego dnia od nowa. Tracker, który resetuje się co rano, daje ci świeży cel, a jedno stuknięcie zapisuje każdą szklankę.',
      setup: 'Dodaj tracker z jednostką „Szklanki” i wartością docelową 8, a potem ustaw codzienny reset. Dzięki szybkim akcjom dla jednej i dwóch szklanek oraz widżetowi na ekranie początkowym zapis to jedno stuknięcie.',
      pace: [
        { label: 'Dziennie', value: '8 szklanek' },
        { label: 'Tygodniowo', value: '56 szklanek' },
        { label: 'W roku', value: '{n:2920} szklanek' },
      ],
      paceNote: 'Osiem szklanek to popularny cel, a nie reguła. To, ile potrzebujesz, zależy od ciebie, więc wybierz liczbę, która ci odpowiada.',
      tips: [
        { title: 'Trzymaj butelkę na widoku', body: 'Pełna butelka na biurku to najprostsze przypomnienie, jakie istnieje.' },
        { title: 'Połącz to z tym, co już robisz', body: 'Szklanka po przebudzeniu, jedna do każdego posiłku i jedna po powrocie do domu to już większość drogi.' },
        { title: 'Ustaw przypomnienie', body: 'Popołudniowe przypomnienie ratuje dni, w które zapominasz.' },
      ],
      variant: { title: 'Licz butelki zamiast szklanek', body: 'Pijesz z butelki? Nazwij własną jednostkę, np. Butelki, i ustaw wartość docelową na liczbę butelek, którą chcesz wypić każdego dnia.' },
    },
    weight: {
      meta: {
        title: 'Tracker wagi: schudnij {weight:15|7} w pół roku | Postęp',
        description: 'Szablon postanowienia: schudnij {weight:15|7} do {date:06-30} w równym tempie. Zapisuj wagę i sprawdzaj, czy jesteś na dobrej drodze do celu.',
      },
      name: 'Odchudzanie',
      card: 'Schudnij {weight:15|7} w sześć miesięcy',
      h1: 'Schudnij {weight:15|7} w sześć miesięcy',
      intro: 'Cel wagowy sprawdza się najlepiej w równym tempie. Zapisuj wagę raz w tygodniu: aplikacja Postęp pokaże, jak daleko już jesteś i czy zdążysz do wyznaczonej daty.',
      setup: 'Ustaw wartość początkową na dzisiejszą wagę, a wartość docelową na wagę, którą chcesz osiągnąć. Wartość docelowa jest niższa, więc tracker odlicza w dół. Ustaw termin {date:06-30} i zapisuj każde ważenie przyciskiem „Zaktualizuj wartość”.',
      pace: [
        { label: 'W sześć miesięcy', value: '{weight:15|7}' },
        { label: 'Miesięcznie', value: '{weight:2.5|1.2}' },
        { label: 'Tygodniowo', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Służby zdrowia, takie jak brytyjska NHS i amerykańskie CDC, zalecają stopniowe tempo od 0,5 do 1 kg tygodniowo. Porozmawiaj z lekarzem o celu odpowiednim dla ciebie.',
      tips: [
        { title: 'Waż się w ten sam dzień tygodnia', body: 'Waga zmienia się z dnia na dzień. Jedno ważenie w tygodniu, o tej samej porze dnia, pokazuje prawdziwy trend.' },
        { title: 'Patrz na trend, nie na jeden dzień', body: 'Wykres na stronie trackera pokazuje kierunek, w którym zmierzasz, a to liczy się bardziej niż pojedynczy wpis.' },
        { title: 'Śledź też nawyki', body: 'Dodaj trackery dla tego, co prowadzi cię do celu, np. liczby treningów w tygodniu albo kroków dziennie.' },
      ],
      variant: { title: 'Śledź raczej to, co robisz', body: 'Jeśli waga cię nie motywuje, śledź nawyki: treningi w tygodniu, kroki dziennie albo domowe posiłki w tygodniu, każdy z własnym resetem.' },
    },
    habits: {
      meta: {
        title: 'Tracker nawyków: ćwicz 3 razy w tygodniu w {year} | Postęp',
        description: 'Szablon postanowienia: trenuj trzy razy w tygodniu z trackerem, który co tydzień zaczyna od nowa. Sprawdzi się przy każdym nawyku, od medytacji po grę na pianinie.',
      },
      name: 'Nowy nawyk',
      card: 'Ćwicz trzy razy w tygodniu',
      h1: 'Ćwicz trzy razy w tygodniu',
      intro: 'Nawyki buduje się tydzień po tygodniu. Tracker, który resetuje się co tydzień, daje ci mały, jasny cel, a jego historia pokazuje każdy tydzień, w którym ten cel osiągasz.',
      setup: 'Dodaj tracker z jednostką „Treningi” i wartością docelową 3, a potem ustaw cotygodniowy reset. Szybka akcja, która dodaje jeden, sprawia, że zapis treningu to jedno stuknięcie.',
      pace: [
        { label: 'Tygodniowo', value: '3 treningi' },
        { label: 'Miesięcznie', value: 'Około 13 treningów' },
        { label: 'W roku', value: '156 treningów' },
      ],
      paceNote: 'Wynik każdego tygodnia zostaje w historii trackera, więc możesz przejrzeć wszystkie tygodnie z całego roku.',
      tips: [
        { title: 'Zacznij od mniej, niż myślisz', body: 'Dwa treningi w tygodniu, których nigdy nie opuszczasz, są lepsze niż pięć, których nie dasz rady utrzymać. Podnieś wartość docelową, gdy zacznie być łatwo.' },
        { title: 'Wpisz to do kalendarza', body: 'Wybierz dni i godzinę i ustaw na nie przypomnienie.' },
        { title: 'Nigdy nie opuszczaj dwa razy', body: 'Jeden opuszczony trening to drobiazg. Zrób następny, a nawyk pozostanie na dobrej drodze.' },
      ],
      variant: { title: 'Każdy nawyk działa tak samo', body: 'Ćwicz grę na instrumencie 150 minut w tygodniu, medytuj 10 minut dziennie albo ucz się języka 5 dni w tygodniu. Wybierz jednostkę, wartość docelową i to, jak często tracker się resetuje.' },
    },
  },

  labels: {
    kicker: 'Szablon postanowienia',
    setupTitle: 'Ustaw to w aplikacji Postęp',
    paceTitle: 'Czego to wymaga',
    tipsTitle: 'Jak wytrwać',
    moreTitle: 'Więcej szablonów postanowień',
    guideLink: 'Jak dotrzymać postanowień',
  },

  app: {
    addTracker: 'Dodaj tracker',
    name: 'Nazwa',
    unit: 'Jednostka',
    initialValue: 'Wartość początkowa',
    targetValue: 'Wartość docelowa',
    dueDate: 'Termin',
    start: 'Początek',
    resets: 'Reset',
    daily: 'Codziennie',
    weekly: 'Co tydzień',
    quickActions: 'Szybkie akcje',
    addAmount: 'Dodaj: {amount}',
    units: { books: 'Książki', glasses: 'Szklanki', workouts: 'Treningi', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Oszczędności', debt: 'Spłacony dług', books: 'Przeczytane książki', water: 'Woda', workouts: 'Treningi' },
  },
};

export default content;
