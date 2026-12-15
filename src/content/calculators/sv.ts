// Gratis räknare, Swedish. Voice ("du"), the app's name (appen Framsteg) and
// terms (tracker, målvärde, måldatum, snabbåtgärder) as in sv.ts; the Add
// Tracker card uses the app's own Swedish labels. Amounts are in kronor and
// metric units through the build tokens. Search terms: sparräknare, räkna ut
// sparande, sparmål, betala av skulder, snöbollsmetoden, lavinmetoden,
// läsmål, hur mycket vatten per dag, målvikt.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Gratis räknare för dina mål: spara, skulder, läsning | Framsteg',
      description: 'Gratis räknare för dina mål: hur mycket du ska spara, när du blir skuldfri, sidor om dagen, löpdistans i veckan, vatten om dagen och när du når din målvikt.',
    },
    name: 'Räknare',
    h1: 'Gratis räknare för dina mål',
    intro: 'Gör om ett mål till en plan. Varje räknare visar vad som krävs varje månad, vecka eller dag, och hur du följer det i appen Framsteg.',
    resolutionsTitle: 'Planerar du dina nyårslöften?',
    resolutionsBody: 'Varje räknare hör ihop med en mall för nyårslöften, med värdena du anger i appen Framsteg och tips för att hålla i.',
    resolutionsLink: 'Se mallarna för nyårslöften',
    ctaTitle: 'Nå dina mål med appen Framsteg',
    ctaBody: 'Appen Framsteg för iPhone, iPad och Mac.',
  },

  fromResolutions: {
    title: 'Räkna ut dina egna siffror',
    body: 'Gratis räknare för att spara, betala av skulder, läsa, springa, dricka vatten och nå en målvikt.',
  },

  savings: {
    meta: {
      title: 'Sparräknare: hur mycket ska jag spara i månaden? | Framsteg',
      description: 'Räkna ut hur mycket du behöver spara varje månad, vecka och dag för att nå ditt sparmål till ett visst datum, med eller utan ränta. Följ det sedan i appen Framsteg.',
    },
    name: 'Sparräknare',
    card: 'Hur mycket du ska spara varje månad för att nå ett mål i tid',
    h1: 'Sparräknare för ditt sparmål',
    intro: 'Ange hur mycket du vill spara och när du behöver pengarna. Se vad som krävs varje månad, vecka och dag, och lägg upp en tracker som tar dig dit.',
    templateCta: 'Räkna ut din egen sparplan med sparräknaren',
    trackBody: 'Lägg till en tracker med de här värdena. Appen Framsteg visar hur mycket du ska lägga undan varje dag, uppdaterar det varje gång du loggar en insättning och visar om du ligger i fas.',
    howTitle: 'Så fungerar räknaren',
    how: [
      'Den tar det som återstår att spara, alltså ditt sparmål minus det du redan har sparat, och fördelar det över tiden fram till måldatumet. Att spara {money:5000} från den {date:01-01} till den {date:12-31} blir ungefär {money:417} i månaden, {money:96} i veckan eller {money:14} om dagen.',
      'Om du anger en ränta utgår räknaren från att räntan läggs till varje månad och blir kvar på kontot, så att du behöver sätta in lite mindre. Beloppen avrundas uppåt, så att du blir klar i tid.',
    ],
    faq: [
      { q: 'Hur mycket ska jag spara varje månad?', a: 'Ta ditt sparmål, dra av det du redan har sparat och dela med antalet månader du har kvar. Räknaren gör det åt dig och visar också beloppen per vecka och dag, som kan kännas lättare att hantera.' },
      { q: 'Hur sparar jag {money:5000} på ett år?', a: 'Lägg undan ungefär {money:417} i månaden, {money:96} i veckan eller {money:14} om dagen. En automatisk överföring på lönedagen gör sparandet till en självklarhet, och en tracker i appen Framsteg visar om du ligger före eller efter.' },
      { q: 'Vad händer om jag börjar sent eller missar en månad?', a: 'Ändra startdatumet så räknar räknaren ut det nya beloppet från tiden du har kvar. I appen Framsteg uppdateras takten per dag varje gång du loggar, så du vet alltid vad som krävs för att komma ikapp.' },
    ],
    fields: {
      goal: 'Sparmål',
      saved: 'Sparat hittills',
      rate: 'Ränta',
      rateHint: 'Den effektiva årsräntan på ditt sparkonto.',
    },
    out: {
      label: 'Spara varje månad',
      sentence: 'Spara {month} i månaden från och med den {start} för att nå {goal} senast den {due}.',
      interest: 'Intjänad ränta',
      done: 'Du har redan sparat {goal}. Dags för ett större mål?',
    },
  },

  debt: {
    meta: {
      title: 'Skuldräknare: snöbollsmetoden eller lavinmetoden | Framsteg',
      description: 'Jämför snöbollsmetoden och lavinmetoden: se när du blir skuldfri, hur mycket ränta du betalar och vilken skuld du ska betala av först.',
    },
    name: 'Skuldräknare',
    card: 'Snöboll eller lavin: när du blir skuldfri',
    h1: 'Skuldräknare: snöbollsmetoden eller lavinmetoden?',
    intro: 'Lista dina skulder och hur mycket du kan betala varje månad. Se när du blir skuldfri med varje metod, hur mycket ränta du betalar och vilken skuld du ska ta itu med först.',
    templateCta: 'Jämför snöboll och lavin med skuldräknaren',
    trackBody: 'Lägg till en tracker med de här värdena och logga varje inbetalning när du gör den. Appen Framsteg visar hur långt du har kommit och om du ligger i fas för att bli skuldfri i tid. Vill du hellre följa varje skuld för sig? Lägg till en tracker per skuld och samla dem i en kategori.',
    howTitle: 'Snöboll eller lavin?',
    how: [
      'Med båda metoderna betalar du minimibeloppet på varje skuld och lägger resten av månadsbudgeten på en skuld i taget. När den skulden är betald går beloppet vidare till nästa, så att du betalar samma summa varje månad tills du är skuldfri.',
      'Snöbollsmetoden betalar av den minsta skulden först. Du blir av med din första skuld snabbare, och de snabba vinsterna hjälper många att hålla i. Lavinmetoden betalar av skulden med högst ränta först, så att du betalar mindre ränta totalt.',
      'Räknaren lägger på räntan för varje skuld månadsvis och utgår från att du inte lånar mer. Långivarens exakta siffror kan skilja sig något.',
    ],
    faq: [
      { q: 'Vad är snöbollsmetoden?', a: 'Du betalar minimibeloppet på varje skuld och lägger alla extra pengar på den minsta skulden. När den är betald går beloppet vidare till den näst minsta, så att dina inbetalningar växer som en snöboll.' },
      { q: 'Vad är lavinmetoden?', a: 'Du betalar minimibeloppet på varje skuld och lägger alla extra pengar på skulden med högst ränta. Det kostar minst i ränta, eftersom den dyraste skulden försvinner först.' },
      { q: 'Vilken metod är bäst?', a: 'Lavinmetoden kostar lika mycket eller mindre i ränta. Snöbollsmetoden ger dig snabbare vinster. Den bästa metoden är den du håller fast vid, så om skillnaden i ränta är liten kan de tidiga vinsterna vara värda det.' },
    ],
    fields: {
      debts: 'Dina skulder',
      name: 'Namn',
      balance: 'Skuld',
      rate: 'Ränta',
      minimum: 'Minimibelopp',
      samples: ['Kreditkort', 'Billån', 'Privatlån'],
      newName: 'Skuld {n}',
      add: 'Lägg till en skuld',
      remove: 'Ta bort {name}',
      extra: 'Extra inbetalning varje månad',
      extraHint: 'Utöver dina minimibelopp.',
    },
    out: {
      budget: 'Du betalar totalt {amount} i månaden.',
      snowball: 'Snöboll',
      snowballHint: 'Minsta skulden först',
      avalanche: 'Lavin',
      avalancheHint: 'Högsta räntan först',
      debtFree: 'Skuldfri',
      time: 'Tid',
      interest: 'Total ränta',
      first: 'Första skulden betald',
      order: 'Ordning',
      saves: 'Med lavinmetoden sparar du {amount} i ränta.',
      sooner: 'Med snöbollsmetoden är din första skuld betald {time} tidigare.',
      same: 'Båda metoderna betalar av de här skulderna i samma ordning, så resultatet blir detsamma.',
      never: 'De här inbetalningarna täcker inte räntan, så skulden fortsätter att växa. Höj den extra inbetalningen eller minimibeloppen.',
      tooLong: 'Med de här inbetalningarna skulle det ta mer än 50 år. Prova en större extra inbetalning.',
      incomplete: 'Ange skuld, ränta och minimibelopp för varje skuld.',
    },
  },

  reading: {
    meta: {
      title: 'Läsmålsräknare: hur många sidor om dagen? | Framsteg',
      description: 'Ta reda på hur många sidor om dagen du behöver läsa för att nå ditt läsmål, oavsett om det är 12, 24 eller 52 böcker i år, och hur lång tid det tar varje dag.',
    },
    name: 'Läsmålsräknare',
    card: 'Sidor om dagen för att nå ditt läsmål',
    h1: 'Läsmålsräknare',
    intro: 'Ange hur många böcker du vill läsa och till när. Se hur många sidor om dagen som krävs, hur lång tid det tar och hur ofta du läser ut en bok.',
    templateCta: 'Räkna ut dina sidor om dagen med läsmålsräknaren',
    trackBody: 'Lägg till en tracker med de här värdena och tryck på snabbåtgärden varje gång du läser ut en bok. Appen Framsteg visar om du ligger före ditt läsmål eller behöver öka takten.',
    howTitle: 'Så fungerar räknaren',
    how: [
      'Den multiplicerar böckerna du har kvar med deras genomsnittliga längd och delar sedan sidorna med antalet dagar fram till måldatumet. 24 böcker på 300 sidor på ett år blir {n:7200} sidor, eller ungefär 20 sidor om dagen.',
      'Lästiden räknas ut från din läshastighet. 40 sidor i timmen är en lugn takt för en vanlig roman; ta tid på dig själv i tio minuter för att hitta din egen.',
    ],
    faq: [
      { q: 'Hur många sidor om dagen för att läsa 52 böcker på ett år?', a: 'Ungefär 43 sidor om dagen, om dina böcker i snitt har 300 sidor. Med 40 sidor i timmen blir det drygt en timme om dagen.' },
      { q: 'Hur många böcker kan jag läsa på ett år?', a: '20 sidor om dagen blir ungefär 24 böcker på 300 sidor på ett år. Tio sidor om dagen blir ungefär 12 böcker.' },
      { q: 'Räknas ljudböcker?', a: 'Det är ditt mål, så du bestämmer. Många läsare räknar med dem. Logga dem i samma tracker, eller lägg till en till för lyssnandet.' },
    ],
    fields: {
      books: 'Böcker att läsa',
      pages: 'Sidor per bok',
      read: 'Lästa böcker hittills',
      speed: 'Läshastighet',
      speedHint: 'Sidor i timmen.',
    },
    out: {
      label: 'Läs varje dag',
      sentence: 'Läs {pages} om dagen för att läsa ut {books} senast den {due}.',
      minutes: 'Lästid per dag',
      month: 'Böcker i månaden',
      everyBook: 'Tid per bok',
      done: 'Du har redan läst {books}. Dags för ett större mål?',
    },
  },

  running: {
    meta: {
      title: 'Löpmålsräknare: planera din distans för året | Framsteg',
      description: 'Gör om ett löpmål för året, till exempel {distance:1000}, till en distans per vecka och per runda, med en plan för att öka i lagom takt.',
    },
    name: 'Löpmålsräknare',
    card: 'Veckodistans för ditt löpmål för året',
    h1: 'Löpmålsräknare',
    intro: 'Ange ditt distansmål och hur ofta du springer. Se hur långt du ska springa varje vecka och varje runda, och hur du bygger upp dig dit.',
    templateCta: 'Planera din veckodistans med löpmålsräknaren',
    trackBody: 'Lägg till en tracker med de här värdena och logga varje runda med en snabbåtgärd. Appen Framsteg visar din takt och om du ligger i fas för att bli klar i tid.',
    howTitle: 'Så fungerar räknaren',
    how: [
      'Den delar distansen du har kvar med antalet veckor fram till måldatumet och sedan med antalet rundor du springer i veckan. Att springa {distance:1000} på ett år blir ungefär {distance:19.2} i veckan, eller {distance:6.4} per runda med tre rundor i veckan.',
      'Springer du kortare än så i dag? Ange din nuvarande veckodistans för att få en upptrappningsplan. Många tränare rekommenderar att du inte ökar med mer än ungefär 10 % i veckan, så planen ökar i den takten och håller sedan en jämn veckodistans som ändå tar dig i mål i tid.',
    ],
    faq: [
      { q: 'Hur långt i veckan är {distance:1000} på ett år?', a: 'Ungefär {distance:19.2} i veckan, eller {distance:2.7} om dagen. Tre rundor i veckan på ungefär {distance:6.4} var tar dig dit.' },
      { q: 'Hur snabbt ska jag öka min veckodistans?', a: 'En vanlig riktlinje är högst ungefär 10 % i veckan, med en lättare vecka med några veckors mellanrum. Öka långsamt och lyssna på kroppen.' },
      { q: 'Räknas promenader mot ett löpmål?', a: 'Det är ditt mål, så du bestämmer. Promenader, vandringar och löpning på löpband kan alla räknas. Bestäm i förväg vad du tar med, och logga det i samma tracker.' },
    ],
    fields: {
      goal: 'Distansmål',
      done: 'Redan sprunget',
      runs: 'Rundor i veckan',
      now: 'Hur långt du springer i veckan nu',
      nowHint: 'För en plan som bygger upp dig till ditt mål.',
    },
    out: {
      label: 'Spring varje vecka',
      sentence: 'Spring {week} i veckan för att klara {goal} senast den {due}.',
      perRun: 'Per runda',
      ramp: 'Springer du {now} i veckan nu? Öka med ungefär 10 % i veckan, så är du uppe i {target} i veckan den {date}. Håll den nivån, så blir du klar i tid.',
      rampTooShort: 'Med 10 % ökning i veckan från {now} når du inte målet till den {due}. Prova ett senare datum eller en kortare distans.',
      already: 'Med {now} i veckan springer du redan tillräckligt för att bli klar i tid.',
      done: 'Du har redan sprungit {goal}. Dags för ett större mål?',
    },
    tracker: { mile: 'Sprungna miles', kilometer: 'Sprungna kilometer' },
  },

  water: {
    meta: {
      title: 'Vattenräknare: hur mycket vatten per dag? | Framsteg',
      description: 'Räkna ut ungefär hur mycket vatten du bör dricka per dag utifrån din vikt och hur mycket du tränar, och hur många glas det blir. Följ det sedan i appen Framsteg.',
    },
    name: 'Vattenräknare',
    card: 'Hur mycket vatten du bör dricka om dagen',
    h1: 'Vattenräknare',
    intro: 'Ange din vikt och hur mycket du tränar. Se ungefär hur mycket vatten du bör dricka varje dag, och hur många glas det blir.',
    templateCta: 'Hitta ditt dagliga mål med vattenräknaren',
    trackBody: 'Lägg till en tracker med de här värdena. Den börjar om varje morgon, och en snabbåtgärd eller en widget loggar varje glas med ett tryck.',
    howTitle: 'Så fungerar räknaren',
    how: [
      'Den utgår från en vanlig tumregel: ungefär 33 ml vatten per kilo kroppsvikt. Den lägger till {volume:12|350} för varje halvtimme träning, och {volume:17|500} om det är varmt eller om du svettas mycket.',
      'Som jämförelse anger [US National Academies](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) det totala vätskebehovet till ungefär {volume:91|2700} om dagen för kvinnor och {volume:125|3700} för män, varav ungefär 80 % kommer från dryck och resten från maten.',
      'Det här är en uppskattning för friska vuxna, inte medicinsk rådgivning. För de flesta är törsten en bra vägledning. Om du har en hjärt- eller njursjukdom, eller är gravid eller ammar, fråga din läkare hur mycket som är rätt för dig.',
    ],
    faq: [
      { q: 'Hur mycket vatten ska jag dricka per dag?', a: 'Det beror på din storlek, hur aktiv du är och vädret. En vanlig uppskattning är ungefär 33 ml per kilo kroppsvikt: omkring {volume:80|2300} för den som väger {weight:160|70}, plus mer när du tränar.' },
      { q: 'Räknas kaffe och te?', a: 'Ja. Vatten, mjölk, te och kaffe räknas alla in i den vätska du behöver, och det gör även vattnet i mat som frukt, grönsaker och soppa.' },
      { q: 'Hur kan jag dricka mer vatten?', a: 'Ha en flaska inom synhåll, drick ett glas till varje måltid och logga varje glas i appen Framsteg. När du ser hur många glas som är kvar för dagen blir det lättare att ta nästa.' },
    ],
    fields: {
      weight: 'Din vikt',
      exercise: 'Träning per dag',
      exerciseHint: 'I minuter.',
      hot: 'Det är varmt där jag bor, eller jag svettas mycket',
      glass: 'Glasstorlek',
    },
    out: {
      label: 'Drick varje dag',
      sentence: 'Sikta på ungefär {total} om dagen: {glasses} à {size}.',
      base: 'För din vikt',
      exercise: 'För träning',
      hot: 'För värmen',
      glasses: 'Glas om dagen',
      note: 'En uppskattning för friska vuxna. Du får också i dig vatten från maten, och törsten är en bra vägledning.',
    },
  },

  weight: {
    meta: {
      title: 'Målviktsräknare: när når jag min målvikt? | Framsteg',
      description: 'Ta reda på vilket datum du når din målvikt i en jämn takt. Ange din vikt, ditt mål och en takt per vecka, och följ sedan vikten i appen Framsteg.',
    },
    name: 'Målviktsräknare',
    card: 'Datumet då du når din målvikt',
    h1: 'När når jag min målvikt?',
    intro: 'Ange din nuvarande vikt, ditt mål och en takt per vecka. Se vilket datum du når dit, och lägg upp en tracker för att följa dina framsteg.',
    templateCta: 'Hitta ditt måldatum med målviktsräknaren',
    trackBody: 'Lägg till en tracker med de här värdena och logga din vikt en gång i veckan. Appen Framsteg visar hur långt du har kommit och om du ligger i fas med ditt måldatum.',
    howTitle: 'Så fungerar räknaren',
    how: [
      'Den delar vikten du vill gå ner med din takt per vecka för att få fram antalet veckor, och räknar sedan veckorna från ditt startdatum. Att gå ner {weight:20|10} med {weight:1|0.5} i veckan tar 20 veckor, ungefär fyra och en halv månad.',
      'Verkliga framsteg följer inte en rak linje. Vikten går upp och ner från dag till dag, så väg dig en gång i veckan, vid samma tid på dagen, och titta på trenden.',
      'Hälsomyndigheter som brittiska NHS och amerikanska CDC rekommenderar att gå ner ungefär 0,5 till 1 kg i veckan. Den här räknaren är inte medicinsk rådgivning; prata med din läkare om ett mål och en takt som passar dig.',
    ],
    faq: [
      { q: 'Hur lång tid tar det att gå ner {weight:20|10}?', a: 'Med {weight:1|0.5} i veckan ungefär 20 veckor, eller fyra och en halv månad. Med {weight:2|1} i veckan ungefär 10 veckor.' },
      { q: 'Kan jag använda den för att gå upp i vikt?', a: 'Ja. Ange ett mål över din nuvarande vikt, så visar räknaren när du når dit i din takt per vecka.' },
      { q: 'Varför går vikten inte ner varje vecka?', a: 'Variationer i vätska, salt och mat från dag till dag kan dölja dina framsteg i en vecka eller två. Titta på trenden över en månad; diagrammet i appen Framsteg visar åt vilket håll det går.' },
    ],
    fields: {
      current: 'Nuvarande vikt',
      goal: 'Målvikt',
      pace: 'Takt',
      perWeek: '{amount} i veckan',
    },
    out: {
      label: 'Du når ditt mål',
      sentence: 'Med {pace} i veckan når du {goal} den {date}.',
      lose: 'Viktnedgång',
      gain: 'Viktuppgång',
      note: 'NHS och CDC rekommenderar ungefär 0,5 till 1 kg i veckan. Prata med din läkare om ett mål som passar dig.',
      same: 'Du har redan nått din målvikt.',
    },
  },

  labels: {
    kicker: 'Gratis räknare',
    start: 'Startdatum',
    due: 'Måldatum',
    unit: 'Enhet',
    optional: '(valfritt)',
    resultTitle: 'Din plan',
    trackTitle: 'Följ det i appen Framsteg',
    templateLink: 'Mall för nyårslöfte: {name}',
    moreTitle: 'Fler gratis räknare',
    faqTitle: 'Frågor',
    noscript: 'Den här räknaren kräver JavaScript. Aktivera det i webbläsaren för att se din plan.',
    per: { month: 'Varje månad', week: 'Varje vecka', day: 'Varje dag' },
    timeLeft: 'Tid kvar',
    dateOrder: 'Välj ett måldatum efter startdatumet.',
    number: 'Ange ett tal större än noll.',
    counts: {
      pages: { one: '{n} sida', other: '{n} sidor' },
      books: { one: '{n} bok', other: '{n} böcker' },
      glasses: { one: '{n} glas', other: '{n} glas' },
    },
  },
};

export default content;
