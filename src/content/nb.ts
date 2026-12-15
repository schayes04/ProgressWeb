// Norwegian Bokmål copy. Voice ("du") as in Apple's Norwegian marketing. The
// app's name, its labels and its terms follow the app's Norwegian translation
// and its TRANSLATION_GLOSSARY.md: the app is Fremgang («appen Fremgang» in
// running text), Fremgang Premium, tracker (en tracker, trackeren, trackere,
// trackerne), målverdi, frist (due date), tempo, tilbakestilles (never
// nullstilles), hurtighandlinger, widgeter, Hjelpesenter. The ordinary noun
// for progress is «fremdrift», as in the app, so it stays apart from the
// name. App and iOS labels are written as the screens show them, unquoted as
// in Apple's Norwegian help (Innstillinger, Eksporter trackere, Legg til
// widget, Hjem-skjermen, Låst skjerm, Apple-konto, Snarveier).
// Search terms: habit tracker, mål, vaner, sparemål, nyttårsforsetter, buffer.

import type { SiteContent } from './types';
import resolutions from './resolutions/nb';
import calculators from './calculators/nb';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Fremgang: følg målene og vanene dine på iPhone, iPad og Mac',
      description: 'Følg sparing, gjeld, bøker, trening og vaner. Gi målet en frist, så viser appen Fremgang hvor mye du må gjøre hver dag, og når du er i mål.',
    },
    heroBefore: 'Følg målene dine og se ',
    heroAccent: 'hvilken dag du når dem',
    heroAfter: '',
    intro: 'Nå målene du har satt deg for i år. Appen Fremgang følger alt som kan telles, fra sparing og bøker til kilometer og treningsøkter, og viser deg med ett blikk hvor langt du har kommet.',
    heroChips: { savings: 'Sparing', debt: 'Nedbetale gjeld', reading: 'Lesing', running: 'Løping', water: 'Vann', weight: 'Vekt', habits: 'Vaner' },
    forecastKicker: 'Prognoser og frister',
    forecastTitle: 'Vit hver dag om du er i rute',
    forecastBody: 'Gi et mål en frist, så regner appen Fremgang ut hvor mye du må gjøre hver dag. Logg underveis og se om du ligger foran eller bak skjema, og når du blir ferdig.',
    forecastPoints: [
      { title: 'Målprognoser', body: 'Se tempoet ditt, om du ligger foran eller bak skjema, og hvilken dag du når målverdien.' },
      { title: 'Frister og tempo per dag', body: 'Vit nøyaktig hvor mye du må gjøre i dag for å bli ferdig i tide.' },
    ],
    trackTitle: 'Følg alt som kan telles',
    trackIntro: 'Penger, tid, distanse, vekt, bøker, sider, glass vann, skritt eller en enhet du gir navn selv. Kan du telle det, kan appen Fremgang følge det.',
    trackItems: [
      { title: 'Sparing', body: 'Bygg opp en buffer eller spar til en reise' },
      { title: 'Nedbetale gjeld', body: 'Betal ned kredittkortet innen en dato du velger' },
      { title: 'Lesing', body: 'Les 24 bøker i år, eller 20 sider om dagen' },
      { title: 'Løping og trening', body: 'Løp 800 kilometer, eller tren tre ganger i uken' },
      { title: 'Vann', body: 'Drikk 8 glass om dagen, fra null hver morgen' },
      { title: 'Vekt', body: 'Gå ned 7 kilo i et jevnt tempo' },
      { title: 'Vaner og øving', body: 'Øv på gitar eller et språk noen timer i uken' },
      { title: 'Alt annet', body: 'Tell streker, salg, abonnenter eller studietimer' },
    ],
    widgetsKicker: 'Widgeter og hurtighandlinger',
    widgetsTitle: 'Logg fremdriften med ett trykk',
    widgetsBody: 'Legg trackerne dine på Hjem-skjermen eller Låst skjerm, og oppdater dem rett fra widgeten. I appen legger hurtighandlinger til, trekker fra eller fullfører med ett enkelt trykk.',
    widgetsPoints: [
      'Widgeter for Hjem-skjermen, Låst skjerm og skrivebordet på Mac',
      'To hurtighandlinger på hver tracker, for eksempel +1 bok eller +500 kr',
      'Siri og Snarveier oppdaterer en tracker uten at du åpner appen',
    ],
    moreTitle: 'Alt annet du trenger',
    more: [
      { title: 'Mål som starter på nytt', body: 'Mål per dag, uke, måned, kvartal eller år som tilbakestilles av seg selv.' },
      { title: 'Trender og historikk', body: 'Diagrammer over alle registreringer per dag, uke, måned, år eller totalt.' },
      { title: 'Enheter som passer', body: 'Valutaer, tid, vekt, distanse, bøker, sider, glass, skritt eller dine egne.' },
      { title: 'Påminnelser', body: 'Et lite dytt om å logge fremdriften de dagene som passer deg.' },
      { title: 'Gjør den til din egen', body: 'Kategorier, farger, temaer og appsymboler.' },
      { title: 'iPhone, iPad og Mac', body: 'Trackerne dine holdes synkronisert på alle enhetene dine med iCloud.' },
    ],
    faqTitle: 'Spørsmål',
    faq: [
      { q: 'Hva kan jeg følge med appen Fremgang?', a: 'Alt som kan telles: penger du har spart eller betalt ned, bøker eller sider du har lest, kilometer du har løpt, treningsøkter, glass vann, vekt, øvingstimer eller en enhet du gir navn selv. Hver tracker har en nåværende verdi og en målverdi, og den kan ha en frist eller tilbakestilles hver dag, uke, måned, kvartal eller år.' },
      { q: 'Hvordan fungerer målprognosene?', a: 'Appen Fremgang regner ut det siste tempoet ditt ut fra det du logger. Ut fra det viser appen om du ligger foran eller bak skjema, og hvilken dag du når målverdien hvis du fortsetter slik. Gir du målet en frist, ser du også hvor mye du må gjøre hver dag for å bli ferdig i tide.' },
      { q: 'Fungerer appen Fremgang på iPad og Mac?', a: 'Ja. Appen fungerer på iPhone og iPad med iOS 17 eller nyere og på Mac med macOS 14 Sonoma eller nyere, og trackerne dine synkroniseres mellom enhetene via iCloud.' },
      { q: 'Hvilke språk finnes appen Fremgang på?', a: 'På 33 språk: norsk, engelsk, arabisk, dansk, filipino, finsk, fransk, gresk, hebraisk, hindi, indonesisk, italiensk, japansk, katalansk, kinesisk (forenklet og tradisjonell), koreansk, malayisk, nederlandsk, polsk, portugisisk, rumensk, russisk, slovakisk, spansk, svensk, thai, tsjekkisk, tyrkisk, tysk, ukrainsk, ungarsk og vietnamesisk.' },
    ],
    ctaTitle: 'Begynn å følge målene dine',
    ctaBody: 'Appen Fremgang for iPhone, iPad og Mac.',
  },

  features: {
    meta: {
      title: 'Funksjoner: målprognoser, widgeter og mer | Fremgang',
      description: 'Målprognoser, frister med tempo per dag, trenddiagrammer, widgeter, hurtighandlinger, påminnelser og synkronisering med iCloud. Her er alt appen Fremgang kan gjøre.',
    },
    h1: 'Alt appen Fremgang kan gjøre',
    intro: 'Appen Fremgang følger alt som kan telles, og viser hvor langt du har kommet. Her er alle funksjonene, fra målprognoser til widgeter.',
    sections: [
      {
        title: 'Målprognoser',
        body: 'Appen regner ut tempoet ditt ut fra det du logger, og viser deretter om du ligger foran eller bak skjema, og hvilken dag du når målverdien.',
        points: ['Det siste tempoet ditt, per dag eller per uke', 'Hvor mange dager foran eller bak skjema du ligger', 'Dagen du blir ferdig, oppdatert hver gang du logger'],
        screen: 'forecast',
      },
      {
        title: 'Frister og tempo per dag',
        body: 'Gi et mål en frist, så viser appen nøyaktig hvor mye du må gjøre hver dag for å bli ferdig i tide.',
        points: ['En startdato og en frist for alle mål', 'Tempoet per dag rett i listen over trackere', 'Flytt datoen, så oppdateres tempoet'],
        screen: 'due-date',
      },
      {
        title: 'Trender og historikk',
        body: 'Trackerens side samler fremdriften din, trendene dine og alle registreringene på ett sted.',
        points: ['Diagrammer per dag, uke, måned, år eller totalt', 'Alle registreringer med notater, klare til å redigeres', 'Tilbakestillinger markert i diagrammet'],
        screen: 'debt',
      },
      {
        title: 'Hurtighandlinger',
        body: 'Hver tracker har to hurtighandlinger som legger til, trekker fra eller fullfører med ett trykk, så det tar bare sekunder å logge.',
        points: ['Legg til eller trekk fra en fast verdi, eller skriv inn en egen', 'Fullfør et mål med ett trykk', 'Trykk og hold på en tracker på iPhone og iPad, eller høyreklikk på den på Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgeter',
        body: 'Se trackerne dine på Hjem-skjermen, Låst skjerm og skrivebordet på Mac, og logg fremdriften rett fra widgeten.',
        points: ['Fremdriftslinjer eller diagrammer for én eller flere trackere', 'Hurtighandlinger rett i widgeten', 'Widgeter på Låst skjerm som viser fremdriften med ett blikk'],
        screen: 'widgets',
      },
      {
        title: 'Mål som starter på nytt',
        body: 'For mål som gjentas, kan en tracker tilbakestilles av seg selv og ta vare på hver tidligere periode i historikken.',
        points: ['Tilbakestilling hver dag, uke, måned, kvartal eller år', 'Velg hvilken dag uken eller måneden starter', 'Tidligere perioder blir liggende i historikken'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Og det er mer',
    more: [
      { title: 'Enheter som passer', body: 'Valutaer, tid, vekt, distanse, bøker, sider, glass, skritt eller en enhet du gir navn selv.' },
      { title: 'Påminnelser', body: 'Et lite dytt om å logge fremdriften hver dag, hver uke eller de dagene som passer deg.' },
      { title: 'Siri og Snarveier', body: 'Øk, reduser eller angi verdien til en tracker, eller sjekk fremdriften, uten å åpne appen.' },
      { title: 'Kategorier og arkiv', body: 'Del trackerne inn i kategorier, og arkiver dem du er ferdig med.' },
      { title: 'Gjør den til din egen', body: 'Velg farger for hver tracker, et lyst eller mørkt tema og et appsymbol.' },
      { title: 'iPhone, iPad og Mac', body: 'Trackerne dine holdes synkronisert på alle enhetene dine med iCloud.' },
      { title: 'Del fremdriften din', body: 'Del et kort med fremdriften til en hvilken som helst tracker, med diagram om du vil.' },
      { title: 'Import og eksport', body: 'Lagre trackerne dine i en fil, og hent dem tilbake på hvilken som helst enhet.' },
    ],
  },

  support: {
    meta: {
      title: 'Hjelpesenter for appen Fremgang: mål, widgeter og synk',
      description: 'Svar på vanlige spørsmål om appen Fremgang: legge til trackere, frister og prognoser, widgeter, iCloud-synkronisering, kjøp og hvordan du kontakter oss.',
    },
    h1: 'Hjelpesenter',
    intro: 'Svar på de vanligste spørsmålene om appen Fremgang. Finner du ikke spørsmålet ditt her, kan du skrive til oss, så svarer vi i løpet av noen dager.',
    jumpTo: 'Gå til',
    sections: [
      {
        id: 'getting-started',
        title: 'Kom i gang',
        faq: [
          { q: 'Hvordan legger jeg til en tracker?', a: 'Trykk på + i fanen Fremgang. Gi trackeren et navn, en enhet, en nåværende verdi og en målverdi. Du kan også legge til en frist, en plan for tilbakestilling, hurtighandlinger, en kategori og farger.' },
          { q: 'Hvordan logger jeg fremdrift?', a: 'Trykk på en tracker for å åpne den, og legg til en registrering som øker, reduserer eller angir verdien. Det går raskere hvis du trykker og holder på en tracker (eller høyreklikker på den på Mac) og bruker hurtighandlingene, eller hvis du bruker en widget.' },
          { q: 'Kan et mål telle nedover i stedet for oppover?', a: 'Ja. Sett målverdien lavere enn startverdien, for eksempel når du vil gå ned i vekt eller betale ned gjeld, så følger appen Fremgang nedgangen.' },
          { q: 'Hvordan sorterer jeg trackere i kategorier?', a: 'Rediger en tracker og velg en kategori, eller opprett kategorier under Innstillinger i appen. Arkiver trackere du er ferdig med, for å holde listen ryddig; de blir liggende i arkivet med historikken sin.' },
          { q: 'Hvilke enheter fungerer appen Fremgang på?', a: 'iPhone og iPad med iOS 17 eller nyere, og Mac med macOS 14 Sonoma eller nyere.' },
        ],
      },
      {
        id: 'goals',
        title: 'Mål, frister og prognoser',
        faq: [
          { q: 'Hvordan setter jeg en frist?', a: 'Rediger trackeren, og velg en startdato og en frist under Tidsramme. Appen Fremgang viser deretter hvor mye du må gjøre hver dag for å bli ferdig i tide.' },
          { q: 'Hvordan regnes tempoet per dag ut?', a: 'Appen Fremgang deler det som gjenstår til målverdien, på antall dager som er igjen til fristen. For et mål som tilbakestilles, brukes dagene som er igjen til neste tilbakestilling.' },
          { q: 'Hvorfor ser jeg ingen prognose ennå?', a: 'En prognose trenger en målverdi og registreringer på minst tre forskjellige dager for å kunne regne ut tempoet ditt. Fortsett å logge, så dukker den opp på trackerens side.' },
          { q: 'Hva skjer når en tracker tilbakestilles?', a: 'På tilbakestillingsdagen går trackeren tilbake til startverdien og begynner en ny periode. Tidligere perioder blir liggende i historikken, så du kan se hvordan hver av dem gikk.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgeter og Snarveier',
        faq: [
          { q: 'Hvordan legger jeg til en widget for appen Fremgang?', a: 'Trykk og hold på et tomt område på Hjem-skjermen, trykk på Rediger og deretter på Legg til widget, og velg Fremgang. For å velge hvilke trackere som vises, trykker og holder du på widgeten og velger Rediger widget. Apple forklarer fremgangsmåten for [Hjem-skjermen og Låst skjerm på iPhone](https://support.apple.com/no-no/118610) og for [skrivebordet på Mac](https://support.apple.com/no-no/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Appen Fremgang er ikke i listen over widgeter', a: 'Åpne appen Fremgang minst én gang etter at du har installert den, og start deretter enheten på nytt.' },
          { q: 'Widgeten min oppdateres ikke', a: 'Start enheten på nytt, og sørg for at du har den nyeste versjonen av appen Fremgang og av iOS, iPadOS eller macOS.' },
          { q: 'Kan jeg oppdatere en tracker med Siri?', a: 'Ja. Appen Fremgang legger til handlinger i Snarveier-appen som øker, reduserer eller angir verdien til en tracker og sjekker fremdriften. Kjør dem med Siri, fra Hjem-skjermen eller i dine egne snarveier.' },
        ],
      },
      {
        id: 'sync',
        title: 'Synkronisering og dataene dine',
        faq: [
          { q: 'Trackerne mine synkroniseres ikke mellom enhetene', a: 'Kontroller på hver enhet at du er logget på med den samme Apple-kontoen, og at appen Fremgang er slått på under Innstillinger > [navnet ditt] > iCloud > Lagret i iCloud (på Mac: Systeminnstillinger > [navnet ditt] > iCloud). Sørg for at du har nok iCloud-lagringsplass, oppdater appen og programvaren, og start enhetene på nytt.' },
          { q: 'Kan jeg ta sikkerhetskopi av trackerne mine?', a: 'Ja. Velg Eksporter trackere under Innstillinger i appen for å lagre dem i en fil, og Importer trackere for å hente dem tilbake på hvilken som helst enhet.' },
          { q: 'Hvordan sletter jeg alle dataene mine?', a: 'Velg Slett alle data under Innstillinger i appen. Det fjerner alle trackere og registreringer og kan ikke angres, så eksporter en sikkerhetskopi først hvis du kanskje vil ha dem senere.' },
          { q: 'Samler appen Fremgang inn dataene mine?', a: 'Appen Fremgang samler ikke inn personopplysninger. Trackerne dine synkroniseres via din egen iCloud-konto. Les [personvernerklæringen](/policies/) (på engelsk) for mer informasjon.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Kjøp',
        faq: [
          { q: 'Hvordan gjenoppretter jeg et kjøp?', a: 'Åpne Fremgang Premium under Innstillinger i appen, og trykk på Gjenopprett. Sørg for at du er logget på App Store med den Apple-kontoen du kjøpte med.' },
          { q: 'Hvordan avslutter jeg et abonnement?', a: 'Apple administrerer abonnementer. Åpne Innstillinger på iPhone eller iPad, trykk på navnet ditt og deretter på Abonnementer. Avslutt minst 24 timer før abonnementet fornyes, for å unngå neste belastning.' },
          { q: 'Fungerer Familiedeling?', a: 'Ja. Familiedeling er slått på for alle kjøp og abonnementer.' },
          { q: 'Hvordan får jeg pengene tilbake?', a: 'Bare Apple kan refundere kjøp, via [reportaproblem.apple.com](https://reportaproblem.apple.com/). Hvis noe ikke fungerer, kan du skrive til oss først, så gjør vi vårt beste for å ordne det.' },
        ],
      },
    ],
    contactTitle: 'Trenger du mer hjelp?',
    contactBody: 'Send e-post til support@shayesapps.com med spørsmål, feilrapporter eller ideer. Vi leser alle meldinger og svarer i løpet av noen dager.',
  },


  resolutions,
  calculators,

  // Names from the app's Norwegian screenshot demo and onboarding; status texts are the app's own strings.
  demo: {
    savings: 'Bufferkonto',
    debt: 'Kredittkortgjeld',
    books: 'Leste bøker',
    distance: 'Løpte kilometer',
    water: 'Vann',
    weight: 'Vekt',
    practice: 'Øve på spansk',
    booksProgress: '{value} / {target} bøker',
    glassesProgress: '{value} / {target} glass',
    minutesProgress: '{value} / {target} minutter',
    perDay: '{amount}/dag',
    onTrack: 'I rute',
    daysAhead: '14 dager foran',
    due: 'Frist {date}',
    paceByDue: 'For å bli ferdig innen {date} trenger du {pace}.',
    finishAtPace: 'Du blir ferdig {date} hvis du holder et tempo på {pace}.',
    recentPace: 'Tempo i det siste',
    scopes: ['Dag', 'Uke', 'Måned', 'År', 'Alt'],
    listLabel: 'Eksempler på trackere i appen Fremgang',
  },

  screenAlt: {
    list: 'Listen over trackere i appen Fremgang med mål for sparing, lesing, løping og vekt',
    forecast: 'Et sparemål i appen Fremgang med prognose og datoen målet nås',
    'due-date': 'Et lesemål med frist og tempoet som trengs for å bli ferdig i tide',
    debt: 'En tracker for nedbetaling av gjeld, med trenddiagram og historikk',
    'quick-actions': 'Hurtighandlinger på en tracker i appen Fremgang',
    widgets: 'Widgeter for appen Fremgang på Hjem-skjermen på iPhone',
    habits: 'En daglig tracker for vann som starter på nytt hver dag',
  },

  labels: {
    readMore: 'Alle funksjoner',
    lastUpdated: 'Sist oppdatert',
    version: 'Versjon',
  },
};

export default content;
