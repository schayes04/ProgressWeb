// Swedish copy. Voice ("du") as in Apple's Swedish marketing. The app's name,
// its labels and its terms follow the app's Swedish translation and its
// TRANSLATION_GLOSSARY.md: the app is Framsteg (”appen Framsteg” in running
// text, since framsteg is also the ordinary word), Framsteg Premium, tracker
// (en tracker, trackern, trackers), målvärde, måldatum, takt, återställs,
// snabbåtgärder, widgetar, Hjälpcenter. App and iOS labels are written as the
// screens show them, unquoted as in Apple's Swedish help (Inställningar,
// Exportera trackers, Lägg till widget, Apple-konto, Genvägar).
// Search terms: habit tracker, mål, vanor, sparmål, nyårslöften, buffert.

import type { SiteContent } from './types';
import resolutions from './resolutions/sv';
import calculators from './calculators/sv';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Framsteg: följ dina mål och vanor på iPhone, iPad och Mac',
      description: 'Följ sparande, skulder, böcker, träning och vanor. Ge målet ett måldatum så visar appen Framsteg hur mycket du behöver göra varje dag och när du är klar.',
    },
    heroBefore: 'Följ dina mål och se ',
    heroAccent: 'vilken dag du når dem',
    heroAfter: '',
    intro: 'Nå målen du har satt upp för i år. Appen Framsteg följer allt som går att räkna, från sparande och böcker till kilometer och träningspass, och visar med en blick hur långt du har kommit.',
    heroChips: { savings: 'Sparande', debt: 'Betala av skulder', reading: 'Läsning', running: 'Löpning', water: 'Vatten', weight: 'Vikt', habits: 'Vanor' },
    forecastKicker: 'Prognoser och måldatum',
    forecastTitle: 'Vet varje dag om du ligger i fas',
    forecastBody: 'Ge ett mål ett måldatum så räknar appen Framsteg ut hur mycket du behöver göra varje dag. Logga allteftersom och se om du ligger före eller efter och när du blir klar.',
    forecastPoints: [
      { title: 'Målprognoser', body: 'Se din takt, om du ligger före eller efter och vilken dag du når ditt målvärde.' },
      { title: 'Måldatum och takt per dag', body: 'Vet exakt hur mycket du behöver göra i dag för att bli klar i tid.' },
    ],
    trackTitle: 'Följ allt som går att räkna',
    trackIntro: 'Pengar, tid, sträcka, vikt, böcker, sidor, glas vatten, steg eller en enhet du namnger själv. Kan du räkna det kan appen Framsteg följa det.',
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
    widgetsBody: 'Lägg dina trackers på hemskärmen eller låsskärmen och uppdatera dem direkt i widgeten. I appen lägger snabbåtgärder till, drar av eller slutför med ett enda tryck.',
    widgetsPoints: [
      'Widgetar för hemskärmen, låsskärmen och skrivbordet på Mac',
      'Två snabbåtgärder på varje tracker, till exempel +1 bok eller +500 kr',
      'Siri och Genvägar uppdaterar en tracker utan att du öppnar appen',
    ],
    moreTitle: 'Allt annat du behöver',
    more: [
      { title: 'Mål som börjar om', body: 'Mål per dag, vecka, månad, kvartal eller år som återställs av sig själva.' },
      { title: 'Trender och historik', body: 'Diagram över varje registrering per dag, vecka, månad, år eller hela tiden.' },
      { title: 'Enheter som passar', body: 'Valutor, tid, vikt, sträcka, böcker, sidor, glas, steg eller dina egna.' },
      { title: 'Påminnelser', body: 'En knuff att logga dina framsteg de dagar som passar dig.' },
      { title: 'Gör den till din egen', body: 'Kategorier, färger, teman och appsymboler.' },
      { title: 'iPhone, iPad och Mac', body: 'Dina trackers synkas mellan dina enheter med iCloud.' },
    ],
    faqTitle: 'Frågor',
    faq: [
      { q: 'Vad kan jag följa med appen Framsteg?', a: 'Allt som går att räkna: pengar du har sparat eller betalat av, böcker eller sidor du har läst, kilometer du har sprungit, träningspass, glas vatten, vikt, övningstimmar eller en enhet du namnger själv. Varje tracker har ett aktuellt värde och ett målvärde, och den kan ha ett måldatum eller återställas varje dag, vecka, månad, kvartal eller år.' },
      { q: 'Hur fungerar målprognoserna?', a: 'Appen Framsteg räknar ut din senaste takt utifrån det du loggar. Utifrån den visar appen om du ligger före eller efter och vilken dag du når ditt målvärde om du fortsätter i samma takt. Ger du målet ett måldatum ser du också hur mycket du behöver göra varje dag för att bli klar i tid.' },
      { q: 'Fungerar appen Framsteg på iPad och Mac?', a: 'Ja. Appen fungerar på iPhone och iPad med iOS 17 eller senare och på Mac med macOS 14 Sonoma eller senare, och dina trackers synkas mellan enheterna via iCloud.' },
      { q: 'Vilka språk finns appen Framsteg på?', a: 'På 33 språk: svenska, engelska, arabiska, danska, filippinska, finska, franska, grekiska, hebreiska, hindi, indonesiska, italienska, japanska, katalanska, kinesiska (förenklad och traditionell), koreanska, malajiska, nederländska, norska, polska, portugisiska, rumänska, ryska, slovakiska, spanska, thailändska, tjeckiska, turkiska, tyska, ukrainska, ungerska och vietnamesiska.' },
    ],
    ctaTitle: 'Börja följa dina mål',
    ctaBody: 'Appen Framsteg för iPhone, iPad och Mac.',
  },

  features: {
    meta: {
      title: 'Funktioner: målprognoser, widgetar och mer | Framsteg',
      description: 'Målprognoser, måldatum med takt per dag, trenddiagram, widgetar, snabbåtgärder, påminnelser och synk med iCloud. Här är allt som appen Framsteg kan göra.',
    },
    h1: 'Allt som appen Framsteg kan göra',
    intro: 'Appen Framsteg följer allt som går att räkna och visar hur långt du har kommit. Här är alla funktioner, från målprognoser till widgetar.',
    sections: [
      {
        title: 'Målprognoser',
        body: 'Appen räknar ut din takt utifrån det du loggar och visar sedan om du ligger före eller efter och vilken dag du når ditt målvärde.',
        points: ['Din senaste takt, per dag eller per vecka', 'Hur många dagar före eller efter du ligger', 'Dagen du blir klar, uppdaterad varje gång du loggar'],
        screen: 'forecast',
      },
      {
        title: 'Måldatum och takt per dag',
        body: 'Ge ett mål ett måldatum så visar appen exakt hur mycket du behöver göra varje dag för att bli klar i tid.',
        points: ['Ett startdatum och ett måldatum för alla mål', 'Takten per dag direkt i listan över trackers', 'Flytta datumet så uppdateras takten'],
        screen: 'due-date',
      },
      {
        title: 'Trender och historik',
        body: 'På trackerns sida samlas dina framsteg, dina trender och alla registreringar på ett ställe.',
        points: ['Diagram per dag, vecka, månad, år eller hela tiden', 'Alla registreringar med anteckningar, redo att redigeras', 'Återställningar markerade i diagrammet'],
        screen: 'debt',
      },
      {
        title: 'Snabbåtgärder',
        body: 'Varje tracker har två snabbåtgärder som lägger till, drar av eller slutför med ett tryck, så att det bara tar några sekunder att logga.',
        points: ['Lägg till eller dra av ett bestämt värde, eller skriv in ett eget', 'Slutför ett mål med ett tryck', 'Håll fingret på en tracker på iPhone och iPad, eller högerklicka på den på Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgetar',
        body: 'Se dina trackers på hemskärmen, låsskärmen och skrivbordet på Mac, och logga framsteg direkt i widgeten.',
        points: ['Förloppsstaplar eller diagram, för en eller flera trackers', 'Snabbåtgärder direkt i widgeten', 'Widgetar på låsskärmen som visar läget med en blick'],
        screen: 'widgets',
      },
      {
        title: 'Mål som börjar om',
        body: 'För mål som återkommer kan en tracker återställas av sig själv och spara varje tidigare period i historiken.',
        points: ['Återställning varje dag, vecka, månad, kvartal eller år', 'Välj vilken dag veckan eller månaden börjar', 'Tidigare perioder finns kvar i historiken'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Och det finns mer',
    more: [
      { title: 'Enheter som passar', body: 'Valutor, tid, vikt, sträcka, böcker, sidor, glas, steg eller en enhet du namnger själv.' },
      { title: 'Påminnelser', body: 'En knuff att logga dina framsteg varje dag, varje vecka eller de dagar som passar dig.' },
      { title: 'Siri och Genvägar', body: 'Öka, minska eller ange värdet på en tracker, eller se hur det går, utan att öppna appen.' },
      { title: 'Kategorier och arkiv', body: 'Dela in trackers i kategorier och arkivera dem du är klar med.' },
      { title: 'Gör den till din egen', body: 'Välj färger för varje tracker, ett ljust eller mörkt tema och en appsymbol.' },
      { title: 'iPhone, iPad och Mac', body: 'Dina trackers synkas mellan dina enheter med iCloud.' },
      { title: 'Dela dina framsteg', body: 'Dela ett kort som visar hur det går för en tracker, med diagram om du vill.' },
      { title: 'Import och export', body: 'Spara dina trackers i en fil och hämta tillbaka dem på valfri enhet.' },
    ],
  },

  support: {
    meta: {
      title: 'Hjälpcenter för appen Framsteg: mål, widgetar och synk',
      description: 'Svar på vanliga frågor om appen Framsteg: lägga till trackers, måldatum och prognoser, widgetar, synk med iCloud, köp och hur du kontaktar oss.',
    },
    h1: 'Hjälpcenter',
    intro: 'Svar på de vanligaste frågorna om appen Framsteg. Hittar du inte din fråga här kan du skriva till oss, så hör vi av oss inom några dagar.',
    jumpTo: 'Gå till',
    sections: [
      {
        id: 'getting-started',
        title: 'Kom igång',
        faq: [
          { q: 'Hur lägger jag till en tracker?', a: 'Tryck på + på fliken Framsteg. Ge trackern ett namn, en enhet, ett aktuellt värde och ett målvärde. Du kan också lägga till ett måldatum, ett schema för återställning, snabbåtgärder, en kategori och färger.' },
          { q: 'Hur loggar jag framsteg?', a: 'Tryck på en tracker för att öppna den och lägg till en registrering som ökar, minskar eller anger värdet. Det går snabbare om du håller fingret på en tracker (eller högerklickar på den på Mac) och använder dess snabbåtgärder, eller om du använder en widget.' },
          { q: 'Kan ett mål räkna nedåt i stället för uppåt?', a: 'Ja. Ange ett målvärde som är lägre än startvärdet, som när du vill gå ner i vikt eller betala av en skuld, så följer appen Framsteg minskningen.' },
          { q: 'Hur delar jag in trackers i kategorier?', a: 'Redigera en tracker och välj en kategori, eller skapa kategorier under Inställningar i appen. Arkivera trackers du är klar med för att hålla listan städad; de finns kvar i arkivet med sin historik.' },
          { q: 'Vilka enheter fungerar appen Framsteg på?', a: 'iPhone och iPad med iOS 17 eller senare, och Mac med macOS 14 Sonoma eller senare.' },
        ],
      },
      {
        id: 'goals',
        title: 'Mål, måldatum och prognoser',
        faq: [
          { q: 'Hur anger jag ett måldatum?', a: 'Redigera trackern och ange en start och ett måldatum under Tidsram. Appen Framsteg visar då hur mycket du behöver göra varje dag för att bli klar i tid.' },
          { q: 'Hur räknas takten per dag ut?', a: 'Appen Framsteg delar det som återstår till målvärdet med antalet dagar kvar till måldatumet. För ett mål som återställs räknas dagarna kvar till nästa återställning.' },
          { q: 'Varför ser jag ingen prognos än?', a: 'En prognos kräver ett målvärde och registreringar på minst tre olika dagar för att din takt ska kunna räknas ut. Fortsätt logga så dyker den upp på trackerns sida.' },
          { q: 'Vad händer när en tracker återställs?', a: 'På återställningsdagen går trackern tillbaka till sitt startvärde och börjar en ny period. Tidigare perioder finns kvar i historiken, så att du kan se hur det gick för var och en.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgetar och Genvägar',
        faq: [
          { q: 'Hur lägger jag till en widget för appen Framsteg?', a: 'Håll fingret på ett tomt område på hemskärmen, tryck på Redigera och sedan på Lägg till widget, och välj Framsteg. Om du vill välja vilka trackers som visas håller du fingret på widgeten och väljer Redigera widget. Apple förklarar stegen för [hemskärmen och låsskärmen på iPhone](https://support.apple.com/sv-se/118610) och för [skrivbordet på Mac](https://support.apple.com/sv-se/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Appen Framsteg finns inte i listan över widgetar', a: 'Öppna appen Framsteg minst en gång efter att du har installerat den och starta sedan om enheten.' },
          { q: 'Min widget uppdateras inte', a: 'Starta om enheten och se till att du har den senaste versionen av appen Framsteg och av iOS, iPadOS eller macOS.' },
          { q: 'Kan jag uppdatera en tracker med Siri?', a: 'Ja. Appen Framsteg lägger till åtgärder i appen Genvägar som ökar, minskar eller anger värdet på en tracker och visar hur det går. Kör dem med Siri, från hemskärmen eller i dina egna genvägar.' },
        ],
      },
      {
        id: 'sync',
        title: 'Synk och dina data',
        faq: [
          { q: 'Mina trackers synkas inte mellan enheterna', a: 'Kontrollera på varje enhet att du är inloggad med samma Apple-konto och att appen Framsteg är aktiverad under Inställningar > [ditt namn] > iCloud > Sparat i iCloud (på Mac: Systeminställningar > [ditt namn] > iCloud). Se till att du har tillräckligt med iCloud-lagring, uppdatera appen och programvaran och starta om enheterna.' },
          { q: 'Kan jag säkerhetskopiera mina trackers?', a: 'Ja. Välj Exportera trackers under Inställningar i appen för att spara dem i en fil, och Importera trackers för att hämta tillbaka dem på valfri enhet.' },
          { q: 'Hur raderar jag alla mina data?', a: 'Välj Radera alla data under Inställningar i appen. Det tar bort alla trackers och registreringar och kan inte ångras, så exportera en säkerhetskopia först om du kanske vill ha dem senare.' },
          { q: 'Samlar appen Framsteg in mina data?', a: 'Appen Framsteg samlar inte in några personuppgifter. Dina trackers synkas via ditt eget iCloud-konto. Läs [integritetspolicyn](/policies/) (på engelska) för mer information.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Köp',
        faq: [
          { q: 'Hur återställer jag ett köp?', a: 'Öppna Framsteg Premium under Inställningar i appen och tryck på Återställ köp. Se till att du är inloggad i App Store med det Apple-konto som du gjorde köpet med.' },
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

  // Names from the app's Swedish screenshot demo and onboarding; status texts are the app's own strings.
  demo: {
    savings: 'Buffertsparande',
    debt: 'Kreditkortsskuld',
    books: 'Lästa böcker',
    distance: 'Sprungna kilometer',
    water: 'Vatten',
    weight: 'Vikt',
    practice: 'Öva spanska',
    booksProgress: '{value} / {target} böcker',
    glassesProgress: '{value} / {target} glas',
    minutesProgress: '{value} / {target} minuter',
    perDay: '{amount}/dag',
    onTrack: 'I fas',
    daysAhead: '14 dagar före',
    due: 'Måldatum: {date}',
    paceByDue: 'För att bli klar senast den {date} behöver du {pace}.',
    finishAtPace: 'Du är klar den {date} om du håller din takt på {pace}.',
    recentPace: 'Senaste tidens takt',
    scopes: ['Dag', 'Vecka', 'Månad', 'År', 'Allt'],
    listLabel: 'Exempel på trackers i appen Framsteg',
  },

  screenAlt: {
    list: 'Listan över trackers i appen Framsteg med mål för sparande, läsning, löpning och vikt',
    forecast: 'Ett sparmål i appen Framsteg med prognos och datum för när målet nås',
    'due-date': 'Ett läsmål med måldatum och den takt som krävs för att bli klar i tid',
    debt: 'En tracker för att betala av skulder, med trenddiagram och historik',
    'quick-actions': 'Snabbåtgärder på en tracker i appen Framsteg',
    widgets: 'Widgetar för appen Framsteg på hemskärmen på iPhone',
    habits: 'En daglig tracker för vatten som börjar om varje dag',
  },

  labels: {
    readMore: 'Alla funktioner',
    lastUpdated: 'Senast uppdaterad',
    version: 'Version',
  },
};

export default content;
