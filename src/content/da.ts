// Danish copy. Voice "du" and Apple's comma style, as on Apple's Danish pages.
// The app is in Danish and is called Fremskridt, as the app's strings and
// TRANSLATION_GLOSSARY.md name it: "appen Fremskridt" in running text, bare in
// titles that are only the name, on screen names (fanen Fremskridt) and in
// Fremskridt Premium. Its buttons and screens are named in the app's own Danish
// words (Indstillinger, Eksportér trackere, Gendan…), and a reset "starter
// forfra" (noun: genstart), never "nulstil"; iOS and macOS labels follow
// Apple's Danish wording (Indstillinger, Rediger, Tilføj widget, hjemmeskærm,
// låseskærm, Genveje, Familiedeling). Terms: tracker (trackere), mål/målværdi,
// deadline (the app's field: Frist), hurtige handlinger, widget, Hjælpecenter.
// Search terms: vanetracker, mål-app, nytårsforsætter, spare op, opsparing,
// gæld, læsemål, løb, vægttab.

import type { SiteContent } from './types';
import resolutions from './resolutions/da';
import calculators from './calculators/da';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Fremskridt: mål- og vanetracker til iPhone, iPad og Mac',
      description: 'Hold styr på opsparing, gæld, bøger, træning og vaner. Giv dit mål en deadline, så viser appen Fremskridt, hvor meget du skal nå hver dag, og hvornår du er i mål.',
    },
    heroBefore: 'Måltrackeren, der viser dig, ',
    heroAccent: 'hvilken dag du når i mål',
    heroAfter: '',
    intro: 'Nå de mål, du har sat dig for i år. Appen Fremskridt holder styr på alt, der kan tælles, fra opsparing og bøger til kilometer og træningspas, og viser dig på et øjeblik, hvor langt du er nået.',
    heroChips: { savings: 'Opsparing', debt: 'Gældsafvikling', reading: 'Læsning', running: 'Løb', water: 'Vand', weight: 'Vægt', habits: 'Vaner' },
    forecastKicker: 'Prognoser og deadlines',
    forecastTitle: 'Vid hver dag, om du er på rette spor',
    forecastBody: 'Giv et mål en deadline, så regner appen Fremskridt ud, hvor meget du skal nå hver dag. Registrer undervejs, og se, om du er foran eller bagud, og hvornår du er i mål.',
    forecastPoints: [
      { title: 'Målprognoser', body: 'Se dit tempo, om du er foran eller bagud, og hvilken dag du når din målværdi.' },
      { title: 'Deadlines og dagligt tempo', body: 'Vid præcis, hvor meget du skal nå i dag for at blive færdig til tiden.' },
    ],
    trackTitle: 'Hold styr på alt, der kan tælles',
    trackIntro: 'Penge, tid, distance, vægt, bøger, sider, glas vand, skridt eller en enhed, du selv navngiver. Kan du tælle det, kan appen Fremskridt holde styr på det.',
    trackItems: [
      { title: 'Opsparing', body: 'Byg en nødopsparing op, eller spar op til en rejse' },
      { title: 'Gældsafvikling', body: 'Betal dit kreditkort af inden en dato, du selv vælger' },
      { title: 'Læsning', body: 'Læs 24 bøger i år eller 20 sider om dagen' },
      { title: 'Løb og træning', body: 'Løb 800 kilometer, eller træn tre gange om ugen' },
      { title: 'Vand', body: 'Drik 8 glas om dagen, og start forfra hver morgen' },
      { title: 'Vægt', body: 'Tab 7 kilo i et roligt og stabilt tempo' },
      { title: 'Vaner og øvelse', body: 'Øv dig på guitar eller et sprog et par timer om ugen' },
      { title: 'Alt muligt andet', body: 'Tæl streger, salg, abonnenter eller studietimer' },
    ],
    widgetsKicker: 'Widgets og hurtige handlinger',
    widgetsTitle: 'Registrer fremskridt med ét tryk',
    widgetsBody: 'Læg dine trackere på hjemmeskærmen eller låseskærmen, og opdater dem direkte fra widgetten. I appen kan du med hurtige handlinger lægge til, trække fra eller fuldføre et mål med ét tryk.',
    widgetsPoints: [
      'Widgets til hjemmeskærmen, låseskærmen og skrivebordet på din Mac',
      'To hurtige handlinger på hver tracker, f.eks. +1 bog eller +500 kr.',
      'Siri og Genveje opdaterer en tracker, uden at du åbner appen',
    ],
    moreTitle: 'Alt det andet, du har brug for',
    more: [
      { title: 'Mål, der starter forfra', body: 'Daglige, ugentlige, månedlige, kvartalsvise eller årlige mål, der starter forfra af sig selv.' },
      { title: 'Tendenser og historik', body: 'Diagrammer over alle registreringer pr. dag, uge, måned, år eller hele perioden.' },
      { title: 'Enheder, der passer', body: 'Valutaer, tid, vægt, distance, bøger, sider, glas, skridt eller dine egne.' },
      { title: 'Påmindelser', body: 'Et lille skub til at registrere dine fremskridt på de dage, der passer dig.' },
      { title: 'Gør den til din egen', body: 'Kategorier, farver, temaer og appsymboler.' },
      { title: 'iPhone, iPad og Mac', body: 'Dine trackere holdes synkroniseret på alle dine enheder med iCloud.' },
    ],
    faqTitle: 'Spørgsmål',
    faq: [
      { q: 'Hvad kan jeg holde styr på med appen Fremskridt?', a: 'Alt, der kan tælles: penge, du har sparet op eller betalt af, læste bøger eller sider, løbne kilometer, træningspas, glas vand, vægt, øvetimer eller en enhed, du selv navngiver. Hver tracker har en aktuel værdi og en målværdi, og den kan have en deadline eller starte forfra hver dag, uge, måned, kvartal eller hvert år.' },
      { q: 'Hvordan fungerer målprognoser?', a: 'Appen Fremskridt beregner dit seneste tempo ud fra dine registreringer. Ud fra det viser appen, om du er foran eller bagud, og hvilken dag du når din målværdi, hvis du fortsætter. Giver du målet en deadline, viser appen også, hvor meget du skal nå hver dag for at blive færdig til tiden.' },
      { q: 'Fungerer appen Fremskridt på iPad og Mac?', a: 'Ja. Appen Fremskridt kører på iPhone og iPad med iOS 17 eller nyere og på Mac med macOS 14 Sonoma eller nyere, og dine trackere synkroniseres mellem dine enheder via iCloud.' },
      { q: 'Hvilke sprog findes appen Fremskridt på?', a: 'På 33 sprog: dansk, engelsk, arabisk, catalansk, filippinsk, finsk, fransk, græsk, hebraisk, hindi, indonesisk, italiensk, japansk, kinesisk (forenklet og traditionelt), koreansk, malajisk, nederlandsk, norsk, polsk, portugisisk, rumænsk, russisk, slovakisk, spansk, svensk, thai, tjekkisk, tyrkisk, tysk, ukrainsk, ungarsk og vietnamesisk.' },
    ],
    ctaTitle: 'Kom i gang med dine mål',
    ctaBody: 'Fremskridt til iPhone, iPad og Mac.',
  },

  features: {
    meta: {
      title: 'Funktioner: målprognoser, widgets og mere | Fremskridt',
      description: 'Målprognoser, deadlines med dagligt tempo, diagrammer, widgets, hurtige handlinger, påmindelser og synkronisering via iCloud. Her er alt, hvad appen Fremskridt kan.',
    },
    h1: 'Alt, hvad appen Fremskridt kan',
    intro: 'Appen Fremskridt holder styr på alt, der kan tælles, og viser, hvor langt du er nået. Her er alle funktionerne, fra målprognoser til widgets.',
    sections: [
      {
        title: 'Målprognoser',
        body: 'Appen Fremskridt beregner dit tempo ud fra dine registreringer og viser, om du er foran eller bagud, og hvilken dag du når din målværdi.',
        points: ['Dit seneste tempo pr. dag eller pr. uge', 'Hvor mange dage du er foran eller bagud', 'En forventet slutdato, der opdateres, hver gang du registrerer'],
        screen: 'forecast',
      },
      {
        title: 'Deadlines og dagligt tempo',
        body: 'Giv et mål en deadline, så viser appen Fremskridt præcis, hvor meget du skal nå hver dag for at blive færdig til tiden.',
        points: ['En startdato og en deadline for ethvert mål', 'Det daglige tempo direkte på din liste over trackere', 'Flyt datoen, så opdateres tempoet'],
        screen: 'due-date',
      },
      {
        title: 'Tendenser og historik',
        body: 'Trackerens side samler dine fremskridt, dine tendenser og alle registreringer ét sted.',
        points: ['Diagrammer pr. dag, uge, måned, år eller hele perioden', 'Alle registreringer med noter, klar til at blive redigeret', 'Hver genstart markeret i diagrammet'],
        screen: 'debt',
      },
      {
        title: 'Hurtige handlinger',
        body: 'Hver tracker har to hurtige handlinger, der lægger til, trækker fra eller fuldfører med ét tryk, så en registrering kun tager få sekunder.',
        points: ['Læg et fast beløb til, træk det fra, eller skriv et andet', 'Fuldfør et mål med ét tryk', 'Tryk og hold nede på en tracker på iPhone og iPad, eller højreklik på den på en Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgets',
        body: 'Se dine trackere på hjemmeskærmen, låseskærmen og skrivebordet på din Mac, og registrer fremskridt direkte fra widgetten.',
        points: ['Statuslinjer eller diagrammer for en eller flere trackere', 'Hurtige handlinger direkte i widgetten', 'Widgets på låseskærmen, der viser dine fremskridt på et øjeblik'],
        screen: 'widgets',
      },
      {
        title: 'Mål, der starter forfra',
        body: 'Til mål, der gentages, kan en tracker starte forfra af sig selv og gemme alle tidligere perioder i historikken.',
        points: ['Starter forfra hver dag, uge, måned, kvartal eller hvert år', 'Vælg, hvilken dag din uge eller måned starter', 'Tidligere perioder bliver i din historik'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Og der er mere',
    more: [
      { title: 'Enheder, der passer', body: 'Valutaer, tid, vægt, distance, bøger, sider, glas, skridt eller en enhed, du selv navngiver.' },
      { title: 'Påmindelser', body: 'Et lille skub til at registrere dine fremskridt hver dag, hver uge eller på de dage, der passer dig.' },
      { title: 'Siri og Genveje', body: 'Forøg, formindsk eller angiv værdien på en tracker, eller tjek dens fremskridt, uden at åbne appen.' },
      { title: 'Kategorier og arkiv', body: 'Saml trackere i kategorier, og arkiver dem, du er færdig med.' },
      { title: 'Gør den til din egen', body: 'Vælg farver til hver tracker, et lyst eller mørkt tema og et appsymbol.' },
      { title: 'iPhone, iPad og Mac', body: 'Dine trackere holdes synkroniseret på alle dine enheder med iCloud.' },
      { title: 'Del dine fremskridt', body: 'Del et kort med en trackers fremskridt, gerne med et diagram.' },
      { title: 'Import og eksport', body: 'Gem dine trackere i en fil, og hent dem tilbage på en hvilken som helst enhed.' },
    ],
  },

  support: {
    meta: {
      title: 'Hjælpecenter for Fremskridt: mål, widgets og synkronisering',
      description: 'Svar på almindelige spørgsmål om appen Fremskridt: trackere, deadlines og prognoser, widgets, synkronisering via iCloud, køb, og hvordan du kontakter os.',
    },
    h1: 'Hjælpecenter',
    intro: 'Svar på de mest almindelige spørgsmål om appen Fremskridt. Kan du ikke finde dit spørgsmål her, så skriv til os. Vi vender tilbage inden for et par dage.',
    jumpTo: 'Gå til',
    sections: [
      {
        id: 'getting-started',
        title: 'Kom godt i gang',
        faq: [
          { q: 'Hvordan tilføjer jeg en tracker?', a: 'Tryk på + på fanen Fremskridt. Giv trackeren et navn, en enhed, en aktuel værdi og en målværdi. Du kan også vælge en frist eller en genstart under Tidsramme og tilføje hurtige handlinger, en kategori og farver.' },
          { q: 'Hvordan registrerer jeg fremskridt?', a: 'Tryk på en tracker for at åbne den, og tilføj en registrering, der forøger, formindsker eller angiver værdien. Det går hurtigere, hvis du trykker og holder nede på en tracker (eller højreklikker på den på en Mac) og bruger dens hurtige handlinger, eller hvis du bruger en widget.' },
          { q: 'Kan et mål tælle ned i stedet for op?', a: 'Ja. Sæt målværdien lavere end startværdien, som når du vil tabe dig eller betale gæld af, så følger appen Fremskridt faldet.' },
          { q: 'Hvordan sorterer jeg trackere i kategorier?', a: 'Rediger en tracker, og vælg en kategori, eller opret kategorier under Indstillinger i appen. Vil du rydde op i listen, kan du arkivere de trackere, du er færdig med. De bliver i arkivet med deres historik.' },
          { q: 'Hvilke enheder kører appen Fremskridt på?', a: 'iPhone og iPad med iOS 17 eller nyere og Mac med macOS 14 Sonoma eller nyere.' },
        ],
      },
      {
        id: 'goals',
        title: 'Mål, deadlines og prognoser',
        faq: [
          { q: 'Hvordan indstiller jeg en deadline?', a: 'Rediger trackeren, vælg Frist under Tidsramme, og angiv en startdato og en deadline. Appen Fremskridt viser derefter, hvor meget du skal nå hver dag for at blive færdig til tiden.' },
          { q: 'Hvordan beregnes det daglige tempo?', a: 'Appen Fremskridt dividerer det, der mangler for at nå målværdien, med antallet af dage tilbage til deadlinen. For et mål, der starter forfra, bruger appen de dage, der er tilbage til næste genstart.' },
          { q: 'Hvorfor kan jeg ikke se en prognose endnu?', a: 'En prognose kræver en målværdi og registreringer på mindst tre forskellige dage, så dit tempo kan beregnes. Bliv ved med at registrere, så dukker den op på trackerens side.' },
          { q: 'Hvad sker der, når en tracker starter forfra?', a: 'På dagen for genstarten går trackeren tilbage til sin startværdi og begynder en ny periode. Tidligere perioder bliver i historikken, så du kan se, hvordan hver af dem gik.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgets og Genveje',
        faq: [
          { q: 'Hvordan tilføjer jeg en widget fra appen Fremskridt?', a: 'Tryk og hold nede på et tomt område på hjemmeskærmen, tryk på Rediger og derefter på Tilføj widget, og vælg Fremskridt. Hvis du vil vælge trackere, skal du trykke og holde nede på widgetten og vælge Rediger widget. Apple forklarer trinene for [hjemmeskærmen og låseskærmen på iPhone](https://support.apple.com/da-dk/118610) og for [skrivebordet på Mac](https://support.apple.com/da-dk/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Appen Fremskridt er ikke på listen over widgets', a: 'Åbn appen Fremskridt mindst én gang, efter du har installeret den, og genstart derefter din enhed.' },
          { q: 'Min widget opdateres ikke', a: 'Genstart din enhed, og sørg for, at du har den nyeste version af appen Fremskridt og af iOS, iPadOS eller macOS.' },
          { q: 'Kan jeg opdatere en tracker med Siri?', a: 'Ja. Appen Fremskridt tilføjer handlinger til appen Genveje. De kan forøge, formindske eller angive værdien på en tracker og tjekke dens fremskridt. Kør dem med Siri, fra hjemmeskærmen eller i dine egne genveje.' },
        ],
      },
      {
        id: 'sync',
        title: 'Synkronisering og dine data',
        faq: [
          { q: 'Mine trackere synkroniseres ikke mellem mine enheder', a: 'Tjek på hver enhed, at du er logget ind med den samme Apple-konto, og at appen Fremskridt er slået til under Indstillinger > [dit navn] > iCloud > Gemt i iCloud (på en Mac: Systemindstillinger > [dit navn] > iCloud). Sørg for, at du har nok iCloud-lagringsplads, opdater appen Fremskridt og din software, og genstart dine enheder.' },
          { q: 'Kan jeg sikkerhedskopiere mine trackere?', a: 'Ja. Vælg Eksportér trackere under Indstillinger i appen for at gemme dem i en fil, og Importér trackere for at hente dem tilbage på en hvilken som helst enhed.' },
          { q: 'Hvordan sletter jeg alle mine data?', a: 'Vælg Slet alle data under Indstillinger i appen. Det fjerner alle trackere og registreringer og kan ikke fortrydes, så eksporter en sikkerhedskopi først, hvis du måske vil bruge dem senere.' },
          { q: 'Indsamler appen Fremskridt mine data?', a: 'Appen Fremskridt indsamler ingen personhenførbare oplysninger. Dine trackere synkroniseres via din egen iCloud-konto. Læs [privatlivspolitikken](/policies/) (på engelsk) for at få flere oplysninger.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Køb',
        faq: [
          { q: 'Hvordan gendanner jeg et køb?', a: 'Gå til Indstillinger i appen, åbn Fremskridt Premium, og tryk på Gendan. Sørg for, at du er logget ind i App Store med den Apple-konto, du købte med.' },
          { q: 'Hvordan opsiger jeg et abonnement?', a: 'Apple administrerer abonnementer. Åbn Indstillinger på din iPhone eller iPad, tryk på dit navn og derefter på Abonnementer. Opsig mindst 24 timer før fornyelsen for at undgå den næste betaling.' },
          { q: 'Fungerer Familiedeling?', a: 'Ja. Familiedeling er slået til for alle køb og abonnementer.' },
          { q: 'Hvordan får jeg pengene tilbage?', a: 'Kun Apple kan give pengene tilbage, og det sker via [reportaproblem.apple.com](https://reportaproblem.apple.com/). Hvis noget ikke virker, så skriv til os først. Vi gør vores bedste for at løse det.' },
        ],
      },
    ],
    contactTitle: 'Har du stadig brug for hjælp?',
    contactBody: 'Send en mail til support@shayesapps.com med spørgsmål, fejlrapporter eller idéer. Vi læser alle beskeder og svarer inden for et par dage.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Nødopsparing',
    debt: 'Kreditkortgæld',
    books: 'Læste bøger',
    distance: 'Løbne kilometer',
    water: 'Vand',
    weight: 'Vægt',
    practice: 'Lære spansk',
    booksProgress: '{value} / {target} bøger',
    glassesProgress: '{value} / {target} glas',
    minutesProgress: '{value} / {target} minutter',
    perDay: '{amount}/dag',
    onTrack: 'I rute',
    daysAhead: '14 dage foran',
    due: 'Frist: {date}',
    paceByDue: 'For at blive færdig senest den {date} skal dit tempo være {pace}.',
    finishAtPace: 'Du er færdig den {date}, hvis du fortsætter med {pace}.',
    recentPace: 'Seneste tempo',
    scopes: ['Dag', 'Uge', 'Måned', 'År', 'Alt'],
    listLabel: 'Eksempler på trackere i appen Fremskridt',
  },

  screenAlt: {
    list: 'Listen over trackere i appen Fremskridt med mål for opsparing, læsning, løb og vægt',
    forecast: 'Et opsparingsmål i appen Fremskridt med prognose og forventet slutdato',
    'due-date': 'Et læsemål med deadline og det tempo, der skal til for at nå det til tiden',
    debt: 'En tracker til gældsafvikling med diagram og historik',
    'quick-actions': 'Hurtige handlinger på en tracker i appen Fremskridt',
    widgets: 'Widgets fra appen Fremskridt på hjemmeskærmen på en iPhone',
    habits: 'En daglig tracker til vand, der starter forfra hver dag',
  },

  labels: {
    readMore: 'Alle funktioner',
    lastUpdated: 'Senest opdateret',
    version: 'Version',
  },
};

export default content;
