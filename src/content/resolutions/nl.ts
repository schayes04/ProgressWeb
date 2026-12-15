// Goede voornemens, Dutch. Voice "je", as on Apple's Dutch pages. The app is in
// Dutch as Vooruitgang ("de app Vooruitgang" in running text), so the Add Tracker
// card and the quoted units are the app's own strings (‘Boeken’, ‘Pagina’s’,
// ‘Glazen’, ‘Trainingen’, ‘Werk waarde bij’). Terms: tracker, doel/doelwaarde,
// deadline, snelle acties, sjabloon. Weight guidance names the NHS and the CDC
// and points to the huisarts. Search terms: goede voornemens, voornemens
// volhouden, spaardoel, 52-weken-spaarchallenge, leesdoel, hardlopen, afvallen,
// habittracker.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Goede voornemens {year} bijhouden en volhouden | Vooruitgang',
      description: 'Maak van je goede voornemens voor {year} doelen die je ziet: een doel, een deadline en het tempo om er te komen. Met sjablonen voor sparen, lezen, hardlopen en meer.',
    },
    name: 'Goede voornemens',
    h1: 'Goede voornemens bijhouden en het hele jaar volhouden',
    intro: 'Geef elk voornemen een getal en een datum. De app Vooruitgang laat zien hoe ver je al bent, hoeveel je elke dag moet doen en of je op schema ligt om uiterlijk {date:12-31} klaar te zijn.',
    whyTitle: 'Waarom goede voornemens stranden, en hoe bijhouden helpt',
    whyBody: 'De meeste voornemens eindigen niet met een besluit om te stoppen. Ze verwateren, een paar gemiste dagen per keer, omdat niets je laat zien dat je achterraakt, tot het te laat voelt om het nog in te halen. Als je je voortgang bijhoudt, heb je die elke dag voor ogen.',
    benefits: [
      { title: 'Een getal, geen wens', body: '“Meer lezen” wordt 24 boeken vóór {date:12-31}. Een duidelijk doel laat precies zien wanneer je klaar bent.' },
      { title: 'Het tempo van vandaag', body: 'De app Vooruitgang berekent hoeveel je elke dag nodig hebt om op tijd klaar te zijn, en werkt dat bij elke invoer bij.' },
      { title: 'Altijd in zicht', body: 'Widgets op je beginscherm en toegangsscherm houden je voornemens in beeld, elke dag weer.' },
    ],
    templatesTitle: 'Sjablonen voor goede voornemens',
    templatesIntro: 'Begin met een kant-en-klaar doel, met de waarden die je in de app Vooruitgang invult en wat het per maand, week en dag vraagt.',
    stepsTitle: 'Je voornemens instellen in drie stappen',
    steps: [
      { title: 'Kies één tot drie voornemens', body: 'Hoe minder doelen, hoe meer aandacht ze krijgen. Begin met de voornemens die dit jaar het belangrijkst zijn.' },
      { title: 'Voeg voor elk voornemen een tracker toe', body: 'Geef hem een doelwaarde en {date:12-31} als deadline, of een dag- of weekdoel dat vanzelf opnieuw begint.' },
      { title: 'Houd het onderweg bij', body: 'Tik op een snelle actie of een widget zodra je vooruitgang boekt, en kijk één keer per week naar je tempo.' },
    ],
    guideKicker: 'Gids',
    guideTitle: 'Zo houd je je goede voornemens vol',
    guideBody: 'Acht gewoontes, onderbouwd met onderzoek, waarmee je voornemens januari overleven.',
    guideLink: 'Lees de gids',
    faqTitle: 'Vragen',
    faq: [
      { q: 'Hoe houd ik mijn goede voornemens bij?', a: 'Voeg in de app Vooruitgang voor elk voornemen een tracker toe. Geef hem een doelwaarde, zoals 24 boeken of {money:5000}, en een deadline aan het eind van het jaar. Leg je voortgang vast zodra je die boekt, en de app laat zien hoe ver je bent en hoeveel er elke dag nog te doen is.' },
      { q: 'Wat is een goed voornemen?', a: 'Een voornemen dat je kunt meten. Kies in plaats van “meer sparen” een bedrag en een datum. Een groot onderzoek naar goede voornemens liet ook zien dat doelen om ergens mee te beginnen beter werken dan doelen om ergens mee te stoppen. “Elke dag een wandeling maken” werkt dus beter dan “minder stilzitten”.' },
      { q: 'Wat als ik achterraak?', a: 'Gewoon doorgaan. Je dagtempo wordt bij elke invoer bijgewerkt, dus je weet altijd wat er nodig is om bij te komen. Past het doel niet meer bij je jaar, verander het dan of verschuif de deadline. Een kleiner doel dat je haalt, is beter dan een groot doel dat je opgeeft.' },
      { q: 'Kan ik een voornemen bijhouden dat elke dag of week terugkomt?', a: 'Ja. Laat de tracker elke dag, week of maand opnieuw beginnen, zoals bij 8 glazen water per dag of 3 workouts per week. Hij begint vanzelf opnieuw en bewaart elke vorige periode in zijn geschiedenis.' },
      { q: 'Moet ik op {date:01-01} beginnen?', a: 'Nee. Een tracker kan op elke dag beginnen, en het tempo wordt berekend op basis van de dagen die je nog hebt. Half januari of in maart beginnen werkt net zo goed.' },
    ],
    ctaTitle: 'Begin aan je voornemens voor {year}',
    ctaBody: 'Vooruitgang voor iPhone, iPad en Mac.',
  },

  guide: {
    meta: {
      title: 'Goede voornemens volhouden in {year}: 8 tips | Vooruitgang',
      description: 'Acht manieren, onderbouwd met onderzoek, om je goede voornemens na januari vol te houden: maak ze meetbaar, plan je tempo, houd je voortgang bij en herpak je.',
    },
    name: 'Zo houd je ze vol',
    h1: 'Zo houd je je goede voornemens vol',
    intro: 'In een groot onderzoek zei 55% van de mensen met goede voornemens dat ze die een jaar later nog volhielden. Met deze acht gewoontes hoor jij daar ook bij.',
    sections: [
      {
        title: 'Neem je minder voor',
        body: ['Elk voornemen concurreert om dezelfde tijd en wilskracht. Kies de één tot drie die dit jaar het belangrijkst zijn en geef ze je volle aandacht. Je kunt er meer bij nemen zodra de eerste een gewoonte zijn geworden.'],
      },
      {
        title: 'Begin ergens mee in plaats van ergens mee te stoppen',
        body: ['In een onderzoek onder meer dan 1.000 mensen hadden degenen die iets nieuws wilden beginnen na een jaar vaker succes dan degenen die ergens mee wilden stoppen: 59% tegenover 47% ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). “Elke dag een wandeling maken” werkt beter dan “minder stilzitten”.'],
      },
      {
        title: 'Maak er een getal en een datum van',
        body: ['“Fit worden” is een wens. “150 workouts vóór {date:12-31}” is een doel dat je kunt controleren. Het getal vertelt je wanneer je klaar bent, en de datum hoe snel je moet gaan.'],
      },
      {
        title: 'Reken het tempo uit',
        body: ['Deel je doel door de weken of dagen die je hebt. {money:5000} sparen in een jaar is ongeveer {money:96} per week, en 24 boeken lezen is ongeveer 20 pagina’s per dag. Met een getal per dag of per week kun je veel makkelijker aan de slag dan met een getal voor het hele jaar. De app Vooruitgang rekent het voor je uit en werkt het bij elke invoer bij.'],
      },
      {
        title: 'Houd je voortgang bij',
        body: ['Een overzicht van 138 onderzoeken liet zien dat mensen die hun voortgang bijhielden hun doelen vaker haalden, en dat het effect groter was als ze hun voortgang opschreven of met anderen deelden ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Leg je voortgang vast zodra je die boekt, zolang het nog vers in je geheugen ligt.'],
      },
      {
        title: 'Plan wanneer en waar',
        body: ['Bepaal precies wanneer je in actie komt: “Na het avondeten lees ik 20 minuten.” Een overzicht van 94 onderzoeken liet zien dat zulke als-dan-plannen een middelgroot tot groot effect hebben op het halen van doelen ([Gollwitzer en Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Een herinnering op dat moment helpt ook.'],
      },
      {
        title: 'Houd het in zicht',
        body: ['Uit het oog, uit het hart. Zet je trackers in een widget op je beginscherm of toegangsscherm, zodat je elke keer dat je je telefoon pakt ziet hoe je ervoor staat.'],
      },
      {
        title: 'Reken op een terugval en plan je comeback',
        body: ['Iedereen slaat weleens een dag over. Wat telt, is wat je daarna doet: probeer nooit twee keer achter elkaar over te slaan. Raak je achter, dan laat je tempo precies zien wat er nodig is om bij te komen. En past het doel niet meer bij je leven, verander dan de doelwaarde of de datum in plaats van op te geven.'],
      },
    ],
    templatesTitle: 'Begin met een sjabloon',
  },

  templates: {
    savings: {
      meta: {
        title: 'Spaardoel bijhouden: {money:5000} sparen in {year} | Vooruitgang',
        description: 'Sjabloon voor je spaarvoornemen: spaar {money:5000} in {year}, ongeveer {money:96} per week. Bekijk het plan, stel het in de app Vooruitgang in en zie je spaargeld groeien.',
      },
      name: 'Geld sparen',
      card: '{money:5000} sparen vóór het eind van het jaar',
      h1: '{money:5000} sparen in {year}',
      intro: 'Een spaardoel is een van de makkelijkste voornemens om bij te houden, want elke storting is een getal. Zo stel je het in, en dit vraagt het per maand, week en dag.',
      setup: 'Voeg een tracker toe in je eigen valuta met {money:5000} als doelwaarde en {date:12-31} als deadline. De app Vooruitgang laat dan zien hoeveel je elke dag opzij moet zetten om er te komen, en met twee snelle acties leg je een storting in één tik vast.',
      pace: [
        { label: 'Per maand', value: '{money:417}' },
        { label: 'Per week', value: '{money:96}' },
        { label: 'Per dag', value: '{money:14}' },
      ],
      paceNote: 'Begin je later dan {date:01-01}? De app Vooruitgang berekent het tempo op basis van de dagen die je nog hebt.',
      tips: [
        { title: 'Betaal jezelf eerst', body: 'Stel een automatische overboeking in op de dag dat je salaris binnenkomt, en leg die dezelfde dag vast in de app Vooruitgang.' },
        { title: 'Tel de kleine overwinningen mee', body: 'Geld dat je overhoudt door een impulsaankoop over te slaan, telt ook. Zet het op je spaarrekening en leg het vast.' },
        { title: 'Noem het naar het doel', body: 'Noem de tracker naar waar het geld voor is, zoals Noodfonds of Zomervakantie. Een doel met een reden houd je makkelijker vol.' },
      ],
      variant: { title: 'Probeer de 52-weken-spaarchallenge', body: 'Spaar {money:1} in week één, {money:2} in week twee, enzovoort, tot {money:52} in week 52. Stel de doelwaarde in op het totaal, {money:1378}, en leg elke week het bedrag vast dat je hebt gespaard.' },
    },
    debt: {
      meta: {
        title: 'Schulden aflossen: {money:6000} afbetalen in {year} | Vooruitgang',
        description: 'Sjabloon voor je voornemen om schulden af te lossen: {money:6000} in {year}, {money:500} per maand. Houd elke betaling bij en zie wanneer je schuldenvrij bent.',
      },
      name: 'Schulden aflossen',
      card: '{money:6000} schuld aflossen in een jaar',
      h1: '{money:6000} schuld aflossen in {year}',
      intro: 'Een saldo zien slinken is een van de beste motivaties die er is. Houd bij wat je hebt afgelost, en elke betaling brengt je een stap verder.',
      setup: 'Voeg een tracker toe die van {money:0} optelt tot het bedrag dat je wilt aflossen, met {date:12-31} als deadline, en leg elke betaling vast zodra je die doet. Zie je het saldo liever dalen? Stel de beginwaarde dan in op wat je nog moet betalen en de doelwaarde op {money:0}.',
      pace: [
        { label: 'Per maand', value: '{money:500}' },
        { label: 'Per week', value: '{money:115}' },
        { label: 'Per dag', value: '{money:16}' },
      ],
      paceNote: 'Los je meer af dan het minimum? Leg het extra bedrag ook vast en zie je einddatum dichterbij komen.',
      tips: [
        { title: 'Kies een methode', body: 'Los eerst het kleinste saldo af voor snelle successen (de sneeuwbalmethode), of eerst de hoogste rente om in totaal minder te betalen (de lawinemethode).' },
        { title: 'Eén tracker per schuld', body: 'Houd elke creditcard of lening apart bij en groepeer ze in een categorie om ze allemaal samen te zien.' },
        { title: 'Leg betalingen vast als je salaris binnenkomt', body: 'Een maandelijkse herinnering op die dag houdt de gewoonte erin.' },
      ],
      variant: { title: 'Schuldenvrij op een vaste datum', body: 'Heb je een datum in gedachten, zoals voor een verhuizing of een bruiloft? Maak er de deadline van, en de app Vooruitgang laat zien hoeveel je per dag moet aflossen om het te halen.' },
    },
    reading: {
      meta: {
        title: 'Leesdoel bijhouden: 24 boeken lezen in {year} | Vooruitgang',
        description: 'Sjabloon voor je leesvoornemen: 24 boeken lezen in {year}, twee per maand. Houd elk boek bij, zie je tempo en weet of je op schema ligt voor je leesdoel.',
      },
      name: 'Meer lezen',
      card: 'Dit jaar 24 boeken lezen',
      h1: '24 boeken lezen in {year}',
      intro: 'Twee boeken per maand zijn er aan het eind van het jaar 24. Houd elk boek bij dat je uitleest, en zie of je voorloopt op je leesdoel of een tandje bij moet zetten.',
      setup: 'Voeg een tracker toe met ‘Boeken’ als eenheid, 24 als doelwaarde en {date:12-31} als deadline. Tik op de snelle actie telkens als je een boek uit hebt. Tel je liever pagina’s? Kies dan ‘Pagina’s’ als eenheid.',
      pace: [
        { label: 'Per maand', value: '2 boeken' },
        { label: 'Per week', value: 'Ongeveer 140 pagina’s' },
        { label: 'Per dag', value: 'Ongeveer 20 pagina’s' },
      ],
      paceNote: 'Het aantal pagina’s geldt voor boeken van ongeveer 300 pagina’s.',
      tips: [
        { title: 'Lees elke dag op hetzelfde moment', body: 'Tien pagina’s bij je ochtendkoffie of voor het slapengaan zijn samen een boek per maand.' },
        { title: 'Houd het volgende boek klaar', body: 'Kies je volgende boek voordat je het huidige uit hebt, zodat er geen gat tussen twee boeken valt.' },
        { title: 'Tel luisterboeken mee', body: 'Luisteren telt ook. Net als een dun boek dat je weer in de leesgewoonte brengt.' },
      ],
      variant: { title: 'Maak er een dagelijkse gewoonte van', body: 'Kies ‘Pagina’s’ als eenheid, stel 20 in als doelwaarde en laat de tracker elke dag opnieuw beginnen. Zo begin je elke ochtend weer bij nul.' },
    },
    running: {
      meta: {
        title: '{distance:1000} hardlopen in {year}: je hardloopdoel | Vooruitgang',
        description: 'Sjabloon voor je hardloopvoornemen: {distance:1000} lopen in {year}, ongeveer {distance:19.2} per week. Leg elke training vast en zie wanneer je klaar bent.',
      },
      name: 'Meer hardlopen',
      card: '{distance:1000} hardlopen in een jaar',
      h1: '{distance:1000} hardlopen in {year}',
      intro: '{distance:1000} in een jaar klinkt als veel. Opgedeeld is het ongeveer {distance:19.2} per week: drie of vier rustige trainingen. Zo houd je het bij.',
      setup: 'Voeg een tracker toe voor je afstand met {distance:1000} als doelwaarde en {date:12-31} als deadline. Leg elke training vast met een snelle actie voor je vaste afstand, of typ het precieze getal in.',
      pace: [
        { label: 'Per maand', value: '{distance:83.3}' },
        { label: 'Per week', value: '{distance:19.2}' },
        { label: 'Per dag', value: '{distance:2.7}' },
      ],
      paceNote: 'De meeste mensen lopen niet elke dag. Let dus op het weekgetal, en laat je prognose vertellen of je op schema ligt.',
      tips: [
        { title: 'Bouw rustig op', body: 'Veel trainers raden aan je weekafstand met niet meer dan ongeveer 10% per keer te verhogen.' },
        { title: 'Bepaal wat meetelt', body: 'Wandelingen, trektochten en rondjes op de loopband kunnen allemaal meetellen voor een afstandsdoel. Kies vooraf wat je meetelt.' },
        { title: 'Houd rekening met mindere weken', body: 'Vakanties en verkoudheden horen erbij. Een beetje extra in de goede weken houdt je voor als je even rust nodig hebt.' },
      ],
      variant: { title: 'Tel trainingen in plaats van kilometers', body: 'Begin je net? Tel trainingen, geen afstand: kies ‘Trainingen’ als eenheid met 150 als doelwaarde, ongeveer drie per week.' },
    },
    water: {
      meta: {
        title: 'Water drinken: 8 glazen per dag bijhouden | Vooruitgang',
        description: 'Sjabloon voor je watervoornemen: drink 8 glazen per dag met een tracker die elke ochtend opnieuw begint. Leg een glas in één tik vast met een widget of de app.',
      },
      name: 'Meer water drinken',
      card: '8 glazen per dag, elke dag',
      h1: 'Drink 8 glazen water per dag',
      intro: 'Meer water drinken is een voornemen dat je elke dag opnieuw kunt halen. Een tracker die elke ochtend opnieuw begint, geeft je een fris doel, en met één tik leg je elk glas vast.',
      setup: 'Voeg een tracker toe met ‘Glazen’ als eenheid en 8 als doelwaarde, en laat hem elke dag opnieuw beginnen. Met snelle acties voor één en twee glazen en een widget op je beginscherm leg je elk glas in één tik vast.',
      pace: [
        { label: 'Per dag', value: '8 glazen' },
        { label: 'Per week', value: '56 glazen' },
        { label: 'Per jaar', value: '{n:2920} glazen' },
      ],
      paceNote: 'Acht glazen is een veelgebruikt doel, geen regel. Hoeveel je nodig hebt, hangt van jou af, dus kies een aantal dat bij je past.',
      tips: [
        { title: 'Houd een fles in zicht', body: 'Een volle fles op je bureau is de makkelijkste herinnering die er is.' },
        { title: 'Koppel het aan wat je al doet', body: 'Een glas als je opstaat, één bij elke maaltijd en één als je thuiskomt: dan ben je al een heel eind.' },
        { title: 'Stel een herinnering in', body: 'Een herinnering in de middag vangt de dagen op waarop je het vergeet.' },
      ],
      variant: { title: 'Tel flessen in plaats van glazen', body: 'Drink je uit een fles? Maak een eigen eenheid aan, zoals Flessen, en stel als doelwaarde in hoeveel je er per dag wilt drinken.' },
    },
    weight: {
      meta: {
        title: 'Afvallen bijhouden: {weight:15|7} kwijt in zes maanden | Vooruitgang',
        description: 'Sjabloon voor je afvalvoornemen: {weight:15|7} afvallen vóór {date:06-30}, in een rustig tempo. Houd je gewicht bij en zie of je op schema ligt voor je doel.',
      },
      name: 'Afvallen',
      card: '{weight:15|7} afvallen in zes maanden',
      h1: '{weight:15|7} afvallen in zes maanden',
      intro: 'Een gewichtsdoel werkt het best in een rustig tempo. Leg je gewicht één keer per week vast, en de app Vooruitgang laat zien hoe ver je al bent en of je op schema ligt voor je streefdatum.',
      setup: 'Stel de beginwaarde in op je gewicht van vandaag en de doelwaarde op je streefgewicht. De doelwaarde is lager, dus de tracker telt af. Geef hem {date:06-30} als deadline en leg elke weging vast met ‘Werk waarde bij’.',
      pace: [
        { label: 'In zes maanden', value: '{weight:15|7}' },
        { label: 'Per maand', value: '{weight:2.5|1.2}' },
        { label: 'Per week', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Gezondheidsdiensten zoals de Britse NHS en het Amerikaanse CDC raden een geleidelijk tempo aan van ongeveer 0,5 tot 1 kg per week. Overleg met je huisarts over een doel dat bij jou past.',
      tips: [
        { title: 'Weeg jezelf elke week op dezelfde dag', body: 'Je gewicht schommelt van dag tot dag. Eén weging per week, op hetzelfde tijdstip, laat de echte trend zien.' },
        { title: 'Let op de trend, niet op de dag', body: 'De grafiek op de pagina van de tracker laat zien welke kant je op gaat, en dat zegt meer dan één losse invoer.' },
        { title: 'Houd ook je gewoontes bij', body: 'Voeg trackers toe voor wat je dichter bij je doel brengt, zoals workouts per week of stappen per dag.' },
      ],
      variant: { title: 'Houd liever bij wat je doet', body: 'Motiveert de weegschaal je niet? Houd dan je gewoontes bij: workouts per week, stappen per dag of zelfgekookte maaltijden per week, elk in een tracker die vanzelf opnieuw begint.' },
    },
    habits: {
      meta: {
        title: 'Habittracker: 3 keer per week sporten in {year} | Vooruitgang',
        description: 'Sjabloon voor een nieuwe gewoonte: drie keer per week sporten met een tracker die elke week opnieuw begint. Werkt voor elke gewoonte, van mediteren tot piano.',
      },
      name: 'Een gewoonte opbouwen',
      card: 'Drie keer per week sporten',
      h1: 'Drie keer per week sporten',
      intro: 'Gewoontes bouw je week voor week op. Een tracker die elke week opnieuw begint, geeft je een klein, duidelijk doel, en de geschiedenis laat elke week zien waarin je het haalde.',
      setup: 'Voeg een tracker toe met ‘Trainingen’ als eenheid en 3 als doelwaarde, en laat hem elke week opnieuw beginnen. Met een snelle actie die er één bij telt, leg je een workout in één tik vast.',
      pace: [
        { label: 'Per week', value: '3 keer sporten' },
        { label: 'Per maand', value: 'Ongeveer 13 keer' },
        { label: 'Per jaar', value: '156 keer' },
      ],
      paceNote: 'Het totaal van elke week blijft in de geschiedenis van de tracker staan, zodat je kunt terugkijken op een heel jaar aan weken.',
      tips: [
        { title: 'Begin kleiner dan je denkt', body: 'Twee workouts per week die je nooit overslaat, zijn beter dan vijf die je niet volhoudt. Verhoog de doelwaarde zodra het makkelijk voelt.' },
        { title: 'Zet het in je agenda', body: 'Kies de dagen en het tijdstip, en stel er een herinnering voor in.' },
        { title: 'Sla nooit twee keer over', body: 'Eén gemiste workout is een uitglijder. Doe de volgende gewoon weer, en de gewoonte blijft op koers.' },
      ],
      variant: { title: 'Elke gewoonte werkt zo', body: 'Oefen 150 minuten per week op een instrument, mediteer 10 minuten per dag of studeer 5 dagen per week een taal. Kies de eenheid, de doelwaarde en hoe vaak de tracker opnieuw begint.' },
    },
  },

  labels: {
    kicker: 'Sjabloon voor goede voornemens',
    setupTitle: 'Instellen in de app Vooruitgang',
    paceTitle: 'Wat het vraagt',
    tipsTitle: 'Tips om het vol te houden',
    moreTitle: 'Meer sjablonen voor goede voornemens',
    guideLink: 'Zo houd je je voornemens vol',
  },

  // The Add Tracker screen, in the app's own Dutch strings.
  app: {
    addTracker: 'Voeg tracker toe',
    name: 'Naam',
    unit: 'Eenheid',
    initialValue: 'Beginwaarde',
    targetValue: 'Doelwaarde',
    dueDate: 'Streefdatum',
    start: 'Begin',
    resets: 'Reset',
    daily: 'Dagelijks',
    weekly: 'Wekelijks',
    quickActions: 'Snelle acties',
    addAmount: 'Voeg {amount} toe',
    units: { books: 'Boeken', glasses: 'Glazen', workouts: 'Trainingen', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Spaargeld', debt: 'Afgeloste schuld', books: 'Gelezen boeken', water: 'Water', workouts: 'Trainingen' },
  },
};

export default content;
