// Gratis calculators, Dutch. Voice "je", as on Apple's Dutch pages; tracker words
// (doelwaarde, deadline, snelle actie) match the rest of the Dutch site, and the
// Add Tracker card uses the app's own Dutch labels; running text names the app
// "de app Vooruitgang". Health notes point to the huisarts. Search terms: spaarcalculator, hoeveel per maand sparen, schulden
// aflossen, sneeuwbalmethode, lawinemethode, leesdoel, pagina's per dag,
// hardloopdoel, hoeveel water per dag drinken, streefgewicht berekenen.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Gratis calculators: sparen, schulden, lezen en meer | Vooruitgang',
      description: 'Gratis calculators voor je doelen: hoeveel je moet sparen, wanneer je schuldenvrij bent, pagina’s per dag, kilometers per week, water per dag en je streefgewicht.',
    },
    name: 'Calculators',
    h1: 'Gratis calculators voor je doelen',
    intro: 'Maak van een doel een plan. Elke calculator berekent wat het per maand, week of dag vraagt, en laat zien hoe je het bijhoudt in de app Vooruitgang.',
    resolutionsTitle: 'Ben je je goede voornemens aan het plannen?',
    resolutionsBody: 'Bij elke calculator hoort een sjabloon voor goede voornemens, met de waarden die je in de app Vooruitgang invult en tips om het vol te houden.',
    resolutionsLink: 'Bekijk de sjablonen',
    ctaTitle: 'Haal je doelen met de app Vooruitgang',
    ctaBody: 'Vooruitgang voor iPhone, iPad en Mac.',
  },

  fromResolutions: {
    title: 'Reken je eigen cijfers uit',
    body: 'Gratis calculators voor sparen, schulden aflossen, lezen, hardlopen, water drinken en je streefgewicht.',
  },

  savings: {
    meta: {
      title: 'Spaarcalculator: hoeveel per maand sparen? | Vooruitgang',
      description: 'Bereken hoeveel je per maand, week en dag moet sparen om je spaardoel op tijd te halen, met of zonder rente. Houd het daarna bij in de app Vooruitgang.',
    },
    name: 'Spaarcalculator',
    card: 'Hoeveel je per maand moet sparen om je doel op tijd te halen',
    h1: 'Spaarcalculator: hoeveel moet ik sparen?',
    intro: 'Vul in hoeveel je wilt sparen en wanneer je het nodig hebt. Zie wat het per maand, week en dag vraagt, en stel een tracker in om er te komen.',
    templateCta: 'Reken je eigen spaarplan uit met de spaarcalculator',
    trackBody: 'Voeg een tracker toe met deze waarden. De app Vooruitgang laat zien hoeveel je elke dag opzij moet zetten, werkt dat bij met elke storting die je vastlegt en vertelt je of je op schema ligt.',
    howTitle: 'Zo werkt de calculator',
    how: [
      'Hij neemt wat je nog moet sparen, je doel min wat je al hebt gespaard, en verdeelt dat over de tijd tot je streefdatum. {money:5000} sparen van {date:01-01} tot {date:12-31} komt neer op ongeveer {money:417} per maand, {money:96} per week of {money:14} per dag.',
      'Vul je een rente in, dan gaat de calculator ervan uit dat de rente elke maand wordt bijgeschreven en op de rekening blijft staan, zodat je zelf iets minder hoeft in te leggen. Bedragen worden naar boven afgerond, zodat je op tijd klaar bent.',
    ],
    faq: [
      { q: 'Hoeveel moet ik per maand sparen?', a: 'Neem je doel, trek af wat je al hebt gespaard en deel de rest door het aantal maanden dat je nog hebt. De calculator doet dit voor je en laat ook de bedragen per week en per dag zien, die vaak beter te behappen voelen.' },
      { q: 'Hoe spaar ik {money:5000} in een jaar?', a: 'Zet ongeveer {money:417} per maand, {money:96} per week of {money:14} per dag opzij. Met een automatische overboeking op de dag dat je salaris binnenkomt, wordt sparen vanzelfsprekend, en een tracker in de app Vooruitgang laat zien of je voor- of achterloopt.' },
      { q: 'Wat als ik later begin of een maand oversla?', a: 'Pas de startdatum aan, en de calculator berekent het nieuwe bedrag op basis van de tijd die je nog hebt. In de app Vooruitgang wordt het dagtempo bij elke invoer bijgewerkt, zodat je altijd weet wat er nodig is om bij te komen.' },
    ],
    fields: {
      goal: 'Spaardoel',
      saved: 'Al gespaard',
      rate: 'Rente',
      rateHint: 'De rente per jaar op je spaarrekening.',
    },
    out: {
      label: 'Per maand sparen',
      sentence: 'Spaar {month} per maand vanaf {start} om {goal} te halen op {due}.',
      interest: 'Ontvangen rente',
      done: 'Je hebt al {goal} gespaard. Tijd voor een groter doel?',
    },
  },

  debt: {
    meta: {
      title: 'Aflossingscalculator: sneeuwbal- of lawinemethode | Vooruitgang',
      description: 'Vergelijk de sneeuwbal- en de lawinemethode: zie wanneer je schuldenvrij bent, hoeveel rente je betaalt en welke schuld je het eerst aflost.',
    },
    name: 'Aflossingscalculator',
    card: 'Sneeuwbal of lawine: wanneer je schuldenvrij bent',
    h1: 'Schulden aflossen: sneeuwbal- of lawinemethode?',
    intro: 'Zet je schulden op een rij en vul in hoeveel je per maand kunt betalen. Zie wanneer je met elke methode schuldenvrij bent, hoeveel rente je betaalt en welke schuld je het eerst aanpakt.',
    templateCta: 'Vergelijk sneeuwbal en lawine met de aflossingscalculator',
    trackBody: 'Voeg een tracker toe met deze waarden en leg elke betaling vast zodra je die doet. De app Vooruitgang laat zien hoe ver je bent en of je op schema ligt om op tijd schuldenvrij te zijn. Volg je liever elke schuld apart? Voeg dan per schuld een tracker toe en groepeer ze in een categorie.',
    howTitle: 'Sneeuwbal of lawine?',
    how: [
      'Bij beide methoden betaal je op elke schuld het minimum en zet je de rest van je maandbudget in op één schuld tegelijk. Is die afgelost, dan schuift dat bedrag door naar de volgende, zodat je elke maand hetzelfde bedrag betaalt tot je schuldenvrij bent.',
      'De sneeuwbalmethode lost eerst het kleinste saldo af. Je eerste schuld is sneller weg, en die snelle successen helpen veel mensen om door te zetten. De lawinemethode lost eerst de schuld met de hoogste rente af, zodat je in totaal minder rente betaalt.',
      'De calculator rekent de rente op elke schuld per maand en gaat ervan uit dat je niets bij leent. De precieze bedragen van je bank of kredietverstrekker kunnen iets afwijken.',
    ],
    faq: [
      { q: 'Wat is de sneeuwbalmethode?', a: 'Je betaalt op elke schuld het minimum en zet al het extra geld in op het kleinste saldo. Is dat afgelost, dan schuift die betaling door naar het op één na kleinste saldo, zodat je aflossingen groeien als een sneeuwbal.' },
      { q: 'Wat is de lawinemethode?', a: 'Je betaalt op elke schuld het minimum en zet al het extra geld in op de schuld met de hoogste rente. Zo betaal je het minst aan rente, omdat de duurste schuld als eerste verdwijnt.' },
      { q: 'Welke methode is beter?', a: 'De lawinemethode kost evenveel of minder rente. De sneeuwbalmethode geeft je sneller succes. De beste methode is de methode die je volhoudt, dus als het verschil in rente klein is, kunnen die vroege successen het waard zijn.' },
    ],
    fields: {
      debts: 'Je schulden',
      name: 'Naam',
      balance: 'Saldo',
      rate: 'Rente',
      minimum: 'Minimale aflossing',
      samples: ['Creditcard', 'Autolening', 'Persoonlijke lening'],
      newName: 'Schuld {n}',
      add: 'Schuld toevoegen',
      remove: '{name} verwijderen',
      extra: 'Extra aflossing per maand',
      extraHint: 'Bovenop je minimale aflossingen.',
    },
    out: {
      budget: 'Je betaalt in totaal {amount} per maand.',
      snowball: 'Sneeuwbal',
      snowballHint: 'Kleinste saldo eerst',
      avalanche: 'Lawine',
      avalancheHint: 'Hoogste rente eerst',
      debtFree: 'Schuldenvrij',
      time: 'Duur',
      interest: 'Totale rente',
      first: 'Eerste schuld afgelost',
      order: 'Volgorde',
      saves: 'Met de lawinemethode bespaar je {amount} aan rente.',
      sooner: 'Met de sneeuwbalmethode is je eerste schuld {time} eerder afgelost.',
      same: 'Beide methoden lossen deze schulden in dezelfde volgorde af, dus de uitkomst is gelijk.',
      never: 'Deze betalingen dekken de rente niet, dus het saldo blijft groeien. Verhoog de extra aflossing of de minimale aflossingen.',
      tooLong: 'Met deze betalingen zou het meer dan 50 jaar duren. Probeer een hogere extra aflossing.',
      incomplete: 'Vul voor elke schuld een saldo, een rente en een minimale aflossing in.',
    },
  },

  reading: {
    meta: {
      title: 'Leesdoel berekenen: hoeveel pagina’s per dag? | Vooruitgang',
      description: 'Bereken hoeveel pagina’s per dag je nodig hebt voor je leesdoel, of dat nu 12, 24 of 52 boeken per jaar is, en hoeveel tijd dat per dag kost.',
    },
    name: 'Leesdoelcalculator',
    card: 'Pagina’s per dag voor je leesdoel',
    h1: 'Leesdoel berekenen',
    intro: 'Vul in hoeveel boeken je wilt lezen en wanneer. Zie hoeveel pagina’s per dag dat is, hoeveel tijd het kost en hoe vaak je een boek uitleest.',
    templateCta: 'Bereken je pagina’s per dag met de leesdoelcalculator',
    trackBody: 'Voeg een tracker toe met deze waarden en tik op de snelle actie telkens als je een boek uit hebt. De app Vooruitgang laat zien of je voorloopt op je leesdoel of een tandje bij moet zetten.',
    howTitle: 'Zo werkt de calculator',
    how: [
      'Hij vermenigvuldigt de boeken die je nog wilt lezen met hun gemiddelde lengte en deelt het aantal pagina’s door de dagen tot je streefdatum. 24 boeken van 300 pagina’s in een jaar is {n:7200} pagina’s, oftewel ongeveer 20 pagina’s per dag.',
      'De leestijd volgt uit je leessnelheid. 40 pagina’s per uur is een rustig tempo voor een gemiddelde roman; klok jezelf tien minuten om je eigen tempo te vinden.',
    ],
    faq: [
      { q: 'Hoeveel pagina’s per dag voor 52 boeken per jaar?', a: 'Ongeveer 43 pagina’s per dag, als je boeken gemiddeld 300 pagina’s hebben. Bij 40 pagina’s per uur is dat iets meer dan een uur per dag.' },
      { q: 'Hoeveel boeken kan ik in een jaar lezen?', a: 'Met 20 pagina’s per dag lees je ongeveer 24 boeken van 300 pagina’s per jaar. Tien pagina’s per dag is ongeveer 12 boeken.' },
      { q: 'Tellen luisterboeken mee?', a: 'Het is jouw doel, dus jij beslist. Veel lezers tellen ze mee. Leg ze vast in dezelfde tracker, of voeg een tweede tracker toe voor luisteren.' },
    ],
    fields: {
      books: 'Aantal boeken',
      pages: 'Pagina’s per boek',
      read: 'Al gelezen',
      speed: 'Leessnelheid',
      speedHint: 'Pagina’s per uur.',
    },
    out: {
      label: 'Per dag lezen',
      sentence: 'Lees {pages} per dag om {books} uit te hebben op {due}.',
      minutes: 'Leestijd per dag',
      month: 'Boeken per maand',
      everyBook: 'Eén boek per',
      done: 'Je hebt al {books} gelezen. Tijd voor een groter doel?',
    },
  },

  running: {
    meta: {
      title: 'Hardloopdoel berekenen: kilometers per week | Vooruitgang',
      description: 'Maak van een hardloopdoel voor het jaar, zoals {distance:1000}, een afstand per week en per training, met een plan om veilig op te bouwen.',
    },
    name: 'Hardloopcalculator',
    card: 'Kilometers per week voor je jaardoel',
    h1: 'Hardloopdoel berekenen',
    intro: 'Vul je afstandsdoel in en hoe vaak je loopt. Zie hoe ver je per week en per training moet lopen, en hoe je daar naartoe opbouwt.',
    templateCta: 'Plan je kilometers per week met de hardloopcalculator',
    trackBody: 'Voeg een tracker toe met deze waarden en leg elke training vast met een snelle actie. De app Vooruitgang laat je tempo zien en of je op schema ligt om op tijd klaar te zijn.',
    howTitle: 'Zo werkt de calculator',
    how: [
      'Hij deelt de afstand die je nog moet lopen door de weken tot je streefdatum, en daarna door het aantal trainingen per week. {distance:1000} in een jaar is ongeveer {distance:19.2} per week, oftewel {distance:6.4} per training bij drie trainingen per week.',
      'Loop je nu minder? Vul je huidige weekafstand in voor een opbouwschema. Veel trainers raden aan er per week niet meer dan ongeveer 10% bij te doen. Het schema bouwt in dat tempo op en houdt daarna een vaste weekafstand aan waarmee je toch op tijd klaar bent.',
    ],
    faq: [
      { q: 'Hoeveel per week is {distance:1000} per jaar?', a: 'Ongeveer {distance:19.2} per week, of {distance:2.7} per dag. Met drie trainingen per week van elk ongeveer {distance:6.4} kom je er.' },
      { q: 'Hoe snel mag ik mijn weekafstand verhogen?', a: 'Een veelgebruikte richtlijn is niet meer dan ongeveer 10% per week, met om de paar weken een rustigere week. Bouw langzaam op en luister naar je lichaam.' },
      { q: 'Tellen wandelingen mee voor een hardloopdoel?', a: 'Het is jouw doel, dus jij beslist. Wandelingen, trektochten en rondjes op de loopband kunnen allemaal meetellen. Kies vooraf wat je meetelt, en leg het vast in dezelfde tracker.' },
    ],
    fields: {
      goal: 'Afstandsdoel',
      done: 'Al gelopen',
      runs: 'Trainingen per week',
      now: 'Hoeveel je nu per week loopt',
      nowHint: 'Voor een schema dat opbouwt naar je doel.',
    },
    out: {
      label: 'Per week lopen',
      sentence: 'Loop {week} per week om {goal} te halen op {due}.',
      perRun: 'Per training',
      ramp: 'Loop je nu {now} per week? Doe er elke week ongeveer 10% bij, dan zit je op {date} op {target} per week. Houd dat vast, en je bent op tijd klaar.',
      rampTooShort: 'Met elke week 10% erbij vanaf {now} haal je het niet op {due}. Probeer een latere datum of een kortere afstand.',
      already: 'Met {now} per week loop je al genoeg om op tijd klaar te zijn.',
      done: 'Je hebt al {goal} gelopen. Tijd voor een groter doel?',
    },
    tracker: { mile: 'Gelopen mijlen', kilometer: 'Gelopen kilometers' },
  },

  water: {
    meta: {
      title: 'Hoeveel water per dag drinken? Bereken het | Vooruitgang',
      description: 'Schat hoeveel water je per dag moet drinken op basis van je gewicht en hoeveel je sport, en hoeveel glazen dat zijn. Houd het daarna bij in de app Vooruitgang.',
    },
    name: 'Watercalculator',
    card: 'Hoeveel water je per dag moet drinken',
    h1: 'Hoeveel water moet ik per dag drinken?',
    intro: 'Vul je gewicht in en hoeveel je sport. Zie ongeveer hoeveel water je per dag moet drinken, en hoeveel glazen dat zijn.',
    templateCta: 'Vind je dagdoel met de watercalculator',
    trackBody: 'Voeg een tracker toe met deze waarden. Hij begint elke ochtend opnieuw, en met een snelle actie of een widget leg je elk glas in één tik vast.',
    howTitle: 'Zo werkt de calculator',
    how: [
      'Hij gaat uit van een veelgebruikte vuistregel: ongeveer 33 ml water per kilo lichaamsgewicht. Daar komt {volume:12|350} bij voor elk halfuur sporten, en {volume:17|500} als het warm is of je veel zweet.',
      'Ter vergelijking: de [US National Academies](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) schatten de totale waterbehoefte op ongeveer {volume:91|2700} per dag voor vrouwen en {volume:125|3700} voor mannen, waarvan zo’n 80% uit drinken komt en de rest uit eten.',
      'Dit is een schatting voor gezonde volwassenen, geen medisch advies. Voor de meeste mensen is dorst een goede graadmeter. Heb je een hart- of nieraandoening, ben je zwanger of geef je borstvoeding, vraag dan je huisarts hoeveel goed voor je is.',
    ],
    faq: [
      { q: 'Hoeveel water moet ik per dag drinken?', a: 'Dat hangt af van hoe groot je bent, hoe actief je bent en het weer. Een veelgebruikte schatting is ongeveer 33 ml per kilo lichaamsgewicht: zo’n {volume:80|2300} voor iemand van {weight:160|70}, plus meer als je sport.' },
      { q: 'Tellen koffie en thee mee?', a: 'Ja. Water, melk, thee en koffie tellen allemaal mee voor het vocht dat je nodig hebt, en het water in eten zoals fruit, groente en soep ook.' },
      { q: 'Hoe drink ik meer water?', a: 'Houd een fles in zicht, drink een glas bij elke maaltijd en leg elk glas vast in de app Vooruitgang. Als je ziet hoeveel glazen er vandaag nog over zijn, neem je sneller het volgende.' },
    ],
    fields: {
      weight: 'Je gewicht',
      exercise: 'Sporten per dag',
      exerciseHint: 'In minuten.',
      hot: 'Het is warm waar ik woon, of ik zweet veel',
      glass: 'Glasgrootte',
    },
    out: {
      label: 'Per dag drinken',
      sentence: 'Mik op ongeveer {total} per dag: {glasses} van {size}.',
      base: 'Voor je gewicht',
      exercise: 'Voor het sporten',
      hot: 'Voor de warmte',
      glasses: 'Glazen per dag',
      note: 'Een schatting voor gezonde volwassenen. Je krijgt ook water binnen via eten, en dorst is een goede graadmeter.',
    },
  },

  weight: {
    meta: {
      title: 'Streefgewicht berekenen: wanneer bereik ik het? | Vooruitgang',
      description: 'Bereken wanneer je je streefgewicht bereikt in een rustig tempo. Vul je gewicht, je doel en een tempo per week in, en houd je voortgang bij in de app Vooruitgang.',
    },
    name: 'Streefgewichtcalculator',
    card: 'De datum waarop je je streefgewicht bereikt',
    h1: 'Wanneer bereik ik mijn streefgewicht?',
    intro: 'Vul je huidige gewicht, je doel en een tempo per week in. Zie op welke datum je er bent, en stel een tracker in om je voortgang te volgen.',
    templateCta: 'Vind je streefdatum met de streefgewichtcalculator',
    trackBody: 'Voeg een tracker toe met deze waarden en leg je gewicht één keer per week vast. De app Vooruitgang laat zien hoe ver je bent en of je op schema ligt voor je streefdatum.',
    howTitle: 'Zo werkt de calculator',
    how: [
      'Hij deelt het gewicht dat je wilt verliezen door je tempo per week om het aantal weken te vinden, en telt die vanaf je startdatum. {weight:20|10} afvallen met {weight:1|0.5} per week duurt 20 weken, ongeveer vierenhalve maand.',
      'Echte vooruitgang gaat niet in een rechte lijn. Je gewicht schommelt van dag tot dag, dus weeg jezelf één keer per week op hetzelfde tijdstip en let op de trend.',
      'Gezondheidsdiensten zoals de Britse NHS en het Amerikaanse CDC raden aan om ongeveer 0,5 tot 1 kg per week af te vallen. Deze calculator is geen medisch advies; overleg met je huisarts over een doel en een tempo die bij jou passen.',
    ],
    faq: [
      { q: 'Hoelang duurt het om {weight:20|10} af te vallen?', a: 'Met {weight:1|0.5} per week ongeveer 20 weken, oftewel vierenhalve maand. Met {weight:2|1} per week ongeveer 10 weken.' },
      { q: 'Kan ik hem ook gebruiken om aan te komen?', a: 'Ja. Vul een doel in dat boven je huidige gewicht ligt, en de calculator laat zien wanneer je er met je tempo per week bent.' },
      { q: 'Waarom gaat mijn gewicht niet elke week omlaag?', a: 'Schommelingen in vocht, zout en eten kunnen je voortgang een week of twee verbergen. Kijk naar de trend over een maand; de grafiek in de app Vooruitgang laat zien welke kant je op gaat.' },
    ],
    fields: {
      current: 'Huidig gewicht',
      goal: 'Streefgewicht',
      pace: 'Tempo',
      perWeek: '{amount} per week',
    },
    out: {
      label: 'Je bereikt je doel op',
      sentence: 'Met {pace} per week bereik je {goal} op {date}.',
      lose: 'Af te vallen',
      gain: 'Aan te komen',
      note: 'De NHS en het CDC raden ongeveer 0,5 tot 1 kg per week aan. Overleg met je huisarts over een doel dat bij jou past.',
      same: 'Je zit al op je streefgewicht.',
    },
  },

  labels: {
    kicker: 'Gratis calculator',
    start: 'Startdatum',
    due: 'Streefdatum',
    unit: 'Eenheid',
    optional: '(optioneel)',
    resultTitle: 'Je plan',
    trackTitle: 'Houd het bij in de app Vooruitgang',
    templateLink: 'Sjabloon voor goede voornemens: {name}',
    moreTitle: 'Meer gratis calculators',
    faqTitle: 'Vragen',
    noscript: 'Deze calculator heeft JavaScript nodig. Zet het aan in je browser om je plan te zien.',
    per: { month: 'Per maand', week: 'Per week', day: 'Per dag' },
    timeLeft: 'Nog te gaan',
    dateOrder: 'Kies een streefdatum na de startdatum.',
    number: 'Vul een getal groter dan nul in.',
    counts: {
      pages: { one: '{n} pagina', other: '{n} pagina’s' },
      books: { one: '{n} boek', other: '{n} boeken' },
      glasses: { one: '{n} glas', other: '{n} glazen' },
    },
  },
};

export default content;
