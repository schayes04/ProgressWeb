// Swedish copy. Voice ("du") as in Apple's Swedish marketing. The app has no
// Swedish translation and shows English on Swedish devices, so its name is
// Progress and in-app buttons are quoted as the app shows them (”Settings”,
// ”Export Trackers”); iOS and macOS labels use Apple's Swedish wording
// (Inställningar, Lägg till widget, Apple-konto, Genvägar). Terms: mätare
// (tracker), målvärde, slutdatum, takt, snabbåtgärder, widgetar, Hjälpcenter.
// Search terms: habit tracker, mål, vanor, sparmål, nyårslöften, buffert.

import type { SiteContent } from './types';
import resolutions from './resolutions/sv';
import calculators from './calculators/sv';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progress: följ dina mål och vanor på iPhone, iPad och Mac',
      description: 'Följ sparande, skulder, böcker, träning och vanor. Ge målet ett slutdatum så visar Progress hur mycket du behöver göra varje dag och när du är klar.',
    },
    heroBefore: 'Följ dina mål och se ',
    heroAccent: 'vilken dag du når dem',
    heroAfter: '',
    intro: 'Nå målen du har satt upp för i år. Progress följer allt som går att räkna, från sparande och böcker till kilometer och träningspass, och visar med en blick hur långt du har kommit.',
    heroChips: { savings: 'Sparande', debt: 'Betala av skulder', reading: 'Läsning', running: 'Löpning', water: 'Vatten', weight: 'Vikt', habits: 'Vanor' },
    forecastKicker: 'Prognoser och slutdatum',
    forecastTitle: 'Vet varje dag om du ligger i fas',
    forecastBody: 'Ge ett mål ett slutdatum så räknar Progress ut hur mycket du behöver göra varje dag. Logga allteftersom och se om du ligger före eller efter och när du blir klar.',
    forecastPoints: [
      { title: 'Målprognoser', body: 'Se din takt, om du ligger före eller efter och vilken dag du når ditt målvärde.' },
      { title: 'Slutdatum och takt per dag', body: 'Vet exakt hur mycket du behöver göra i dag för att bli klar i tid.' },
    ],
    trackTitle: 'Följ allt som går att räkna',
    trackIntro: 'Pengar, tid, sträcka, vikt, böcker, sidor, glas vatten, steg eller en enhet du namnger själv. Kan du räkna det kan Progress följa det.',
    trackItems: [
      { title: 'Sparande', body: 'Bygg upp en buffert eller spara till en resa' },
      { title: 'Betala av skulder', body: 'Betala av kreditkortet till ett datum du väljer' },
      { title: 'Läsning', body: 'Läs 24 böcker i år, eller 20 sidor om dagen' },
      { title: 'Löpning och träning', body: 'Spring 800 kilometer, eller träna tre gånger i veckan' },
      { title: 'Vatten', body: 'Drick 8 glas om dagen, från noll varje morgon' },
      { title: 'Vikt', body: 'Gå ner 7 kilo i en jämn takt' },
      { title: 'Vanor och övning', body: 'Öva gitarr eller ett språk några timmar i veckan' },
      { title: 'Allt annat', body: 'Räkna streck, försäljning, prenumeranter eller studietimmar' },
    ],
    widgetsKicker: 'Widgetar och snabbåtgärder',
    widgetsTitle: 'Logga framsteg med ett tryck',
    widgetsBody: 'Lägg dina mätare på hemskärmen eller låsskärmen och uppdatera dem direkt i widgeten. I appen lägger snabbåtgärder till, drar ifrån eller slutför med ett enda tryck.',
    widgetsPoints: [
      'Widgetar för hemskärmen, låsskärmen och skrivbordet på Mac',
      'Två snabbåtgärder på varje mätare, till exempel +1 bok eller +500 kr',
      'Siri och Genvägar uppdaterar en mätare utan att du öppnar appen',
    ],
    moreTitle: 'Allt annat du behöver',
    more: [
      { title: 'Mål som börjar om', body: 'Mål per dag, vecka, månad, kvartal eller år som nollställs av sig själva.' },
      { title: 'Trender och historik', body: 'Diagram över varje registrering per dag, vecka, månad, år eller hela tiden.' },
      { title: 'Enheter som passar', body: 'Valutor, tid, vikt, sträcka, böcker, sidor, glas, steg eller dina egna.' },
      { title: 'Påminnelser', body: 'En knuff att logga dina framsteg de dagar som passar dig.' },
      { title: 'Gör den till din egen', body: 'Kategorier, färger, teman och appsymboler.' },
      { title: 'iPhone, iPad och Mac', body: 'Dina mätare synkas mellan dina enheter med iCloud.' },
    ],
    faqTitle: 'Frågor',
    faq: [
      { q: 'Vad kan jag följa med Progress?', a: 'Allt som går att räkna: pengar du har sparat eller betalat av, böcker eller sidor du har läst, kilometer du har sprungit, träningspass, glas vatten, vikt, övningstimmar eller en enhet du namnger själv. Varje mätare har ett aktuellt värde och ett målvärde, och den kan ha ett slutdatum eller nollställas varje dag, vecka, månad, kvartal eller år.' },
      { q: 'Hur fungerar målprognoserna?', a: 'Progress räknar ut din senaste takt utifrån det du loggar. Utifrån den visar appen om du ligger före eller efter och vilken dag du når ditt målvärde om du fortsätter i samma takt. Ger du målet ett slutdatum ser du också hur mycket du behöver göra varje dag för att bli klar i tid.' },
      { q: 'Fungerar Progress på iPad och Mac?', a: 'Ja. Progress fungerar på iPhone och iPad med iOS 17 eller senare och på Mac med macOS 14 Sonoma eller senare, och dina mätare synkas mellan enheterna via iCloud.' },
      { q: 'Vilka språk finns Progress på?', a: 'Engelska, tyska, franska, spanska (Spanien och Mexiko), brasiliansk portugisiska, ryska, japanska, koreanska samt förenklad och traditionell kinesiska. Appen finns inte på svenska, så på en enhet med svenska som språk visas den på engelska.' },
    ],
    ctaTitle: 'Börja följa dina mål',
    ctaBody: 'Progress för iPhone, iPad och Mac.',
  },

  features: {
    meta: {
      title: 'Funktioner: målprognoser, widgetar och mer | Progress',
      description: 'Målprognoser, slutdatum med takt per dag, trenddiagram, widgetar, snabbåtgärder, påminnelser och synk med iCloud. Här är allt som Progress kan göra.',
    },
    h1: 'Allt som Progress kan göra',
    intro: 'Progress följer allt som går att räkna och visar hur långt du har kommit. Här är alla funktioner, från målprognoser till widgetar.',
    sections: [
      {
        title: 'Målprognoser',
        body: 'Progress räknar ut din takt utifrån det du loggar och visar sedan om du ligger före eller efter och vilken dag du når ditt målvärde.',
        points: ['Din senaste takt, per dag eller per vecka', 'Hur många dagar före eller efter du ligger', 'Dagen du blir klar, uppdaterad varje gång du loggar'],
        screen: 'forecast',
      },
      {
        title: 'Slutdatum och takt per dag',
        body: 'Ge ett mål ett slutdatum så visar Progress exakt hur mycket du behöver göra varje dag för att bli klar i tid.',
        points: ['Ett startdatum och ett slutdatum för alla mål', 'Takten per dag direkt i listan över mätare', 'Flytta datumet så uppdateras takten'],
        screen: 'due-date',
      },
      {
        title: 'Trender och historik',
        body: 'På mätarens sida samlas dina framsteg, dina trender och alla registreringar på ett ställe.',
        points: ['Diagram per dag, vecka, månad, år eller hela tiden', 'Alla registreringar med anteckningar, redo att redigeras', 'Nollställningar markerade i diagrammet'],
        screen: 'debt',
      },
      {
        title: 'Snabbåtgärder',
        body: 'Varje mätare har två snabbåtgärder som lägger till, drar ifrån eller slutför med ett tryck, så att det bara tar några sekunder att logga.',
        points: ['Lägg till eller dra ifrån ett bestämt värde, eller skriv in ett eget', 'Slutför ett mål med ett tryck', 'Håll fingret på en mätare på iPhone och iPad, eller högerklicka på den på Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgetar',
        body: 'Se dina mätare på hemskärmen, låsskärmen och skrivbordet på Mac, och logga framsteg direkt i widgeten.',
        points: ['Förloppsstaplar eller diagram, för en eller flera mätare', 'Snabbåtgärder direkt i widgeten', 'Widgetar på låsskärmen som visar läget med en blick'],
        screen: 'widgets',
      },
      {
        title: 'Mål som börjar om',
        body: 'För mål som återkommer kan en mätare nollställas av sig själv och spara varje tidigare period i historiken.',
        points: ['Nollställning varje dag, vecka, månad, kvartal eller år', 'Välj vilken dag veckan eller månaden börjar', 'Tidigare perioder finns kvar i historiken'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Och det finns mer',
    more: [
      { title: 'Enheter som passar', body: 'Valutor, tid, vikt, sträcka, böcker, sidor, glas, steg eller en enhet du namnger själv.' },
      { title: 'Påminnelser', body: 'En knuff att logga dina framsteg varje dag, varje vecka eller de dagar som passar dig.' },
      { title: 'Siri och Genvägar', body: 'Öka, minska eller ange värdet på en mätare, eller se hur det går, utan att öppna appen.' },
      { title: 'Kategorier och arkiv', body: 'Dela in mätare i kategorier och arkivera dem du är klar med.' },
      { title: 'Gör den till din egen', body: 'Välj färger för varje mätare, ett ljust eller mörkt tema och en appsymbol.' },
      { title: 'iPhone, iPad och Mac', body: 'Dina mätare synkas mellan dina enheter med iCloud.' },
      { title: 'Dela dina framsteg', body: 'Dela ett kort som visar hur det går för en mätare, med diagram om du vill.' },
      { title: 'Import och export', body: 'Spara dina mätare i en fil och hämta tillbaka dem på valfri enhet.' },
    ],
  },

  support: {
    meta: {
      title: 'Hjälpcenter för Progress: mål, widgetar och synk',
      description: 'Svar på vanliga frågor om Progress: lägga till mätare, slutdatum och prognoser, widgetar, synk med iCloud, köp och hur du kontaktar oss.',
    },
    h1: 'Hjälpcenter',
    intro: 'Svar på de vanligaste frågorna om Progress. Hittar du inte din fråga här kan du skriva till oss, så hör vi av oss inom några dagar.',
    jumpTo: 'Gå till',
    sections: [
      {
        id: 'getting-started',
        title: 'Kom igång',
        faq: [
          { q: 'Hur lägger jag till en mätare?', a: 'Tryck på + på fliken ”Progress”. Ge mätaren ett namn, en enhet, ett aktuellt värde och ett målvärde. Du kan också lägga till ett slutdatum, ett schema för nollställning, snabbåtgärder, en kategori och färger.' },
          { q: 'Hur loggar jag framsteg?', a: 'Tryck på en mätare för att öppna den och lägg till en registrering som ökar, minskar eller anger värdet. Det går snabbare om du håller fingret på en mätare (eller högerklickar på den på Mac) och använder dess snabbåtgärder, eller om du använder en widget.' },
          { q: 'Kan ett mål räkna nedåt i stället för uppåt?', a: 'Ja. Ange ett målvärde som är lägre än startvärdet, som när du vill gå ner i vikt eller betala av en skuld, så följer Progress minskningen.' },
          { q: 'Hur delar jag in mätare i kategorier?', a: 'Redigera en mätare och välj en kategori, eller skapa kategorier under ”Settings” i appen. Arkivera mätare du är klar med för att hålla listan städad; de finns kvar i arkivet med sin historik.' },
          { q: 'Vilka enheter fungerar Progress på?', a: 'iPhone och iPad med iOS 17 eller senare, och Mac med macOS 14 Sonoma eller senare.' },
        ],
      },
      {
        id: 'goals',
        title: 'Mål, slutdatum och prognoser',
        faq: [
          { q: 'Hur anger jag ett slutdatum?', a: 'Redigera mätaren och ange en tidsram med ett startdatum och ett slutdatum (”Due Date”). Progress visar då hur mycket du behöver göra varje dag för att bli klar i tid.' },
          { q: 'Hur räknas takten per dag ut?', a: 'Progress delar det som återstår till målvärdet med antalet dagar kvar till slutdatumet. För ett mål som nollställs räknas dagarna kvar till nästa nollställning.' },
          { q: 'Varför ser jag ingen prognos än?', a: 'En prognos kräver ett målvärde och registreringar på minst tre olika dagar för att din takt ska kunna räknas ut. Fortsätt logga så dyker den upp på mätarens sida.' },
          { q: 'Vad händer när en mätare nollställs?', a: 'På nollställningsdagen går mätaren tillbaka till sitt startvärde och börjar en ny period. Tidigare perioder finns kvar i historiken, så att du kan se hur det gick för var och en.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgetar och Genvägar',
        faq: [
          { q: 'Hur lägger jag till en widget för Progress?', a: 'Håll fingret på ett tomt område på hemskärmen, tryck på Redigera och sedan på Lägg till widget, och välj Progress. Om du vill välja vilka mätare som visas håller du fingret på widgeten och väljer Redigera widget. Apple förklarar stegen för [hemskärmen och låsskärmen på iPhone](https://support.apple.com/sv-se/118610) och för [skrivbordet på Mac](https://support.apple.com/sv-se/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Progress finns inte i listan över widgetar', a: 'Öppna Progress minst en gång efter att du har installerat appen och starta sedan om enheten.' },
          { q: 'Min widget uppdateras inte', a: 'Starta om enheten och se till att du har den senaste versionen av Progress och av iOS, iPadOS eller macOS.' },
          { q: 'Kan jag uppdatera en mätare med Siri?', a: 'Ja. Progress lägger till åtgärder i appen Genvägar som ökar, minskar eller anger värdet på en mätare och visar hur det går. Kör dem med Siri, från hemskärmen eller i dina egna genvägar.' },
        ],
      },
      {
        id: 'sync',
        title: 'Synk och dina data',
        faq: [
          { q: 'Mina mätare synkas inte mellan enheterna', a: 'Kontrollera på varje enhet att du är inloggad med samma Apple-konto och att Progress är aktiverat under Inställningar > [ditt namn] > iCloud > Sparat i iCloud (på Mac: Systeminställningar > [ditt namn] > iCloud). Se till att du har tillräckligt med iCloud-lagring, uppdatera Progress och programvaran och starta om enheterna.' },
          { q: 'Kan jag säkerhetskopiera mina mätare?', a: 'Ja. Välj ”Export Trackers” under ”Settings” i appen för att spara dem i en fil, och ”Import Trackers” för att hämta tillbaka dem på valfri enhet.' },
          { q: 'Hur raderar jag alla mina data?', a: 'Välj ”Delete All Data” under ”Settings” i appen. Det tar bort alla mätare och registreringar och kan inte ångras, så exportera en säkerhetskopia först om du kanske vill ha dem senare.' },
          { q: 'Samlar Progress in mina data?', a: 'Progress samlar inte in några personuppgifter. Dina mätare synkas via ditt eget iCloud-konto. Läs [integritetspolicyn](/policies/) (på engelska) för mer information.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Köp',
        faq: [
          { q: 'Hur återställer jag ett köp?', a: 'Öppna ”Progress Premium” under ”Settings” i appen och tryck på ”Restore”. Se till att du är inloggad i App Store med det Apple-konto som du gjorde köpet med.' },
          { q: 'Hur avslutar jag en prenumeration?', a: 'Apple hanterar prenumerationer. Öppna Inställningar på iPhone eller iPad, tryck på ditt namn och sedan på Prenumerationer. Avsluta minst 24 timmar innan prenumerationen förnyas för att slippa nästa debitering.' },
          { q: 'Fungerar Familjedelning?', a: 'Ja. Familjedelning är aktiverat för alla köp och prenumerationer.' },
          { q: 'Hur får jag pengarna tillbaka?', a: 'Bara Apple kan betala tillbaka köp, via [reportaproblem.apple.com](https://reportaproblem.apple.com/). Om något inte fungerar kan du skriva till oss först, så gör vi vårt bästa för att lösa det.' },
        ],
      },
    ],
    contactTitle: 'Behöver du mer hjälp?',
    contactBody: 'Mejla support@shayesapps.com med frågor, felrapporter eller idéer. Vi läser alla meddelanden och svarar inom några dagar.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Buffert',
    debt: 'Betala av kreditkortet',
    books: 'Lästa böcker',
    distance: 'Sprungna kilometer',
    water: 'Vatten',
    weight: 'Vikt',
    practice: 'Öva spanska',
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
    listLabel: 'Exempelmätare i Progress',
  },

  screenAlt: {
    list: 'Listan över mätare i Progress med mål för sparande, läsning, löpning och vikt',
    forecast: 'Ett sparmål i Progress med prognos och datum för när målet nås',
    'due-date': 'Ett läsmål med slutdatum och den takt som krävs för att bli klar i tid',
    debt: 'En mätare för att betala av skulder, med trenddiagram och historik',
    'quick-actions': 'Snabbåtgärder på en mätare i Progress',
    widgets: 'Widgetar för Progress på hemskärmen på iPhone',
    habits: 'En daglig mätare för vatten som börjar om varje dag',
  },

  labels: {
    readMore: 'Alla funktioner',
    lastUpdated: 'Senast uppdaterad',
    version: 'Version',
  },
};

export default content;
