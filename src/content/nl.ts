// Dutch copy. Voice "je", as on Apple's Dutch pages. The app is in Dutch and is
// called Vooruitgang, as the app's strings and TRANSLATION_GLOSSARY.md name it:
// bare in titles that are only the name, "de app Vooruitgang" in running text,
// quoted where it is a name on screen (het tabblad ‘Vooruitgang’). Its buttons
// and screens are quoted in the app's own Dutch words (‘Instellingen’,
// ‘Exporteer trackers’, ‘Herstel’…); iOS and macOS labels follow Apple's Dutch
// wording (Instellingen, ‘Wijzig’, ‘Voeg widget toe’, beginscherm,
// toegangsscherm, Opdrachten, Delen met gezin).
// Terms: tracker, doel/doelwaarde, deadline (the app's field: streefdatum),
// snelle acties, widget, Helpcentrum.
// Search terms: habittracker, doelen bijhouden, goede voornemens, sparen,
// spaardoel, schulden aflossen, leesdoel, hardlopen, afvallen.

import type { SiteContent } from './types';
import resolutions from './resolutions/nl';
import calculators from './calculators/nl';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Vooruitgang: doelen- en habittracker voor iPhone, iPad en Mac',
      description: 'Houd sparen, schulden, boeken, workouts en gewoontes bij. Geef je doel een deadline en de app Vooruitgang toont wat je per dag moet doen en wanneer je klaar bent.',
    },
    heroBefore: 'De doelentracker die je laat zien ',
    heroAccent: 'op welke dag je klaar bent',
    heroAfter: '',
    intro: 'Haal de doelen die je jezelf dit jaar hebt gesteld. De app Vooruitgang houdt alles bij wat je kunt tellen, van spaargeld en boeken tot kilometers en workouts, en laat in één oogopslag zien hoe ver je al bent.',
    heroChips: { savings: 'Sparen', debt: 'Schulden aflossen', reading: 'Lezen', running: 'Hardlopen', water: 'Water drinken', weight: 'Gewicht', habits: 'Gewoontes' },
    forecastKicker: 'Prognoses en deadlines',
    forecastTitle: 'Weet elke dag of je op schema ligt',
    forecastBody: 'Geef een doel een deadline en de app Vooruitgang berekent hoeveel je elke dag nodig hebt. Houd je voortgang onderweg bij en zie of je voor- of achterloopt, en wanneer je klaar bent.',
    forecastPoints: [
      { title: 'Doelprognoses', body: 'Zie je tempo, of je voor- of achterloopt en op welke dag je je doel bereikt.' },
      { title: 'Deadlines en dagtempo', body: 'Weet precies hoeveel je vandaag moet doen om op tijd klaar te zijn.' },
    ],
    trackTitle: 'Houd alles bij wat je kunt tellen',
    trackIntro: 'Geld, tijd, afstand, gewicht, boeken, pagina’s, glazen water, stappen of een eenheid die je zelf bedenkt. Als je het kunt tellen, kan de app Vooruitgang het bijhouden.',
    trackItems: [
      { title: 'Sparen', body: 'Een noodfonds opbouwen of sparen voor een reis' },
      { title: 'Schulden aflossen', body: 'Je creditcard aflossen vóór een datum die je zelf kiest' },
      { title: 'Lezen', body: 'Dit jaar 24 boeken lezen, of 20 pagina’s per dag' },
      { title: 'Hardlopen en workouts', body: '800 kilometer hardlopen of drie keer per week sporten' },
      { title: 'Water drinken', body: '8 glazen per dag, elke ochtend weer vanaf nul' },
      { title: 'Gewicht', body: '7 kilo afvallen in een rustig tempo' },
      { title: 'Gewoontes en oefenen', body: 'Een paar uur per week gitaar spelen of een taal oefenen' },
      { title: 'Al het andere', body: 'Turfjes, verkopen, abonnees of studie-uren tellen' },
    ],
    widgetsKicker: 'Widgets en snelle acties',
    widgetsTitle: 'Voortgang bijhouden met één tik',
    widgetsBody: 'Zet je trackers op het beginscherm of het toegangsscherm en werk ze direct vanuit de widget bij. In de app tel je met snelle acties in één tik iets op of af, of rond je een doel af.',
    widgetsPoints: [
      'Widgets voor het beginscherm, het toegangsscherm en het bureaublad van je Mac',
      'Twee snelle acties per tracker, zoals +1 boek of +€ 100',
      'Siri en Opdrachten werken een tracker bij zonder dat je de app opent',
    ],
    moreTitle: 'Alles wat je verder nodig hebt',
    more: [
      { title: 'Doelen die opnieuw beginnen', body: 'Dag-, week-, maand-, kwartaal- of jaardoelen die vanzelf opnieuw beginnen.' },
      { title: 'Trends en geschiedenis', body: 'Grafieken van al je invoer per dag, week, maand, jaar of sinds het begin.' },
      { title: 'Eenheden die passen', body: 'Valuta, tijd, gewicht, afstand, boeken, pagina’s, glazen, stappen of je eigen eenheid.' },
      { title: 'Herinneringen', body: 'Een seintje om je voortgang bij te houden op de dagen die jou uitkomen.' },
      { title: 'Helemaal van jou', body: 'Categorieën, kleuren, thema’s en appsymbolen.' },
      { title: 'iPhone, iPad en Mac', body: 'Je trackers blijven via iCloud gesynchroniseerd op al je apparaten.' },
    ],
    faqTitle: 'Vragen',
    faq: [
      { q: 'Wat kan ik bijhouden met de app Vooruitgang?', a: 'Alles wat je kunt tellen: gespaard of afgelost geld, gelezen boeken of pagina’s, gelopen kilometers, workouts, glazen water, gewicht, geoefende uren of een eenheid die je zelf bedenkt. Elke tracker heeft een huidige waarde en een doelwaarde, en kan een deadline hebben of elke dag, week, maand, kwartaal of jaar opnieuw beginnen.' },
      { q: 'Hoe werken doelprognoses?', a: 'De app Vooruitgang berekent je recente tempo uit wat je invoert. Daarmee zie je of je voor- of achterloopt, en op welke dag je je doel bereikt als je zo doorgaat. Geef je het doel een deadline, dan zie je ook hoeveel je per dag nodig hebt om op tijd klaar te zijn.' },
      { q: 'Werkt de app Vooruitgang op iPad en Mac?', a: 'Ja. De app Vooruitgang werkt op iPhone en iPad met iOS 17 of nieuwer en op Macs met macOS 14 Sonoma of nieuwer, en je trackers worden via iCloud tussen je apparaten gesynchroniseerd.' },
      { q: 'In welke talen is de app Vooruitgang beschikbaar?', a: 'In 33 talen: Nederlands, Engels, Arabisch, Catalaans, Chinees (vereenvoudigd en traditioneel), Deens, Duits, Filipijns, Fins, Frans, Grieks, Hebreeuws, Hindi, Hongaars, Indonesisch, Italiaans, Japans, Koreaans, Maleis, Noors, Oekraïens, Pools, Portugees, Roemeens, Russisch, Slowaaks, Spaans, Thai, Tsjechisch, Turks, Vietnamees en Zweeds.' },
    ],
    ctaTitle: 'Ga aan de slag met je doelen',
    ctaBody: 'Vooruitgang voor iPhone, iPad en Mac.',
  },

  features: {
    meta: {
      title: 'Functies: doelprognoses, widgets en meer | Vooruitgang',
      description: 'Doelprognoses, deadlines met dagtempo, trendgrafieken, widgets, snelle acties, herinneringen en iCloud-synchronisatie. Dit is alles wat de app Vooruitgang kan.',
    },
    h1: 'Alles wat de app Vooruitgang kan',
    intro: 'De app Vooruitgang houdt alles bij wat je kunt tellen en laat zien hoe ver je al bent. Hier vind je elke functie, van doelprognoses tot widgets.',
    sections: [
      {
        title: 'Doelprognoses',
        body: 'De app Vooruitgang berekent je tempo uit wat je invoert en laat zien of je voor- of achterloopt en op welke dag je je doel bereikt.',
        points: ['Je recente tempo, per dag of per week', 'Hoeveel dagen je voor- of achterloopt', 'Een verwachte einddatum die bij elke invoer wordt bijgewerkt'],
        screen: 'forecast',
      },
      {
        title: 'Deadlines en dagtempo',
        body: 'Geef een doel een deadline en de app Vooruitgang laat precies zien hoeveel je elke dag nodig hebt om op tijd klaar te zijn.',
        points: ['Een startdatum en een deadline voor elk doel', 'Het dagtempo direct in je lijst met trackers', 'Verschuif de datum en het tempo past zich aan'],
        screen: 'due-date',
      },
      {
        title: 'Trends en geschiedenis',
        body: 'Op de pagina van een tracker staan je voortgang, je trends en al je invoer bij elkaar.',
        points: ['Grafieken per dag, week, maand, jaar of sinds het begin', 'Elke invoer met notitie, klaar om te wijzigen', 'Elke nieuwe periode gemarkeerd in de grafiek'],
        screen: 'debt',
      },
      {
        title: 'Snelle acties',
        body: 'Elke tracker heeft twee snelle acties die in één tik iets optellen, aftrekken of het doel afronden, zodat bijhouden maar een paar seconden kost.',
        points: ['Tel een vast bedrag op of af, of typ zelf een waarde', 'Rond een doel af met één tik', 'Houd een tracker ingedrukt op iPhone en iPad, of klik er op een Mac met de rechtermuisknop op'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgets',
        body: 'Zie je trackers op het beginscherm, het toegangsscherm en het bureaublad van je Mac, en houd je voortgang direct vanuit de widget bij.',
        points: ['Voortgangsbalken of grafieken, voor één tracker of meerdere', 'Snelle acties direct in de widget', 'Widgets op het toegangsscherm die je voortgang in één oogopslag tonen'],
        screen: 'widgets',
      },
      {
        title: 'Doelen die opnieuw beginnen',
        body: 'Voor doelen die steeds terugkomen, begint een tracker vanzelf opnieuw en bewaart hij elke vorige periode in de geschiedenis.',
        points: ['Elke dag, week, maand, kwartaal of jaar opnieuw beginnen', 'Kies op welke dag je week of maand begint', 'Vorige periodes blijven in je geschiedenis'],
        screen: 'habits',
      },
    ],
    moreTitle: 'En er is meer',
    more: [
      { title: 'Eenheden die passen', body: 'Valuta, tijd, gewicht, afstand, boeken, pagina’s, glazen, stappen of een eenheid die je zelf bedenkt.' },
      { title: 'Herinneringen', body: 'Een seintje om je voortgang bij te houden: elke dag, elke week of op de dagen die jou uitkomen.' },
      { title: 'Siri en Opdrachten', body: 'Verhoog, verlaag of stel de waarde van een tracker in, of bekijk de voortgang, zonder de app te openen.' },
      { title: 'Categorieën en archief', body: 'Groepeer trackers in categorieën en archiveer de trackers die je hebt afgerond.' },
      { title: 'Helemaal van jou', body: 'Kies kleuren voor elke tracker, een licht of donker thema en een appsymbool.' },
      { title: 'iPhone, iPad en Mac', body: 'Je trackers blijven via iCloud gesynchroniseerd op al je apparaten.' },
      { title: 'Deel je voortgang', body: 'Deel een kaart met de voortgang van een tracker, als je wilt met grafiek.' },
      { title: 'Importeren en exporteren', body: 'Bewaar je trackers in een bestand en zet ze terug op elk apparaat.' },
    ],
  },

  support: {
    meta: {
      title: 'Helpcentrum van Vooruitgang: doelen, widgets en synchronisatie',
      description: 'Antwoorden op veelgestelde vragen over de app Vooruitgang: trackers toevoegen, deadlines en prognoses, widgets, iCloud-synchronisatie, aankopen en contact met ons.',
    },
    h1: 'Helpcentrum',
    intro: 'Antwoorden op de meestgestelde vragen over de app Vooruitgang. Staat jouw vraag er niet bij? Mail ons, dan reageren we binnen een paar dagen.',
    jumpTo: 'Ga naar',
    sections: [
      {
        id: 'getting-started',
        title: 'Aan de slag',
        faq: [
          { q: 'Hoe voeg ik een tracker toe?', a: 'Tik op + op het tabblad ‘Vooruitgang’. Geef de tracker een naam, een eenheid, een huidige waarde en een doelwaarde. Je kunt ook een deadline instellen, de tracker regelmatig opnieuw laten beginnen en snelle acties, een categorie en kleuren toevoegen.' },
          { q: 'Hoe houd ik mijn voortgang bij?', a: 'Tik op een tracker om hem te openen en voeg een invoer toe die de waarde verhoogt, verlaagt of instelt. Wil je het sneller? Houd een tracker ingedrukt (of klik er op een Mac met de rechtermuisknop op) en kies een snelle actie, of gebruik een widget.' },
          { q: 'Kan een doel ook aftellen in plaats van optellen?', a: 'Ja. Stel de doelwaarde lager in dan de beginwaarde, zoals bij gewicht dat je wilt verliezen of een schuld die je nog moet aflossen, en de app Vooruitgang houdt de daling bij.' },
          { q: 'Hoe deel ik trackers in categorieën in?', a: 'Wijzig een tracker en kies een categorie, of maak categorieën aan in ‘Instellingen’. Archiveer trackers die je hebt afgerond om je lijst overzichtelijk te houden; ze blijven met hun geschiedenis in het archief staan.' },
          { q: 'Op welke apparaten werkt de app Vooruitgang?', a: 'Op iPhone en iPad met iOS 17 of nieuwer, en op Macs met macOS 14 Sonoma of nieuwer.' },
        ],
      },
      {
        id: 'goals',
        title: 'Doelen, deadlines en prognoses',
        faq: [
          { q: 'Hoe stel ik een deadline in?', a: 'Wijzig de tracker en stel bij ‘Tijdsbestek’ een startdatum en een streefdatum in. De app Vooruitgang laat dan zien hoeveel je per dag nodig hebt om op tijd klaar te zijn.' },
          { q: 'Hoe wordt het dagtempo berekend?', a: 'De app Vooruitgang deelt wat er nog over is tot je doelwaarde door het aantal dagen tot de deadline. Bij een doel dat opnieuw begint, telt de app de dagen tot de volgende nieuwe periode.' },
          { q: 'Waarom zie ik nog geen prognose?', a: 'Voor een prognose zijn een doelwaarde en invoer op minstens drie verschillende dagen nodig, zodat je tempo kan worden berekend. Blijf bijhouden, dan verschijnt de prognose op de pagina van de tracker.' },
          { q: 'Wat gebeurt er als een tracker opnieuw begint?', a: 'Op die dag gaat de tracker terug naar zijn beginwaarde en begint er een nieuwe periode. Eerdere periodes blijven in de geschiedenis staan, zodat je kunt zien hoe elke periode ging.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgets en Opdrachten',
        faq: [
          { q: 'Hoe voeg ik een widget van de app Vooruitgang toe?', a: 'Houd een lege plek op je beginscherm ingedrukt, tik op ‘Wijzig’ en dan op ‘Voeg widget toe’, en kies ‘Vooruitgang’. Om de trackers te kiezen, houd je de widget ingedrukt en kies je ‘Wijzig widget’. Apple legt de stappen uit voor het [beginscherm en toegangsscherm van de iPhone](https://support.apple.com/nl-nl/118610) en voor het [bureaublad van de Mac](https://support.apple.com/nl-nl/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'De app Vooruitgang staat niet in de lijst met widgets', a: 'Open de app Vooruitgang na de installatie minstens één keer en start je apparaat daarna opnieuw op.' },
          { q: 'Mijn widget wordt niet bijgewerkt', a: 'Start je apparaat opnieuw op en zorg dat je de nieuwste versie van de app Vooruitgang en van iOS, iPadOS of macOS hebt.' },
          { q: 'Kan ik een tracker bijwerken met Siri?', a: 'Ja. De app Vooruitgang voegt acties toe aan de Opdrachten-app waarmee je de waarde van een tracker verhoogt, verlaagt of instelt en de voortgang bekijkt. Gebruik ze met Siri, vanaf het beginscherm of in je eigen opdrachten.' },
        ],
      },
      {
        id: 'sync',
        title: 'Synchronisatie en je gegevens',
        faq: [
          { q: 'Mijn trackers synchroniseren niet tussen mijn apparaten', a: 'Controleer op elk apparaat of je met dezelfde Apple Account bent ingelogd en of ‘Vooruitgang’ is ingeschakeld bij Instellingen > [je naam] > iCloud > Opgeslagen in iCloud (op een Mac: Systeeminstellingen > [je naam] > iCloud). Zorg dat je genoeg iCloud-opslag hebt, werk de app Vooruitgang en je software bij en start je apparaten opnieuw op.' },
          { q: 'Kan ik een back-up van mijn trackers maken?', a: 'Ja. Kies in ‘Instellingen’ voor ‘Exporteer trackers’ om ze in een bestand te bewaren, en voor ‘Importeer trackers’ om ze op elk apparaat terug te zetten.' },
          { q: 'Hoe verwijder ik al mijn gegevens?', a: 'Kies in ‘Instellingen’ voor ‘Verwijder alle gegevens’. Dit verwijdert alle trackers en invoer en kan niet ongedaan worden gemaakt, dus exporteer eerst een back-up als je ze later misschien nog wilt hebben.' },
          { q: 'Verzamelt de app Vooruitgang mijn gegevens?', a: 'De app Vooruitgang verzamelt geen gegevens waarmee je persoonlijk te identificeren bent. Je trackers synchroniseren via je eigen iCloud-account. Lees het [privacybeleid](/policies/) (in het Engels) voor de details.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Aankopen',
        faq: [
          { q: 'Hoe herstel ik een aankoop?', a: 'Open in ‘Instellingen’ het onderdeel ‘Vooruitgang Premium’ en tik op ‘Herstel’. Zorg dat je in de App Store bent ingelogd met de Apple Account waarmee je de aankoop hebt gedaan.' },
          { q: 'Hoe zeg ik een abonnement op?', a: 'Abonnementen worden door Apple beheerd. Open op je iPhone of iPad de Instellingen-app, tik op je naam en dan op ‘Abonnementen’. Zeg het abonnement minstens 24 uur voor de verlenging op, dan wordt de volgende periode niet in rekening gebracht.' },
          { q: 'Werkt Delen met gezin?', a: 'Ja. Delen met gezin staat aan voor alle aankopen en abonnementen.' },
          { q: 'Hoe krijg ik mijn geld terug?', a: 'Alleen Apple kan geld terugbetalen, via [reportaproblem.apple.com](https://reportaproblem.apple.com/). Werkt er iets niet? Mail ons dan eerst, dan doen we ons best om het op te lossen.' },
        ],
      },
    ],
    contactTitle: 'Nog steeds hulp nodig?',
    contactBody: 'Mail naar support@shayesapps.com met vragen, bugs of ideeën. We lezen elk bericht en reageren binnen een paar dagen.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Noodbuffer',
    debt: 'Creditcard aflossen',
    books: 'Gelezen boeken',
    distance: 'Gelopen kilometers',
    water: 'Water',
    weight: 'Gewicht',
    practice: 'Spaans oefenen',
    booksProgress: '{value} / {target} boeken',
    glassesProgress: '{value} / {target} glazen',
    minutesProgress: '{value} / {target} minuten',
    perDay: '{amount}/dag',
    onTrack: 'Op schema',
    daysAhead: '14 dagen voorsprong',
    due: 'Streefdatum {date}',
    paceByDue: 'Met {pace} ben je op {date} klaar.',
    finishAtPace: 'In je tempo van {pace} ben je op {date} klaar.',
    recentPace: 'Recent tempo',
    scopes: ['Dag', 'Week', 'Maand', 'Jaar', 'Alles'],
    listLabel: 'Voorbeeldtrackers in de app Vooruitgang',
  },

  screenAlt: {
    list: 'De lijst met trackers in de app Vooruitgang, met doelen voor sparen, lezen, hardlopen en gewicht',
    forecast: 'Een spaardoel in de app Vooruitgang met de prognose en de verwachte einddatum',
    'due-date': 'Een leesdoel met deadline en het tempo dat nodig is om op tijd klaar te zijn',
    debt: 'Een tracker voor het aflossen van een schuld, met trendgrafiek en geschiedenis',
    'quick-actions': 'Snelle acties bij een tracker in de app Vooruitgang',
    widgets: 'Widgets van de app Vooruitgang op het beginscherm van een iPhone',
    habits: 'Een dagelijkse watertracker die elke dag opnieuw begint',
  },

  labels: {
    readMore: 'Alle functies',
    lastUpdated: 'Laatst bijgewerkt',
    version: 'Versie',
  },
};

export default content;
