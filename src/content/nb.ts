// Norwegian Bokmål copy. Voice ("du") as in Apple's Norwegian marketing. The
// app has no Norwegian translation and shows English on Norwegian devices, so
// its name is Progress and in-app buttons are quoted as the app shows them
// («Settings», «Export Trackers»); iOS and macOS labels use Apple's Norwegian
// wording (Innstillinger, Legg til widget, Hjem-skjermen, Låst skjerm,
// Apple-konto, Snarveier). Terms: måler (tracker), målverdi, frist (due date),
// tempo, hurtighandlinger, widgeter, Hjelpesenter.
// Search terms: habit tracker, mål, vaner, sparemål, nyttårsforsetter, buffer.

import type { SiteContent } from './types';
import resolutions from './resolutions/nb';
import calculators from './calculators/nb';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progress: følg målene og vanene dine på iPhone, iPad og Mac',
      description: 'Følg sparing, gjeld, bøker, trening og vaner. Gi målet en frist, så viser Progress hvor mye du må gjøre hver dag, og når du er i mål.',
    },
    heroBefore: 'Følg målene dine og se ',
    heroAccent: 'hvilken dag du når dem',
    heroAfter: '',
    intro: 'Nå målene du har satt deg for i år. Progress følger alt som kan telles, fra sparing og bøker til kilometer og treningsøkter, og viser deg med ett blikk hvor langt du har kommet.',
    heroChips: { savings: 'Sparing', debt: 'Nedbetale gjeld', reading: 'Lesing', running: 'Løping', water: 'Vann', weight: 'Vekt', habits: 'Vaner' },
    forecastKicker: 'Prognoser og frister',
    forecastTitle: 'Vit hver dag om du er i rute',
    forecastBody: 'Gi et mål en frist, så regner Progress ut hvor mye du må gjøre hver dag. Logg underveis og se om du ligger foran eller bak skjema, og når du blir ferdig.',
    forecastPoints: [
      { title: 'Målprognoser', body: 'Se tempoet ditt, om du ligger foran eller bak skjema, og hvilken dag du når målverdien.' },
      { title: 'Frister og tempo per dag', body: 'Vit nøyaktig hvor mye du må gjøre i dag for å bli ferdig i tide.' },
    ],
    trackTitle: 'Følg alt som kan telles',
    trackIntro: 'Penger, tid, distanse, vekt, bøker, sider, glass vann, skritt eller en enhet du gir navn selv. Kan du telle det, kan Progress følge det.',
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
    widgetsTitle: 'Logg fremgang med ett trykk',
    widgetsBody: 'Legg målerne dine på Hjem-skjermen eller Låst skjerm, og oppdater dem rett fra widgeten. I appen legger hurtighandlinger til, trekker fra eller fullfører med ett enkelt trykk.',
    widgetsPoints: [
      'Widgeter for Hjem-skjermen, Låst skjerm og skrivebordet på Mac',
      'To hurtighandlinger på hver måler, for eksempel +1 bok eller +500 kr',
      'Siri og Snarveier oppdaterer en måler uten at du åpner appen',
    ],
    moreTitle: 'Alt annet du trenger',
    more: [
      { title: 'Mål som starter på nytt', body: 'Mål per dag, uke, måned, kvartal eller år som nullstilles av seg selv.' },
      { title: 'Trender og historikk', body: 'Diagrammer over alle registreringer per dag, uke, måned, år eller totalt.' },
      { title: 'Enheter som passer', body: 'Valutaer, tid, vekt, distanse, bøker, sider, glass, skritt eller dine egne.' },
      { title: 'Påminnelser', body: 'Et lite dytt om å logge fremgangen de dagene som passer deg.' },
      { title: 'Gjør den til din egen', body: 'Kategorier, farger, temaer og appsymboler.' },
      { title: 'iPhone, iPad og Mac', body: 'Målerne dine holdes synkronisert på alle enhetene dine med iCloud.' },
    ],
    faqTitle: 'Spørsmål',
    faq: [
      { q: 'Hva kan jeg følge med Progress?', a: 'Alt som kan telles: penger du har spart eller betalt ned, bøker eller sider du har lest, kilometer du har løpt, treningsøkter, glass vann, vekt, øvingstimer eller en enhet du gir navn selv. Hver måler har en nåværende verdi og en målverdi, og den kan ha en frist eller nullstilles hver dag, uke, måned, kvartal eller år.' },
      { q: 'Hvordan fungerer målprognosene?', a: 'Progress regner ut det siste tempoet ditt ut fra det du logger. Ut fra det viser appen om du ligger foran eller bak skjema, og hvilken dag du når målverdien hvis du fortsetter slik. Gir du målet en frist, ser du også hvor mye du må gjøre hver dag for å bli ferdig i tide.' },
      { q: 'Fungerer Progress på iPad og Mac?', a: 'Ja. Progress fungerer på iPhone og iPad med iOS 17 eller nyere og på Mac med macOS 14 Sonoma eller nyere, og målerne dine synkroniseres mellom enhetene via iCloud.' },
      { q: 'Hvilke språk finnes Progress på?', a: 'Engelsk, tysk, fransk, spansk (Spania og Mexico), brasiliansk portugisisk, russisk, japansk, koreansk samt forenklet og tradisjonell kinesisk. Appen finnes ikke på norsk, så på en enhet med norsk som språk vises den på engelsk.' },
    ],
    ctaTitle: 'Begynn å følge målene dine',
    ctaBody: 'Progress for iPhone, iPad og Mac.',
  },

  features: {
    meta: {
      title: 'Funksjoner: målprognoser, widgeter og mer | Progress',
      description: 'Målprognoser, frister med tempo per dag, trenddiagrammer, widgeter, hurtighandlinger, påminnelser og synkronisering med iCloud. Her er alt Progress kan gjøre.',
    },
    h1: 'Alt Progress kan gjøre',
    intro: 'Progress følger alt som kan telles, og viser hvor langt du har kommet. Her er alle funksjonene, fra målprognoser til widgeter.',
    sections: [
      {
        title: 'Målprognoser',
        body: 'Progress regner ut tempoet ditt ut fra det du logger, og viser deretter om du ligger foran eller bak skjema, og hvilken dag du når målverdien.',
        points: ['Det siste tempoet ditt, per dag eller per uke', 'Hvor mange dager foran eller bak skjema du ligger', 'Dagen du blir ferdig, oppdatert hver gang du logger'],
        screen: 'forecast',
      },
      {
        title: 'Frister og tempo per dag',
        body: 'Gi et mål en frist, så viser Progress nøyaktig hvor mye du må gjøre hver dag for å bli ferdig i tide.',
        points: ['En startdato og en frist for alle mål', 'Tempoet per dag rett i listen over målere', 'Flytt datoen, så oppdateres tempoet'],
        screen: 'due-date',
      },
      {
        title: 'Trender og historikk',
        body: 'Målerens side samler fremgangen din, trendene dine og alle registreringene på ett sted.',
        points: ['Diagrammer per dag, uke, måned, år eller totalt', 'Alle registreringer med notater, klare til å redigeres', 'Nullstillinger markert i diagrammet'],
        screen: 'debt',
      },
      {
        title: 'Hurtighandlinger',
        body: 'Hver måler har to hurtighandlinger som legger til, trekker fra eller fullfører med ett trykk, så det tar bare sekunder å logge.',
        points: ['Legg til eller trekk fra en fast verdi, eller skriv inn en egen', 'Fullfør et mål med ett trykk', 'Trykk og hold på en måler på iPhone og iPad, eller høyreklikk på den på Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgeter',
        body: 'Se målerne dine på Hjem-skjermen, Låst skjerm og skrivebordet på Mac, og logg fremgang rett fra widgeten.',
        points: ['Fremdriftslinjer eller diagrammer for én eller flere målere', 'Hurtighandlinger rett i widgeten', 'Widgeter på Låst skjerm som viser fremgangen med ett blikk'],
        screen: 'widgets',
      },
      {
        title: 'Mål som starter på nytt',
        body: 'For mål som gjentas, kan en måler nullstilles av seg selv og ta vare på hver tidligere periode i historikken.',
        points: ['Nullstilling hver dag, uke, måned, kvartal eller år', 'Velg hvilken dag uken eller måneden starter', 'Tidligere perioder blir liggende i historikken'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Og det er mer',
    more: [
      { title: 'Enheter som passer', body: 'Valutaer, tid, vekt, distanse, bøker, sider, glass, skritt eller en enhet du gir navn selv.' },
      { title: 'Påminnelser', body: 'Et lite dytt om å logge fremgangen hver dag, hver uke eller de dagene som passer deg.' },
      { title: 'Siri og Snarveier', body: 'Øk, reduser eller angi verdien til en måler, eller sjekk fremgangen, uten å åpne appen.' },
      { title: 'Kategorier og arkiv', body: 'Del målerne inn i kategorier, og arkiver dem du er ferdig med.' },
      { title: 'Gjør den til din egen', body: 'Velg farger for hver måler, et lyst eller mørkt tema og et appsymbol.' },
      { title: 'iPhone, iPad og Mac', body: 'Målerne dine holdes synkronisert på alle enhetene dine med iCloud.' },
      { title: 'Del fremgangen din', body: 'Del et kort med fremgangen til en hvilken som helst måler, med diagram om du vil.' },
      { title: 'Import og eksport', body: 'Lagre målerne dine i en fil, og hent dem tilbake på hvilken som helst enhet.' },
    ],
  },

  support: {
    meta: {
      title: 'Hjelpesenter for Progress: mål, widgeter og synk',
      description: 'Svar på vanlige spørsmål om Progress: legge til målere, frister og prognoser, widgeter, iCloud-synkronisering, kjøp og hvordan du kontakter oss.',
    },
    h1: 'Hjelpesenter',
    intro: 'Svar på de vanligste spørsmålene om Progress. Finner du ikke spørsmålet ditt her, kan du skrive til oss, så svarer vi i løpet av noen dager.',
    jumpTo: 'Gå til',
    sections: [
      {
        id: 'getting-started',
        title: 'Kom i gang',
        faq: [
          { q: 'Hvordan legger jeg til en måler?', a: 'Trykk på + i fanen «Progress». Gi måleren et navn, en enhet, en nåværende verdi og en målverdi. Du kan også legge til en frist, en plan for nullstilling, hurtighandlinger, en kategori og farger.' },
          { q: 'Hvordan logger jeg fremgang?', a: 'Trykk på en måler for å åpne den, og legg til en registrering som øker, reduserer eller angir verdien. Det går raskere hvis du trykker og holder på en måler (eller høyreklikker på den på Mac) og bruker hurtighandlingene, eller hvis du bruker en widget.' },
          { q: 'Kan et mål telle nedover i stedet for oppover?', a: 'Ja. Sett målverdien lavere enn startverdien, for eksempel når du vil gå ned i vekt eller betale ned gjeld, så følger Progress nedgangen.' },
          { q: 'Hvordan sorterer jeg målere i kategorier?', a: 'Rediger en måler og velg en kategori, eller opprett kategorier under «Settings» i appen. Arkiver målere du er ferdig med, for å holde listen ryddig; de blir liggende i arkivet med historikken sin.' },
          { q: 'Hvilke enheter fungerer Progress på?', a: 'iPhone og iPad med iOS 17 eller nyere, og Mac med macOS 14 Sonoma eller nyere.' },
        ],
      },
      {
        id: 'goals',
        title: 'Mål, frister og prognoser',
        faq: [
          { q: 'Hvordan setter jeg en frist?', a: 'Rediger måleren og angi en tidsramme med en startdato og en frist («Due Date»). Progress viser deretter hvor mye du må gjøre hver dag for å bli ferdig i tide.' },
          { q: 'Hvordan regnes tempoet per dag ut?', a: 'Progress deler det som gjenstår til målverdien, på antall dager som er igjen til fristen. For et mål som nullstilles, brukes dagene som er igjen til neste nullstilling.' },
          { q: 'Hvorfor ser jeg ingen prognose ennå?', a: 'En prognose trenger en målverdi og registreringer på minst tre forskjellige dager for å kunne regne ut tempoet ditt. Fortsett å logge, så dukker den opp på målerens side.' },
          { q: 'Hva skjer når en måler nullstilles?', a: 'På nullstillingsdagen går måleren tilbake til startverdien og begynner en ny periode. Tidligere perioder blir liggende i historikken, så du kan se hvordan hver av dem gikk.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgeter og Snarveier',
        faq: [
          { q: 'Hvordan legger jeg til en widget for Progress?', a: 'Trykk og hold på et tomt område på Hjem-skjermen, trykk på Rediger og deretter på Legg til widget, og velg Progress. For å velge hvilke målere som vises, trykker og holder du på widgeten og velger Rediger widget. Apple forklarer fremgangsmåten for [Hjem-skjermen og Låst skjerm på iPhone](https://support.apple.com/no-no/118610) og for [skrivebordet på Mac](https://support.apple.com/no-no/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Progress er ikke i listen over widgeter', a: 'Åpne Progress minst én gang etter at du har installert appen, og start deretter enheten på nytt.' },
          { q: 'Widgeten min oppdateres ikke', a: 'Start enheten på nytt, og sørg for at du har den nyeste versjonen av Progress og av iOS, iPadOS eller macOS.' },
          { q: 'Kan jeg oppdatere en måler med Siri?', a: 'Ja. Progress legger til handlinger i Snarveier-appen som øker, reduserer eller angir verdien til en måler og sjekker fremgangen. Kjør dem med Siri, fra Hjem-skjermen eller i dine egne snarveier.' },
        ],
      },
      {
        id: 'sync',
        title: 'Synkronisering og dataene dine',
        faq: [
          { q: 'Målerne mine synkroniseres ikke mellom enhetene', a: 'Kontroller på hver enhet at du er logget på med den samme Apple-kontoen, og at Progress er slått på under Innstillinger > [navnet ditt] > iCloud > Lagret i iCloud (på Mac: Systeminnstillinger > [navnet ditt] > iCloud). Sørg for at du har nok iCloud-lagringsplass, oppdater Progress og programvaren, og start enhetene på nytt.' },
          { q: 'Kan jeg ta sikkerhetskopi av målerne mine?', a: 'Ja. Velg «Export Trackers» under «Settings» i appen for å lagre dem i en fil, og «Import Trackers» for å hente dem tilbake på hvilken som helst enhet.' },
          { q: 'Hvordan sletter jeg alle dataene mine?', a: 'Velg «Delete All Data» under «Settings» i appen. Det fjerner alle målere og registreringer og kan ikke angres, så eksporter en sikkerhetskopi først hvis du kanskje vil ha dem senere.' },
          { q: 'Samler Progress inn dataene mine?', a: 'Progress samler ikke inn personopplysninger. Målerne dine synkroniseres via din egen iCloud-konto. Les [personvernerklæringen](/policies/) (på engelsk) for mer informasjon.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Kjøp',
        faq: [
          { q: 'Hvordan gjenoppretter jeg et kjøp?', a: 'Åpne «Progress Premium» under «Settings» i appen, og trykk på «Restore». Sørg for at du er logget på App Store med den Apple-kontoen du kjøpte med.' },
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

  demo: {
    savings: 'Bufferkonto',
    debt: 'Nedbetal kredittkortet',
    books: 'Leste bøker',
    distance: 'Løpte kilometer',
    water: 'Vann',
    weight: 'Vekt',
    practice: 'Øve på spansk',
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
    listLabel: 'Eksempelmålere i Progress',
  },

  screenAlt: {
    list: 'Listen over målere i Progress med mål for sparing, lesing, løping og vekt',
    forecast: 'Et sparemål i Progress med prognose og datoen målet nås',
    'due-date': 'Et lesemål med frist og tempoet som trengs for å bli ferdig i tide',
    debt: 'En måler for nedbetaling av gjeld, med trenddiagram og historikk',
    'quick-actions': 'Hurtighandlinger på en måler i Progress',
    widgets: 'Widgeter for Progress på Hjem-skjermen på iPhone',
    habits: 'En daglig måler for vann som starter på nytt hver dag',
  },

  labels: {
    readMore: 'Alle funksjoner',
    lastUpdated: 'Sist oppdatert',
    version: 'Versjon',
  },
};

export default content;
