// Slovak copy. Formal "vy", as Apple writes Slovak, kept across all four files.
// The app isn't translated into Slovak: it runs in English, so its name is
// Progress and its own buttons and screens are named in English, in Slovak
// quotation marks („Settings“, „Export Trackers“). iOS and macOS labels follow
// Apple's Slovak wording (plocha, zamknutá obrazovka, Nastavenia, Apple účet,
// Skratky). Terms: tracker, cieľová hodnota, termín, rýchle akcie, widget,
// predpoveď, obnovenie (reset). Typography: „…“ quotes, and no-break spaces after
// one-letter prepositions and conjunctions and inside numbers with units.
// Search terms: habit tracker, sledovanie cieľov, sledovanie návykov, sporiaci
// cieľ, splácanie dlhov, čitateľský cieľ, pitný režim, chudnutie.

import type { SiteContent } from './types';
import resolutions from './resolutions/sk';
import calculators from './calculators/sk';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progress: habit tracker a sledovanie cieľov pre iPhone a Mac',
      description: 'Sledujte úspory, dlhy, knihy, tréningy aj návyky. Dajte cieľu termín a Progress vám ukáže, koľko treba urobiť každý deň a kedy budete v cieli.',
    },
    heroBefore: 'Tracker cieľov, ktorý vám ukáže, ',
    heroAccent: 'kedy budete v cieli',
    heroAfter: '',
    intro: 'Dosiahnite ciele, ktoré ste si dali na tento rok. Progress sleduje čokoľvek, čo sa dá spočítať, od úspor a kníh po kilometre a tréningy, a na prvý pohľad ukáže, kam ste sa už dostali.',
    heroChips: { savings: 'Úspory', debt: 'Splácanie dlhov', reading: 'Čítanie', running: 'Beh', water: 'Pitný režim', weight: 'Hmotnosť', habits: 'Návyky' },
    forecastKicker: 'Predpovede a termíny',
    forecastTitle: 'Každý deň viete, či to stíhate',
    forecastBody: 'Dajte cieľu termín a Progress vypočíta, koľko musíte každý deň urobiť. Priebežne zapisujte pokroky a uvidíte, či ste v predstihu, alebo v sklze, a kedy budete hotoví.',
    forecastPoints: [
      { title: 'Predpovede cieľov', body: 'Uvidíte svoje tempo, či ste v predstihu, alebo v sklze, a deň, keď dosiahnete cieľovú hodnotu.' },
      { title: 'Termíny a denné tempo', body: 'Presne viete, koľko máte dnes urobiť, aby ste to stihli načas.' },
    ],
    trackTitle: 'Sledujte čokoľvek, čo sa dá spočítať',
    trackIntro: 'Peniaze, čas, vzdialenosť, hmotnosť, knihy, strany, poháre vody, kroky alebo jednotku, ktorú si sami pomenujete. Čo sa dá spočítať, to Progress dokáže sledovať.',
    trackItems: [
      { title: 'Úspory', body: 'Vytvoriť si finančnú rezervu alebo našetriť na dovolenku' },
      { title: 'Splácanie dlhov', body: 'Splatiť kreditnú kartu do dátumu, ktorý si zvolíte' },
      { title: 'Čítanie', body: 'Prečítať tento rok 24 kníh alebo čítať 20 strán denne' },
      { title: 'Beh a tréningy', body: 'Odbehnúť 800 kilometrov alebo cvičiť trikrát týždenne' },
      { title: 'Pitný režim', body: 'Vypiť 8 pohárov vody denne, každé ráno znova od začiatku' },
      { title: 'Hmotnosť', body: 'Schudnúť 7 kíl stálym tempom' },
      { title: 'Návyky a cvičenie', body: 'Pár hodín týždenne cvičiť na gitare alebo sa učiť jazyk' },
      { title: 'Čokoľvek iné', body: 'Počítať čiarky, predaje, odberateľov alebo hodiny učenia' },
    ],
    widgetsKicker: 'Widgety a rýchle akcie',
    widgetsTitle: 'Pokrok zapíšete jedným klepnutím',
    widgetsBody: 'Dajte si trackery na plochu alebo na zamknutú obrazovku a aktualizujte ich priamo vo widgete. V aplikácii potom rýchle akcie jedným klepnutím pripočítajú, odpočítajú alebo cieľ rovno splnia.',
    widgetsPoints: [
      'Widgety na plochu, zamknutú obrazovku aj plochu Macu',
      'Dve rýchle akcie pri každom trackeri, napríklad +1 kniha alebo +100 €',
      'Siri a Skratky aktualizujú tracker bez otvárania aplikácie',
    ],
    moreTitle: 'Všetko ostatné, čo potrebujete',
    more: [
      { title: 'Opakujúce sa ciele', body: 'Denné, týždenné, mesačné, štvrťročné alebo ročné ciele, ktoré samy začnú odznova.' },
      { title: 'Trendy a história', body: 'Grafy všetkých záznamov po dňoch, týždňoch, mesiacoch, rokoch alebo za celé obdobie.' },
      { title: 'Jednotky na mieru', body: 'Meny, čas, hmotnosť, vzdialenosť, knihy, strany, poháre, kroky alebo vaše vlastné.' },
      { title: 'Pripomienky', body: 'Jemné postrčenie k zápisu pokroku v dňoch, ktoré vám vyhovujú.' },
      { title: 'Podľa vášho vkusu', body: 'Kategórie, farby, motívy a ikony aplikácie.' },
      { title: 'iPhone, iPad a Mac', body: 'Trackery sa cez iCloud synchronizujú na všetkých vašich zariadeniach.' },
    ],
    faqTitle: 'Otázky',
    faq: [
      { q: 'Čo môžem v aplikácii Progress sledovať?', a: 'Čokoľvek, čo sa dá spočítať: našetrené alebo splatené peniaze, prečítané knihy alebo strany, nabehané kilometre, tréningy, poháre vody, hmotnosť, hodiny cvičenia alebo jednotku, ktorú si sami pomenujete. Každý tracker má aktuálnu a cieľovú hodnotu a môže mať termín, alebo sa môže každý deň, týždeň, mesiac, štvrťrok či rok obnovovať.' },
      { q: 'Ako fungujú predpovede cieľov?', a: 'Progress z vašich záznamov vypočíta, akým tempom v poslednom čase postupujete. Podľa toho ukáže, či ste v predstihu, alebo v sklze, a kedy dosiahnete cieľovú hodnotu, ak budete pokračovať rovnako. Keď cieľu dáte termín, uvidíte aj, koľko musíte každý deň urobiť, aby ste to stihli načas.' },
      { q: 'Funguje Progress aj na iPade a Macu?', a: 'Áno. Progress beží na iPhone a iPade so systémom iOS 17 alebo novším a na Macu so systémom macOS 14 Sonoma alebo novším. Trackery sa medzi zariadeniami synchronizujú cez iCloud.' },
      { q: 'V akých jazykoch je Progress k dispozícii?', a: 'V angličtine, nemčine, francúzštine, španielčine (pre Španielsko a Mexiko), brazílskej portugalčine, ruštine, japončine, kórejčine a zjednodušenej a tradičnej čínštine. Na zariadení nastavenom na slovenčinu sa aplikácia zobrazí po anglicky.' },
    ],
    ctaTitle: 'Začnite sledovať svoje ciele',
    ctaBody: 'Progress pre iPhone, iPad a Mac.',
  },

  features: {
    meta: {
      title: 'Funkcie: predpovede cieľov, widgety a ďalšie | Progress',
      description: 'Predpovede cieľov, termíny s denným tempom, grafy trendov, widgety, rýchle akcie, pripomienky a synchronizácia cez iCloud. To všetko Progress dokáže.',
    },
    h1: 'Všetko, čo Progress dokáže',
    intro: 'Progress sleduje čokoľvek, čo sa dá spočítať, a ukazuje, kam ste sa už dostali. Tu nájdete všetky funkcie, od predpovedí cieľov po widgety.',
    sections: [
      {
        title: 'Predpovede cieľov',
        body: 'Progress z vašich záznamov vypočíta tempo a ukáže, či ste v predstihu, alebo v sklze, a kedy dosiahnete cieľovú hodnotu.',
        points: ['Vaše aktuálne tempo za deň alebo za týždeň', 'O koľko dní ste v predstihu alebo v sklze', 'Dátum dokončenia, ktorý sa s každým záznamom aktualizuje'],
        screen: 'forecast',
      },
      {
        title: 'Termíny a denné tempo',
        body: 'Dajte cieľu termín a Progress vám presne ukáže, koľko musíte každý deň urobiť, aby ste to stihli načas.',
        points: ['Dátum začiatku a termín pre akýkoľvek cieľ', 'Denné tempo priamo v zozname trackerov', 'Posuňte termín a tempo sa prepočíta'],
        screen: 'due-date',
      },
      {
        title: 'Trendy a história',
        body: 'Na stránke trackera nájdete pokrok, trendy aj všetky záznamy pokope.',
        points: ['Grafy po dňoch, týždňoch, mesiacoch, rokoch alebo za celé obdobie', 'Všetky záznamy aj s poznámkami, pripravené na úpravy', 'Obnovenia vyznačené v grafe'],
        screen: 'debt',
      },
      {
        title: 'Rýchle akcie',
        body: 'Každý tracker má dve rýchle akcie, ktoré jedným klepnutím pripočítajú, odpočítajú alebo cieľ splnia, takže zápis zaberie pár sekúnd.',
        points: ['Pripočítajte alebo odpočítajte pevnú hodnotu, alebo zadajte vlastnú', 'Splňte cieľ jedným klepnutím', 'Na iPhone a iPade podržte prst na trackeri, na Macu naň kliknite pravým tlačidlom'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgety',
        body: 'Majte trackery na očiach na ploche, zamknutej obrazovke aj ploche Macu a zapisujte pokrok priamo vo widgete.',
        points: ['Indikátory priebehu alebo grafy pre jeden tracker aj pre viacero', 'Rýchle akcie priamo vo widgete', 'Widgety na zamknutej obrazovke, ktoré ukážu pokrok na prvý pohľad'],
        screen: 'widgets',
      },
      {
        title: 'Opakujúce sa ciele',
        body: 'Pri cieľoch, ktoré sa opakujú, môže tracker sám začať odznova a každé uplynulé obdobie si ponechá v histórii.',
        points: ['Denné, týždenné, mesačné, štvrťročné alebo ročné obnovenie', 'Vyberte si, ktorým dňom začína váš týždeň alebo mesiac', 'Uplynulé obdobia zostávajú v histórii'],
        screen: 'habits',
      },
    ],
    moreTitle: 'A to nie je všetko',
    more: [
      { title: 'Jednotky na mieru', body: 'Meny, čas, hmotnosť, vzdialenosť, knihy, strany, poháre, kroky alebo jednotka, ktorú si sami pomenujete.' },
      { title: 'Pripomienky', body: 'Jemné postrčenie k zápisu pokroku každý deň, každý týždeň alebo v dňoch, ktoré vám vyhovujú.' },
      { title: 'Siri a Skratky', body: 'Zvýšte, znížte alebo nastavte hodnotu trackera, prípadne zistite jeho stav, a to bez otvárania aplikácie.' },
      { title: 'Kategórie a archív', body: 'Roztrieďte trackery do kategórií a tie splnené archivujte.' },
      { title: 'Podľa vášho vkusu', body: 'Vyberte farby pre každý tracker, svetlý alebo tmavý motív a ikonu aplikácie.' },
      { title: 'iPhone, iPad a Mac', body: 'Trackery sa cez iCloud synchronizujú na všetkých vašich zariadeniach.' },
      { title: 'Zdieľajte svoj pokrok', body: 'Zdieľajte kartu s pokrokom ktoréhokoľvek trackera, pokojne aj s grafom.' },
      { title: 'Import a export', body: 'Uložte trackery do súboru a obnovte ich na ktoromkoľvek zariadení.' },
    ],
  },

  support: {
    meta: {
      title: 'Centrum pomoci Progress: ciele, widgety a synchronizácia',
      description: 'Odpovede na časté otázky o aplikácii Progress: pridávanie trackerov, termíny a predpovede, widgety, synchronizácia cez iCloud, nákupy a ako nás kontaktovať.',
    },
    h1: 'Centrum pomoci',
    intro: 'Odpovede na najčastejšie otázky o aplikácii Progress. Ak medzi nimi tú svoju nenájdete, napíšte nám a do niekoľkých dní sa vám ozveme.',
    jumpTo: 'Prejsť na',
    sections: [
      {
        id: 'getting-started',
        title: 'Začíname',
        faq: [
          { q: 'Ako pridám tracker?', a: 'Na karte „Progress“ klepnite na +. Zadajte názov trackera, jednotku, aktuálnu a cieľovú hodnotu. Môžete pridať aj termín, pravidelné obnovenie, rýchle akcie, kategóriu a farby.' },
          { q: 'Ako zapíšem pokrok?', a: 'Klepnutím otvorte tracker a pridajte záznam, ktorý jeho hodnotu zvýši, zníži alebo nastaví. Rýchlejšie to ide, keď na trackeri podržíte prst (na Macu naň kliknete pravým tlačidlom) a použijete jeho rýchle akcie, alebo keď použijete widget.' },
          { q: 'Môže cieľ počítať nadol namiesto nahor?', a: 'Áno. Nastavte cieľovú hodnotu nižšiu ako počiatočnú, ako pri hmotnosti, ktorú chcete zhodiť, alebo dlhu, ktorý zostáva splatiť, a Progress bude sledovať úbytok.' },
          { q: 'Ako roztriedim trackery do kategórií?', a: 'Upravte tracker a zvoľte kategóriu, alebo kategórie vytvorte v aplikácii v „Settings“. Aby bol zoznam prehľadný, archivujte trackery, ktoré ste splnili; v archíve zostanú aj s históriou.' },
          { q: 'Na akých zariadeniach Progress funguje?', a: 'Na iPhone a iPade so systémom iOS 17 alebo novším a na Macu so systémom macOS 14 Sonoma alebo novším.' },
        ],
      },
      {
        id: 'goals',
        title: 'Ciele, termíny a predpovede',
        faq: [
          { q: 'Ako nastavím termín?', a: 'Upravte tracker a v časti „Timeframe“ nastavte dátum začiatku („Start“) a termín („Due Date“). Progress potom ukáže, koľko musíte každý deň urobiť, aby ste to stihli načas.' },
          { q: 'Ako sa počíta denné tempo?', a: 'Progress vydelí to, čo vám zostáva do cieľovej hodnoty, počtom dní do termínu. Pri cieli, ktorý sa obnovuje, sa počítajú dni do najbližšieho obnovenia.' },
          { q: 'Prečo ešte nevidím predpoveď?', a: 'Predpoveď potrebuje cieľovú hodnotu a záznamy aspoň z troch rôznych dní, aby mohla vypočítať vaše tempo. Zapisujte ďalej a predpoveď sa objaví na stránke trackera.' },
          { q: 'Čo sa stane, keď sa tracker obnoví?', a: 'V deň obnovenia sa tracker vráti na počiatočnú hodnotu a začne ďalšie obdobie. Predchádzajúce obdobia zostanú v histórii, takže uvidíte, ako sa vám v každom z nich darilo.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgety a Skratky',
        faq: [
          { q: 'Ako pridám widget aplikácie Progress?', a: 'Podržte prst na prázdnom mieste na ploche, klepnite na „Upraviť“, potom na „Pridať widget“ a vyberte Progress. Ak chcete vybrať jeho trackery, podržte prst na widgete a zvoľte „Upraviť widget“. Apple postup popisuje pre [plochu a zamknutú obrazovku iPhonu](https://support.apple.com/sk-sk/118610) a pre [plochu Macu](https://support.apple.com/sk-sk/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Progress chýba v zozname widgetov', a: 'Po inštalácii aplikáciu Progress aspoň raz otvorte a potom zariadenie reštartujte.' },
          { q: 'Widget sa neaktualizuje', a: 'Reštartujte zariadenie a skontrolujte, či máte najnovšiu verziu aplikácie Progress aj systému iOS, iPadOS alebo macOS.' },
          { q: 'Môžem tracker aktualizovať pomocou Siri?', a: 'Áno. Progress pridáva do aplikácie Skratky akcie, ktoré zvýšia, znížia alebo nastavia hodnotu trackera a zistia jeho stav. Spúšťajte ich pomocou Siri, z plochy alebo vo vlastných skratkách.' },
        ],
      },
      {
        id: 'sync',
        title: 'Synchronizácia a vaše dáta',
        faq: [
          { q: 'Trackery sa medzi zariadeniami nesynchronizujú', a: 'Na každom zariadení skontrolujte, či ste prihlásení do rovnakého Apple účtu a či je Progress zapnutý v Nastaveniach > [vaše meno] > iCloud > Uložené v iCloude (na Macu v Systémových nastaveniach > [vaše meno] > iCloud). Uistite sa, že máte v iCloude dosť miesta, aktualizujte Progress aj systém a zariadenia reštartujte.' },
          { q: 'Môžem si trackery zálohovať?', a: 'Áno. V aplikácii otvorte „Settings“ a zvoľte „Export Trackers“, čím ich uložíte do súboru. Pomocou „Import Trackers“ ich potom obnovíte na ktoromkoľvek zariadení.' },
          { q: 'Ako vymažem všetky svoje dáta?', a: 'V aplikácii otvorte „Settings“ a zvoľte „Delete All Data“. Tým odstránite všetky trackery a záznamy a nedá sa to vrátiť späť, takže ak by ste ich mohli ešte potrebovať, najprv si exportujte zálohu.' },
          { q: 'Zhromažďuje Progress moje dáta?', a: 'Progress nezhromažďuje žiadne osobné údaje, podľa ktorých by vás bolo možné identifikovať. Trackery sa synchronizujú cez váš vlastný účet iCloud. Podrobnosti nájdete v [zásadách ochrany osobných údajov](/policies/) (v angličtine).' },
        ],
      },
      {
        id: 'purchases',
        title: 'Nákupy',
        faq: [
          { q: 'Ako obnovím nákup?', a: 'V aplikácii otvorte „Settings“ > „Progress Premium“ a klepnite na „Restore“. Uistite sa, že ste v App Store prihlásení Apple účtom, ktorým ste nákup uskutočnili.' },
          { q: 'Ako zruším predplatné?', a: 'Predplatné spravuje Apple. Na iPhone alebo iPade otvorte Nastavenia, klepnite na svoje meno a potom na Predplatné. Zrušte ho aspoň 24 hodín pred obnovením, aby vám nebolo účtované ďalšie obdobie.' },
          { q: 'Funguje Rodinné zdieľanie?', a: 'Áno. Rodinné zdieľanie je zapnuté pre všetky nákupy aj predplatné.' },
          { q: 'Ako získam peniaze späť?', a: 'Peniaze môže vrátiť len Apple, a to cez [reportaproblem.apple.com](https://reportaproblem.apple.com/). Ak vám niečo nefunguje, napíšte najprv nám a urobíme, čo môžeme, aby sme to napravili.' },
        ],
      },
    ],
    contactTitle: 'Potrebujete ďalšiu pomoc?',
    contactBody: 'S otázkami, hláseniami chýb alebo nápadmi píšte na support@shayesapps.com. Čítame každú správu a odpovedáme do niekoľkých dní.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Finančná rezerva',
    debt: 'Splatiť kreditku',
    books: 'Prečítané knihy',
    distance: 'Nabehané kilometre',
    water: 'Voda',
    weight: 'Hmotnosť',
    practice: 'Španielčina',
    booksProgress: '{value} / {target} books',
    glassesProgress: '{value} / {target} glasses',
    minutesProgress: '{value} / {target} minutes',
    perDay: '{amount}/day',
    onTrack: 'On track',
    daysAhead: '14 days ahead',
    due: 'Due {date}',
    paceByDue: '{pace} to finish by {date}.',
    finishAtPace: 'At your pace of {pace} you’ll finish {date}.',
    recentPace: 'Recent pace',
    scopes: ['Day', 'Week', 'Month', 'Year', 'All-Time'],
    listLabel: 'Ukážkové trackery v aplikácii Progress',
  },

  screenAlt: {
    list: 'Zoznam trackerov v aplikácii Progress s cieľmi pre sporenie, čítanie, beh a hmotnosť',
    forecast: 'Sporiaci cieľ v aplikácii Progress s predpoveďou a dátumom dokončenia',
    'due-date': 'Čitateľský cieľ s termínom a tempom potrebným na jeho splnenie načas',
    debt: 'Tracker splácania dlhu s grafom trendu a históriou',
    'quick-actions': 'Rýchle akcie pri trackeri v aplikácii Progress',
    widgets: 'Widgety aplikácie Progress na ploche iPhonu',
    habits: 'Denný tracker pitného režimu, ktorý každý deň začína odznova',
  },

  labels: {
    readMore: 'Všetky funkcie',
    lastUpdated: 'Naposledy aktualizované',
    version: 'Verzia',
  },
};

export default content;
