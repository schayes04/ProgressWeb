// Nyårslöften, Swedish. Voice ("du"), the app's name (appen Framsteg) and
// terms (tracker, målvärde, måldatum, takt, återställs, snabbåtgärder) as in
// sv.ts; the Add Tracker words and unit names (Böcker, Glas, Träningspass,
// Uppdatera värde) are the app's own strings. Research claims link to their
// sources as in English; the Oscarsson et al. (2020) study was run in Sweden.
// Search terms: nyårslöften, hålla nyårslöften, sparmål,
// 52-veckorsutmaningen, läsmål, gå ner i vikt, habit tracker.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Nyårslöften {year}: följ och håll dem hela året | Framsteg',
      description: 'Gör dina nyårslöften för {year} till mål du kan se: ett målvärde, ett måldatum och takten dit. Med mallar för sparande, läsning, löpning och mer.',
    },
    name: 'Nyårslöften',
    h1: 'Följ dina nyårslöften och håll dem hela året',
    intro: 'Ge varje nyårslöfte en siffra och ett datum. Appen Framsteg visar hur långt du har kommit, hur mycket du behöver göra varje dag och om du ligger i fas för att bli klar senast den {date:12-31}.',
    whyTitle: 'Varför nyårslöften rinner ut i sanden, och hur det hjälper att följa dem',
    whyBody: 'De flesta nyårslöften tar inte slut med ett beslut att ge upp. De rinner ut i sanden, en missad dag i taget, eftersom inget visar att du halkar efter förrän det känns för sent att komma ikapp. När du följer dina framsteg har du dem framför dig varje dag.',
    benefits: [
      { title: 'En siffra, inte en önskan', body: '”Läsa mer” blir 24 böcker till den {date:12-31}. Ett tydligt målvärde visar exakt vad som räknas som klart.' },
      { title: 'Dagens takt', body: 'Appen Framsteg räknar ut hur mycket du behöver göra varje dag för att bli klar i tid, och uppdaterar det varje gång du loggar.' },
      { title: 'Alltid i sikte', body: 'Widgetar på hemskärmen och låsskärmen håller dina nyårslöften där du ser dem varje dag.' },
    ],
    templatesTitle: 'Mallar för nyårslöften',
    templatesIntro: 'Börja med ett färdigt mål, med värdena du anger i appen Framsteg och vad som krävs varje månad, vecka och dag.',
    stepsTitle: 'Kom igång med dina nyårslöften i tre steg',
    steps: [
      { title: 'Välj ett till tre nyårslöften', body: 'Färre mål får mer av din uppmärksamhet. Börja med dem som betyder mest för dig i år.' },
      { title: 'Lägg till en tracker för varje löfte', body: 'Ge den ett målvärde och måldatumet {date:12-31}, eller ett mål per dag eller vecka som börjar om av sig självt.' },
      { title: 'Logga allteftersom', body: 'Tryck på en snabbåtgärd eller en widget varje gång du kommer framåt, och kolla din takt en gång i veckan.' },
    ],
    guideKicker: 'Guide',
    guideTitle: 'Så håller du dina nyårslöften',
    guideBody: 'Åtta forskningsbaserade vanor som hjälper dina nyårslöften att hålla längre än januari.',
    guideLink: 'Läs guiden',
    faqTitle: 'Frågor',
    faq: [
      { q: 'Hur följer jag upp mina nyårslöften?', a: 'Lägg till en tracker i appen Framsteg för varje nyårslöfte. Ge den ett målvärde, till exempel 24 böcker eller {money:5000}, och ett måldatum vid årets slut. Logga dina framsteg när du gör dem, så visar appen hur långt du har kommit och hur mycket som återstår att göra varje dag.' },
      { q: 'Vad är ett bra nyårslöfte?', a: 'Ett som går att mäta. Välj ett belopp och ett datum i stället för ”spara mer”. En stor studie av nyårslöften visade också att mål om att börja göra något fungerar bättre än mål om att sluta göra något, så ”ta en promenad varje dag” slår ”sitta still mindre”.' },
      { q: 'Vad gör jag om jag halkar efter?', a: 'Fortsätt. Din takt per dag uppdateras när du loggar, så du vet alltid vad som krävs för att komma ikapp. Om målet inte längre passar ditt år kan du ändra målvärdet eller flytta måldatumet. Ett mindre mål som du når är bättre än ett stort som du ger upp.' },
      { q: 'Kan jag följa ett nyårslöfte som återkommer varje dag eller vecka?', a: 'Ja. Ställ in trackern på att återställas varje dag, vecka eller månad, till exempel 8 glas vatten om dagen eller 3 träningspass i veckan. Den börjar om av sig själv och sparar varje tidigare period i historiken.' },
      { q: 'Måste jag börja den {date:01-01}?', a: 'Nej. En tracker kan börja vilken dag som helst, och takten räknas ut från de dagar du har kvar. Att börja i mitten av januari, eller i mars, fungerar lika bra.' },
    ],
    ctaTitle: 'Kom igång med dina nyårslöften för {year}',
    ctaBody: 'Appen Framsteg för iPhone, iPad och Mac.',
  },

  guide: {
    meta: {
      title: 'Så håller du dina nyårslöften {year}: 8 tips | Framsteg',
      description: 'Åtta forskningsbaserade sätt att hålla dina nyårslöften längre än januari: gör dem mätbara, planera takten, följ dina framsteg och kom igen efter ett snedsteg.',
    },
    name: 'Så håller du dem',
    h1: 'Så håller du dina nyårslöften',
    intro: 'I en stor studie uppgav 55 % av dem som hade gett nyårslöften att de hade hållit dem ett år senare. De här åtta vanorna hjälper dig att bli en av dem.',
    sections: [
      {
        title: 'Ge färre löften',
        body: ['Varje nyårslöfte konkurrerar om samma tid och viljestyrka. Välj ett till tre som betyder mest för dig i år och ge dem all din uppmärksamhet. Du kan lägga till fler när de första har blivit vanor.'],
      },
      {
        title: 'Börja med något i stället för att sluta med något',
        body: ['I en svensk studie med mer än 1 000 personer lyckades de som ville börja med något oftare efter ett år än de som försökte sluta med något: 59 % mot 47 % ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). ”Ta en promenad varje dag” fungerar bättre än ”sitta still mindre”.'],
      },
      {
        title: 'Gör om det till en siffra och ett datum',
        body: ['”Komma i form” är en önskan. ”150 träningspass till den {date:12-31}” är ett mål du kan följa upp. Målvärdet visar vad som räknas som klart, och datumet hur snabbt du behöver gå fram.'],
      },
      {
        title: 'Räkna ut takten',
        body: ['Dela målvärdet med antalet veckor eller dagar du har. Att spara {money:5000} på ett år blir ungefär {money:96} i veckan, och att läsa 24 böcker blir ungefär 20 sidor om dagen. En siffra per dag eller vecka är mycket lättare att agera på än en för hela året. Appen Framsteg räknar ut det åt dig och uppdaterar det varje gång du loggar.'],
      },
      {
        title: 'Följ dina framsteg',
        body: ['En genomgång av 138 studier visade att de som följde sina framsteg oftare nådde sina mål, och att effekten var större när de skrev ner framstegen eller delade dem med andra ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Logga dina framsteg direkt när du gör dem, medan de är färska.'],
      },
      {
        title: 'Planera när och var',
        body: ['Bestäm exakt när du ska göra det: ”Efter middagen läser jag i 20 minuter.” En genomgång av 94 studier visade att sådana om-så-planer har en medelstor till stor effekt på att nå mål ([Gollwitzer och Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). En påminnelse vid den tiden hjälper också.'],
      },
      {
        title: 'Ha det där du ser det',
        body: ['Ur syn, ur sinn. Lägg dina trackers i en widget på hemskärmen eller låsskärmen, så ser du hur det går varje gång du tar upp telefonen.'],
      },
      {
        title: 'Räkna med snedsteg och planera hur du kommer igen',
        body: ['Alla missar en dag ibland. Det viktiga är vad du gör sedan: försök att aldrig missa två gånger i rad. Om du halkar efter visar takten exakt vad som krävs för att komma ikapp. Och om målet inte längre passar ditt liv kan du ändra målvärdet eller datumet i stället för att ge upp.'],
      },
    ],
    templatesTitle: 'Börja med en mall',
  },

  templates: {
    savings: {
      meta: {
        title: 'Sparmål {year}: spara {money:5000} på ett år | Framsteg',
        description: 'Mall för ett nyårslöfte om att spara: spara {money:5000} under {year}, ungefär {money:96} i veckan. Se planen, lägg upp den i appen Framsteg och se sparandet växa.',
      },
      name: 'Spara pengar',
      card: 'Spara {money:5000} till årets slut',
      h1: 'Spara {money:5000} under {year}',
      intro: 'Ett sparmål är ett av de enklaste nyårslöftena att följa, eftersom varje insättning är en siffra. Så här lägger du upp det, och så mycket krävs varje månad, vecka och dag.',
      setup: 'Lägg till en tracker i din valuta med målvärdet {money:5000} och måldatumet {date:12-31}. Appen Framsteg visar då hur mycket du behöver lägga undan varje dag för att nå dit, och två snabbåtgärder loggar en insättning med ett tryck.',
      pace: [
        { label: 'Varje månad', value: '{money:417}' },
        { label: 'Varje vecka', value: '{money:96}' },
        { label: 'Varje dag', value: '{money:14}' },
      ],
      paceNote: 'Börjar du senare än den {date:01-01}? Appen Framsteg räknar ut takten från de dagar du har kvar.',
      tips: [
        { title: 'Betala dig själv först', body: 'Lägg upp en automatisk överföring på lönedagen och logga den i appen Framsteg samma dag.' },
        { title: 'Logga de små vinsterna', body: 'Pengar du behöll genom att hoppa över ett impulsköp räknas. För över dem till sparandet och logga dem.' },
        { title: 'Döp det efter anledningen', body: 'Döp trackern efter vad pengarna är till, till exempel Buffert eller Sommarresa. Ett mål med ett syfte är lättare att hålla fast vid.' },
      ],
      variant: { title: 'Testa 52-veckorsutmaningen', body: 'Spara {money:1} första veckan, {money:2} andra veckan och så vidare, upp till {money:52} vecka 52. Sätt målvärdet till summan, {money:1378}, och logga varje veckas belopp när du sparar det.' },
    },
    debt: {
      meta: {
        title: 'Betala av skulder: {money:6000} under {year} | Framsteg',
        description: 'Mall för ett nyårslöfte om att betala av skulder: {money:6000} under {year} med {money:500} i månaden. Logga varje inbetalning och se när du blir skuldfri.',
      },
      name: 'Betala av skulder',
      card: 'Betala av {money:6000} i skulder på ett år',
      h1: 'Betala av {money:6000} i skulder under {year}',
      intro: 'Att se en skuld krympa är en av de bästa drivkrafterna som finns. Följ hur mycket du har betalat av, så tar varje inbetalning dig framåt.',
      setup: 'Lägg till en tracker som räknar uppåt från {money:0} till beloppet du vill betala av, med måldatumet {date:12-31}, och logga varje inbetalning när du gör den. Vill du hellre se skulden minska? Ange det du är skyldig som startvärde och {money:0} som målvärde.',
      pace: [
        { label: 'Varje månad', value: '{money:500}' },
        { label: 'Varje vecka', value: '{money:115}' },
        { label: 'Varje dag', value: '{money:16}' },
      ],
      paceNote: 'Betalar du mer än minimibeloppet? Logga det extra också och se dagen då du blir klar rycka närmare.',
      tips: [
        { title: 'Välj en metod', body: 'Betala av den minsta skulden först för snabba vinster (snöbollsmetoden), eller den med högst ränta först för att betala mindre totalt (lavinmetoden).' },
        { title: 'En tracker per skuld', body: 'Följ varje kort eller lån för sig och samla dem i en kategori för att se alla tillsammans.' },
        { title: 'Logga inbetalningar på lönedagen', body: 'En månatlig påminnelse på lönedagen håller vanan vid liv.' },
      ],
      variant: { title: 'Skuldfri till ett visst datum', body: 'Har du ett datum i tankarna, till exempel före en flytt eller ett bröllop? Gör det till måldatum, så visar appen Framsteg hur mycket du behöver betala varje dag för att klara det.' },
    },
    reading: {
      meta: {
        title: 'Läsmål {year}: läs 24 böcker på ett år | Framsteg',
        description: 'Mall för ett nyårslöfte om att läsa mer: 24 böcker under {year}, två i månaden. Logga varje bok, se din takt och vet om du ligger i fas med ditt läsmål.',
      },
      name: 'Läs fler böcker',
      card: 'Läs 24 böcker i år',
      h1: 'Läs 24 böcker under {year}',
      intro: 'Två böcker i månaden blir 24 till årets slut. Logga varje bok du läser ut och se om du ligger före ditt läsmål eller behöver öka takten.',
      setup: 'Lägg till en tracker med enheten Böcker, målvärdet 24 och måldatumet {date:12-31}. Tryck på snabbåtgärden varje gång du läser ut en bok. Vill du hellre räkna sidor? Välj Sidor som enhet i stället.',
      pace: [
        { label: 'Varje månad', value: '2 böcker' },
        { label: 'Varje vecka', value: 'Ungefär 140 sidor' },
        { label: 'Varje dag', value: 'Ungefär 20 sidor' },
      ],
      paceNote: 'Sidantalen gäller böcker på ungefär 300 sidor.',
      tips: [
        { title: 'Läs vid samma tid varje dag', body: 'Tio sidor till morgonkaffet eller innan du somnar blir en bok i månaden.' },
        { title: 'Ha nästa bok redo', body: 'Välj nästa bok innan du är klar med den du läser, så blir det inget glapp mellan böckerna.' },
        { title: 'Räkna med ljudböcker', body: 'Att lyssna räknas. Det gör också en kort bok som får igång läsvanan igen.' },
      ],
      variant: { title: 'Gör det till en daglig vana', body: 'Välj Sidor som enhet, sätt målvärdet till 20 och låt trackern återställas varje dag. Den börjar om varje morgon.' },
    },
    running: {
      meta: {
        title: 'Spring {distance:1000} under {year}: löpmål | Framsteg',
        description: 'Mall för ett nyårslöfte om löpning: spring {distance:1000} under {year}, ungefär {distance:19.2} i veckan. Logga varje runda, se din takt och när du blir klar.',
      },
      name: 'Spring mer',
      card: 'Spring {distance:1000} på ett år',
      h1: 'Spring {distance:1000} under {year}',
      intro: '{distance:1000} på ett år låter mycket. Uppdelat blir det ungefär {distance:19.2} i veckan, eller tre eller fyra lugna rundor. Så här följer du det.',
      setup: 'Lägg till en tracker för din sträcka med målvärdet {distance:1000} och måldatumet {date:12-31}. Logga varje runda med en snabbåtgärd för din vanliga sträcka, eller skriv in exakt hur långt du sprang.',
      pace: [
        { label: 'Varje månad', value: '{distance:83.3}' },
        { label: 'Varje vecka', value: '{distance:19.2}' },
        { label: 'Varje dag', value: '{distance:2.7}' },
      ],
      paceNote: 'De flesta springer inte varje dag, så håll koll på veckosiffran och låt prognosen visa om du ligger i fas.',
      tips: [
        { title: 'Öka långsamt', body: 'Många tränare rekommenderar att du inte ökar veckodistansen med mer än ungefär 10 % åt gången.' },
        { title: 'Bestäm vad som räknas', body: 'Promenader, vandringar och löpning på löpband kan alla räknas mot ett distansmål. Bestäm i förväg vad du tar med.' },
        { title: 'Planera för sämre veckor', body: 'Semestrar och förkylningar händer. Lite extra under de bra veckorna ger dig ett försprång när du behöver vila.' },
      ],
      variant: { title: 'Räkna rundor i stället', body: 'Är du ny som löpare? Räkna rundor i stället för sträcka: välj Träningspass som enhet med målvärdet 150, ungefär tre i veckan.' },
    },
    water: {
      meta: {
        title: 'Drick mer vatten: 8 glas vatten om dagen | Framsteg',
        description: 'Mall för ett nyårslöfte om att dricka mer vatten: 8 glas om dagen, med en tracker som börjar om varje morgon. Logga ett glas med ett tryck i en widget eller i appen.',
      },
      name: 'Drick mer vatten',
      card: '8 glas om dagen, varje dag',
      h1: 'Drick 8 glas vatten om dagen',
      intro: 'Att dricka mer vatten är ett nyårslöfte du kan klara varenda dag. En tracker som återställs varje morgon ger dig ett nytt mål, och ett tryck loggar varje glas.',
      setup: 'Lägg till en tracker med enheten Glas och målvärdet 8, och ställ in den på att återställas varje dag. Med snabbåtgärder för ett och två glas och en widget på hemskärmen loggar du med ett enda tryck.',
      pace: [
        { label: 'Varje dag', value: '8 glas' },
        { label: 'Varje vecka', value: '56 glas' },
        { label: 'På ett år', value: '{n:2920} glas' },
      ],
      paceNote: 'Åtta glas är ett vanligt mål, inte en regel. Hur mycket du behöver beror på dig, så välj en siffra som passar dig.',
      tips: [
        { title: 'Ha en flaska inom synhåll', body: 'En full flaska på skrivbordet är den enklaste påminnelsen som finns.' },
        { title: 'Koppla det till sådant du redan gör', body: 'Ett glas när du vaknar, ett till varje måltid och ett när du kommer hem tar dig en bra bit på vägen.' },
        { title: 'Ställ in en påminnelse', body: 'En påminnelse på eftermiddagen räddar de dagar då du glömmer.' },
      ],
      variant: { title: 'Räkna flaskor i stället', body: 'Dricker du ur en flaska? Namnge en egen enhet, till exempel Flaskor, och sätt målvärdet till hur många du vill dricka varje dag.' },
    },
    weight: {
      meta: {
        title: 'Gå ner {weight:15|7} på sex månader: viktmål | Framsteg',
        description: 'Mall för ett nyårslöfte om att gå ner i vikt: {weight:15|7} till den {date:06-30} i en jämn takt. Logga din vikt och se om du ligger i fas med ditt mål.',
      },
      name: 'Gå ner i vikt',
      card: 'Gå ner {weight:15|7} på sex månader',
      h1: 'Gå ner {weight:15|7} på sex månader',
      intro: 'Ett viktmål fungerar bäst i en jämn takt. Logga din vikt en gång i veckan, så visar appen Framsteg hur långt du har kommit och om du ligger i fas med ditt måldatum.',
      setup: 'Ange din vikt i dag som startvärde och din målvikt som målvärde. Målvärdet är lägre, så trackern räknar nedåt. Ge den måldatumet {date:06-30} och logga varje vägning med Uppdatera värde.',
      pace: [
        { label: 'På sex månader', value: '{weight:15|7}' },
        { label: 'Varje månad', value: '{weight:2.5|1.2}' },
        { label: 'Varje vecka', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Hälsomyndigheter som brittiska NHS och amerikanska CDC rekommenderar en gradvis takt på ungefär 0,5 till 1 kg i veckan. Prata med din läkare om ett mål som passar dig.',
      tips: [
        { title: 'Väg dig samma dag varje vecka', body: 'Vikten går upp och ner från dag till dag. En vägning i veckan, vid samma tid på dagen, visar den verkliga trenden.' },
        { title: 'Titta på trenden, inte på dagen', body: 'Diagrammet på trackerns sida visar åt vilket håll det går, och det betyder mer än en enskild registrering.' },
        { title: 'Följ vanorna också', body: 'Lägg till trackers för det som tar dig dit, till exempel träningspass i veckan eller steg om dagen.' },
      ],
      variant: { title: 'Följ det du gör i stället', body: 'Om vågen inte motiverar dig kan du följa dina vanor i stället: träningspass i veckan, steg om dagen eller hemlagade måltider i veckan, var och en med sin egen återställning.' },
    },
    habits: {
      meta: {
        title: 'Habit tracker: träna 3 gånger i veckan under {year} | Framsteg',
        description: 'Mall för ett nyårslöfte om en ny vana: träna tre gånger i veckan med en tracker som börjar om varje vecka. Fungerar för alla vanor, från meditation till piano.',
      },
      name: 'Skapa en vana',
      card: 'Träna tre gånger i veckan',
      h1: 'Träna tre gånger i veckan',
      intro: 'Vanor byggs vecka för vecka. En tracker som återställs varje vecka ger dig ett litet, tydligt mål, och historiken visar varje vecka du har klarat det.',
      setup: 'Lägg till en tracker med enheten Träningspass och målvärdet 3, och ställ in den på att återställas varje vecka. Med en snabbåtgärd som lägger till ett loggar du ett träningspass med ett enda tryck.',
      pace: [
        { label: 'Varje vecka', value: '3 träningspass' },
        { label: 'Varje månad', value: 'Ungefär 13 träningspass' },
        { label: 'På ett år', value: '156 träningspass' },
      ],
      paceNote: 'Varje veckas summa sparas i trackerns historik, så att du kan se tillbaka på ett helt år av veckor.',
      tips: [
        { title: 'Börja mindre än du tror', body: 'Två träningspass i veckan som du aldrig missar slår fem som du inte orkar hålla. Höj målvärdet när det känns lätt.' },
        { title: 'Skriv in det i kalendern', body: 'Välj dagar och tid, och ställ in en påminnelse för dem.' },
        { title: 'Missa aldrig två gånger', body: 'Ett missat träningspass är en tillfällighet. Gör nästa, så håller vanan i sig.' },
      ],
      variant: { title: 'Alla vanor fungerar på samma sätt', body: 'Öva på ett instrument 150 minuter i veckan, meditera 10 minuter om dagen eller plugga ett språk 5 dagar i veckan. Välj enhet, målvärde och hur ofta trackern ska återställas.' },
    },
  },

  labels: {
    kicker: 'Mall för nyårslöfte',
    setupTitle: 'Lägg upp det i appen Framsteg',
    paceTitle: 'Vad som krävs',
    tipsTitle: 'Tips för att hålla i',
    moreTitle: 'Fler mallar för nyårslöften',
    guideLink: 'Så håller du dina nyårslöften',
  },

  // The app's own Swedish strings for the Add Tracker screen; tracker names from its onboarding.
  app: {
    addTracker: 'Lägg till tracker',
    name: 'Namn',
    unit: 'Enhet',
    initialValue: 'Startvärde',
    targetValue: 'Målvärde',
    dueDate: 'Måldatum',
    start: 'Start',
    resets: 'Återställning',
    daily: 'Dagligen',
    weekly: 'Veckovis',
    quickActions: 'Snabbåtgärder',
    addAmount: 'Lägg till {amount}',
    units: { books: 'Böcker', glasses: 'Glas', workouts: 'Träningspass', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Sparande', debt: 'Avbetald skuld', books: 'Lästa böcker', water: 'Vatten', workouts: 'Träningspass' },
  },
};

export default content;
