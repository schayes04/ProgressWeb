// Nyttårsforsetter, Norwegian Bokmål. Voice ("du"), the app's name (appen
// Fremgang) and terms (tracker, målverdi, frist, tempo, tilbakestilles,
// hurtighandlinger, fremdrift) as in nb.ts; the Add Tracker words and unit
// names (Bøker, Sider, Glass, Treningsøkter, Oppdater verdi) are the app's own
// strings. Research claims link to their sources as in English; the
// Oscarsson et al. (2020) study was run in Sweden. Search terms:
// nyttårsforsetter, holde nyttårsforsett, sparemål, 52-ukersutfordringen,
// lesemål, gå ned i vekt, habit tracker.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Nyttårsforsetter {year}: følg og hold dem hele året | Fremgang',
      description: 'Gjør nyttårsforsettene for {year} til mål du kan se: en målverdi, en frist og tempoet som skal til. Med maler for sparing, lesing, løping og mer.',
    },
    name: 'Nyttårsforsetter',
    h1: 'Følg nyttårsforsettene dine og hold dem hele året',
    intro: 'Gi hvert nyttårsforsett et tall og en dato. Appen Fremgang viser hvor langt du har kommet, hvor mye du må gjøre hver dag, og om du er i rute til å bli ferdig innen {date:12-31}.',
    whyTitle: 'Hvorfor nyttårsforsetter renner ut i sanden, og hvordan det hjelper å følge dem',
    whyBody: 'De fleste nyttårsforsetter tar ikke slutt med en beslutning om å gi opp. De renner ut i sanden, én glemt dag om gangen, fordi ingenting viser at du sakker akterut før det føles for sent å ta det igjen. Når du følger fremdriften din, har du den foran deg hver dag.',
    benefits: [
      { title: 'Et tall, ikke et ønske', body: '«Lese mer» blir 24 bøker innen {date:12-31}. En tydelig målverdi viser nøyaktig når du er i mål.' },
      { title: 'Dagens tempo', body: 'Appen Fremgang regner ut hvor mye du må gjøre hver dag for å bli ferdig i tide, og oppdaterer det hver gang du logger.' },
      { title: 'Alltid synlig', body: 'Widgeter på Hjem-skjermen og Låst skjerm holder nyttårsforsettene dine der du ser dem hver dag.' },
    ],
    templatesTitle: 'Maler for nyttårsforsetter',
    templatesIntro: 'Start med et ferdig mål, med verdiene du legger inn i appen Fremgang, og hva som skal til hver måned, uke og dag.',
    stepsTitle: 'Kom i gang med nyttårsforsettene i tre trinn',
    steps: [
      { title: 'Velg ett til tre nyttårsforsetter', body: 'Færre mål får mer av oppmerksomheten din. Begynn med dem som betyr mest for deg i år.' },
      { title: 'Legg til en tracker for hvert forsett', body: 'Gi den en målverdi og {date:12-31} som frist, eller et mål per dag eller uke som starter på nytt av seg selv.' },
      { title: 'Logg underveis', body: 'Trykk på en hurtighandling eller en widget hver gang du kommer et steg videre, og sjekk tempoet ditt én gang i uken.' },
    ],
    guideKicker: 'Guide',
    guideTitle: 'Slik holder du nyttårsforsettene dine',
    guideBody: 'Åtte forskningsbaserte vaner som hjelper nyttårsforsettene å vare lenger enn januar.',
    guideLink: 'Les guiden',
    faqTitle: 'Spørsmål',
    faq: [
      { q: 'Hvordan følger jeg opp nyttårsforsettene mine?', a: 'Legg til en tracker i appen Fremgang for hvert nyttårsforsett. Gi den en målverdi, for eksempel 24 bøker eller {money:5000}, og en frist ved årets slutt. Logg fremdriften underveis, så viser appen hvor langt du har kommet, og hvor mye som gjenstår å gjøre hver dag.' },
      { q: 'Hva er et godt nyttårsforsett?', a: 'Et som kan måles. Velg et beløp og en dato i stedet for «spare mer». En stor studie av nyttårsforsetter viste også at mål om å begynne med noe fungerer bedre enn mål om å slutte med noe, så «gå en tur hver dag» slår «sitte mindre».' },
      { q: 'Hva gjør jeg hvis jeg sakker akterut?', a: 'Fortsett. Tempoet per dag oppdateres når du logger, så du vet alltid hva som skal til for å ta det igjen. Passer ikke målet året ditt lenger, kan du endre målverdien eller flytte fristen. Et mindre mål du når, er bedre enn et stort du gir opp.' },
      { q: 'Kan jeg følge et nyttårsforsett som gjentas hver dag eller uke?', a: 'Ja. Still inn trackeren til å tilbakestilles hver dag, uke eller måned, for eksempel 8 glass vann om dagen eller 3 treningsøkter i uken. Den starter på nytt av seg selv og tar vare på hver tidligere periode i historikken.' },
      { q: 'Må jeg begynne {date:01-01}?', a: 'Nei. En tracker kan starte når som helst, og tempoet regnes ut fra dagene du har igjen. Å begynne midt i januar, eller i mars, fungerer like bra.' },
    ],
    ctaTitle: 'Kom i gang med nyttårsforsettene for {year}',
    ctaBody: 'Appen Fremgang for iPhone, iPad og Mac.',
  },

  guide: {
    meta: {
      title: 'Slik holder du nyttårsforsettene {year}: 8 tips | Fremgang',
      description: 'Åtte forskningsbaserte måter å holde nyttårsforsettene lenger enn januar: gjør dem målbare, planlegg tempoet, følg fremdriften og kom deg videre etter en glipp.',
    },
    name: 'Slik holder du dem',
    h1: 'Slik holder du nyttårsforsettene dine',
    intro: 'I en stor studie sa 55 % av dem som hadde nyttårsforsetter, at de hadde holdt dem ett år senere. Disse åtte vanene hjelper deg å bli en av dem.',
    sections: [
      {
        title: 'Ha færre forsetter',
        body: ['Hvert nyttårsforsett konkurrerer om den samme tiden og viljestyrken. Velg ett til tre som betyr mest for deg i år, og gi dem all oppmerksomheten din. Du kan legge til flere når de første har blitt vaner.'],
      },
      {
        title: 'Begynn med noe i stedet for å slutte med noe',
        body: ['I en svensk studie med mer enn 1 000 deltakere lyktes de som ville begynne med noe, oftere etter ett år enn de som prøvde å slutte med noe: 59 % mot 47 % ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). «Gå en tur hver dag» fungerer bedre enn «sitte mindre».'],
      },
      {
        title: 'Gjør det om til et tall og en dato',
        body: ['«Komme i form» er et ønske. «150 treningsøkter innen {date:12-31}» er et mål du kan sjekke. Målverdien forteller hva som teller som ferdig, og datoen hvor raskt du må gå frem.'],
      },
      {
        title: 'Regn ut tempoet',
        body: ['Del målverdien på antall uker eller dager du har. Å spare {money:5000} på ett år blir omtrent {money:96} i uken, og å lese 24 bøker blir omtrent 20 sider om dagen. Et tall per dag eller uke er mye lettere å handle ut fra enn et tall for hele året. Appen Fremgang regner ut dette for deg og oppdaterer det hver gang du logger.'],
      },
      {
        title: 'Følg fremdriften din',
        body: ['En gjennomgang av 138 studier fant at de som fulgte med på fremdriften sin, oftere nådde målene sine, og at effekten var større når de skrev ned fremdriften eller delte den med andre ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Logg fremdriften med en gang, mens den er fersk.'],
      },
      {
        title: 'Planlegg når og hvor',
        body: ['Bestem nøyaktig når du skal gjøre det: «Etter middag leser jeg i 20 minutter.» En gjennomgang av 94 studier fant at slike hvis-så-planer har middels til stor effekt på om man når målene sine ([Gollwitzer og Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). En påminnelse på det tidspunktet hjelper også.'],
      },
      {
        title: 'Ha det der du ser det',
        body: ['Ute av øye, ute av sinn. Legg trackerne dine i en widget på Hjem-skjermen eller Låst skjerm, så ser du hvordan det går hver gang du tar opp telefonen.'],
      },
      {
        title: 'Regn med glipp, og planlegg hvordan du kommer tilbake',
        body: ['Alle går glipp av en dag av og til. Det viktigste er hva du gjør etterpå: Prøv å aldri gå glipp av to dager på rad. Sakker du akterut, viser tempoet nøyaktig hva som skal til for å ta det igjen. Og passer ikke målet livet ditt lenger, kan du endre målverdien eller datoen i stedet for å gi opp.'],
      },
    ],
    templatesTitle: 'Start med en mal',
  },

  templates: {
    savings: {
      meta: {
        title: 'Sparemål {year}: spar {money:5000} på ett år | Fremgang',
        description: 'Mal for et nyttårsforsett om sparing: spar {money:5000} i {year}, omtrent {money:96} i uken. Se planen, legg den inn i appen Fremgang, og se sparepengene vokse.',
      },
      name: 'Spar penger',
      card: 'Spar {money:5000} innen årets slutt',
      h1: 'Spar {money:5000} i {year}',
      intro: 'Et sparemål er et av de enkleste nyttårsforsettene å følge, fordi hvert innskudd er et tall. Slik setter du det opp, og så mye skal til hver måned, uke og dag.',
      setup: 'Legg til en tracker i din valuta med målverdien {money:5000} og fristen {date:12-31}. Appen Fremgang viser deretter hvor mye du må sette av hver dag for å nå målet, og to hurtighandlinger logger et innskudd med ett trykk.',
      pace: [
        { label: 'Hver måned', value: '{money:417}' },
        { label: 'Hver uke', value: '{money:96}' },
        { label: 'Hver dag', value: '{money:14}' },
      ],
      paceNote: 'Begynner du senere enn {date:01-01}? Appen Fremgang regner ut tempoet fra dagene du har igjen.',
      tips: [
        { title: 'Betal deg selv først', body: 'Sett opp en automatisk overføring på lønningsdagen, og logg den i appen Fremgang samme dag.' },
        { title: 'Logg de små seirene', body: 'Penger du sparte ved å droppe et impulskjøp, teller. Overfør dem til sparingen, og logg dem.' },
        { title: 'Gi det navn etter grunnen', body: 'Kall trackeren det pengene skal brukes til, for eksempel Bufferkonto eller Sommerferie. Et mål med en mening er lettere å holde fast ved.' },
      ],
      variant: { title: 'Prøv 52-ukersutfordringen', body: 'Spar {money:1} den første uken, {money:2} den andre uken og så videre, opp til {money:52} i uke 52. Sett målverdien til summen, {money:1378}, og logg hver ukes beløp når du sparer det.' },
    },
    debt: {
      meta: {
        title: 'Betal ned gjeld: {money:6000} i {year} | Fremgang',
        description: 'Mal for et nyttårsforsett om å betale ned gjeld: {money:6000} i {year} med {money:500} i måneden. Logg hver innbetaling og se dagen du blir gjeldfri.',
      },
      name: 'Betal ned gjeld',
      card: 'Betal ned {money:6000} i gjeld på ett år',
      h1: 'Betal ned {money:6000} i gjeld i {year}',
      intro: 'Å se gjelden krympe er en av de beste motivasjonskildene som finnes. Følg hvor mye du har betalt ned, så tar hver innbetaling deg videre.',
      setup: 'Legg til en tracker som teller oppover fra {money:0} til beløpet du vil betale ned, med fristen {date:12-31}, og logg hver innbetaling når du gjør den. Vil du heller se gjelden synke? Sett startverdien til det du skylder og målverdien til {money:0}.',
      pace: [
        { label: 'Hver måned', value: '{money:500}' },
        { label: 'Hver uke', value: '{money:115}' },
        { label: 'Hver dag', value: '{money:16}' },
      ],
      paceNote: 'Betaler du mer enn minstebeløpet? Logg det ekstra også, og se at du blir ferdig tidligere.',
      tips: [
        { title: 'Velg en metode', body: 'Betal ned den minste gjelden først for raske seire (snøballmetoden), eller den med høyest rente først for å betale mindre totalt (snøskredmetoden).' },
        { title: 'Én tracker per gjeld', body: 'Følg hvert kort eller lån for seg, og samle dem i en kategori for å se alt samlet.' },
        { title: 'Logg innbetalinger på lønningsdagen', body: 'En månedlig påminnelse på lønningsdagen holder vanen i gang.' },
      ],
      variant: { title: 'Gjeldfri innen en bestemt dato', body: 'Har du en dato i tankene, for eksempel før en flytting eller et bryllup? Gjør den til frist, så viser appen Fremgang hvor mye du må betale hver dag for å klare det.' },
    },
    reading: {
      meta: {
        title: 'Lesemål {year}: les 24 bøker på ett år | Fremgang',
        description: 'Mal for et nyttårsforsett om å lese mer: 24 bøker i {year}, to i måneden. Logg hver bok, se tempoet ditt, og vit om du er i rute med lesemålet ditt.',
      },
      name: 'Les flere bøker',
      card: 'Les 24 bøker i år',
      h1: 'Les 24 bøker i {year}',
      intro: 'To bøker i måneden blir 24 innen årets slutt. Logg hver bok du leser ut, og se om du ligger foran lesemålet ditt eller må øke tempoet.',
      setup: 'Legg til en tracker med enheten Bøker, målverdien 24 og fristen {date:12-31}. Trykk på hurtighandlingen hver gang du leser ut en bok. Vil du heller telle sider? Velg Sider som enhet i stedet.',
      pace: [
        { label: 'Hver måned', value: '2 bøker' },
        { label: 'Hver uke', value: 'Omtrent 140 sider' },
        { label: 'Hver dag', value: 'Omtrent 20 sider' },
      ],
      paceNote: 'Sidetallene gjelder bøker på omtrent 300 sider.',
      tips: [
        { title: 'Les til samme tid hver dag', body: 'Ti sider til morgenkaffen eller før du sovner, blir en bok i måneden.' },
        { title: 'Ha neste bok klar', body: 'Velg neste bok før du er ferdig med den du leser, så blir det ingen pause mellom bøkene.' },
        { title: 'Tell med lydbøker', body: 'Å lytte teller. Det gjør også en kort bok som får deg inn i lesevanen igjen.' },
      ],
      variant: { title: 'Gjør det til en daglig vane', body: 'Velg Sider som enhet, sett målverdien til 20, og la trackeren tilbakestilles hver dag. Den starter på nytt hver morgen.' },
    },
    running: {
      meta: {
        title: 'Løp {distance:1000} i {year}: løpemål | Fremgang',
        description: 'Mal for et nyttårsforsett om løping: løp {distance:1000} i {year}, omtrent {distance:19.2} i uken. Logg hver løpetur, se tempoet ditt og når du blir ferdig.',
      },
      name: 'Løp mer',
      card: 'Løp {distance:1000} på ett år',
      h1: 'Løp {distance:1000} i {year}',
      intro: '{distance:1000} på ett år høres mye ut. Fordelt blir det omtrent {distance:19.2} i uken, eller tre eller fire rolige løpeturer. Slik følger du det.',
      setup: 'Legg til en tracker for distansen din med målverdien {distance:1000} og fristen {date:12-31}. Logg hver løpetur med en hurtighandling for den vanlige distansen din, eller skriv inn nøyaktig hvor langt du løp.',
      pace: [
        { label: 'Hver måned', value: '{distance:83.3}' },
        { label: 'Hver uke', value: '{distance:19.2}' },
        { label: 'Hver dag', value: '{distance:2.7}' },
      ],
      paceNote: 'De fleste løper ikke hver dag, så følg med på ukestallet, og la prognosen vise om du er i rute.',
      tips: [
        { title: 'Øk gradvis', body: 'Mange trenere anbefaler å ikke øke ukedistansen med mer enn omtrent 10 % om gangen.' },
        { title: 'Bestem hva som teller', body: 'Gåturer, fjellturer og løping på tredemølle kan alle telle mot et distansemål. Bestem på forhånd hva du tar med.' },
        { title: 'Planlegg for de dårlige ukene', body: 'Ferier og forkjølelser skjer. Litt ekstra i de gode ukene gir deg et forsprang når du trenger en pause.' },
      ],
      variant: { title: 'Tell løpeturer i stedet', body: 'Er du ny som løper? Tell turer i stedet for distanse: Velg Treningsøkter som enhet med målverdien 150, omtrent tre i uken.' },
    },
    water: {
      meta: {
        title: 'Drikk mer vann: 8 glass vann om dagen | Fremgang',
        description: 'Mal for et nyttårsforsett om å drikke mer vann: 8 glass om dagen, med en tracker som starter på nytt hver morgen. Logg et glass med ett trykk i widgeten eller appen.',
      },
      name: 'Drikk mer vann',
      card: '8 glass om dagen, hver dag',
      h1: 'Drikk 8 glass vann om dagen',
      intro: 'Å drikke mer vann er et nyttårsforsett du kan vinne hver eneste dag. En tracker som tilbakestilles hver morgen, gir deg et nytt mål, og ett trykk logger hvert glass.',
      setup: 'Legg til en tracker med enheten Glass og målverdien 8, og still den inn til å tilbakestilles hver dag. Med hurtighandlinger for ett og to glass og en widget på Hjem-skjermen logger du med ett enkelt trykk.',
      pace: [
        { label: 'Hver dag', value: '8 glass' },
        { label: 'Hver uke', value: '56 glass' },
        { label: 'På ett år', value: '{n:2920} glass' },
      ],
      paceNote: 'Åtte glass er et vanlig mål, ikke en regel. Hvor mye du trenger, avhenger av deg, så velg et tall som passer deg.',
      tips: [
        { title: 'Ha en flaske innen synsvidde', body: 'En full flaske på skrivebordet er den enkleste påminnelsen som finnes.' },
        { title: 'Knytt det til ting du allerede gjør', body: 'Et glass når du våkner, ett til hvert måltid og ett når du kommer hjem, tar deg et godt stykke på vei.' },
        { title: 'Sett en påminnelse', body: 'En påminnelse om ettermiddagen redder dagene du glemmer det.' },
      ],
      variant: { title: 'Tell flasker i stedet', body: 'Drikker du fra en flaske? Gi en egen enhet et navn, for eksempel Flasker, og sett målverdien til hvor mange du vil drikke hver dag.' },
    },
    weight: {
      meta: {
        title: 'Gå ned {weight:15|7} på seks måneder: vektmål | Fremgang',
        description: 'Mal for et nyttårsforsett om å gå ned i vekt: {weight:15|7} innen {date:06-30} i et jevnt tempo. Logg vekten din og se om du er i rute mot målet ditt.',
      },
      name: 'Gå ned i vekt',
      card: 'Gå ned {weight:15|7} på seks måneder',
      h1: 'Gå ned {weight:15|7} på seks måneder',
      intro: 'Et vektmål fungerer best i et jevnt tempo. Logg vekten din én gang i uken, så viser appen Fremgang hvor langt du har kommet, og om du er i rute til måldatoen.',
      setup: 'Sett startverdien til vekten din i dag og målverdien til målvekten din. Målverdien er lavere, så trackeren teller nedover. Gi den fristen {date:06-30}, og logg hver veiing med Oppdater verdi.',
      pace: [
        { label: 'På seks måneder', value: '{weight:15|7}' },
        { label: 'Hver måned', value: '{weight:2.5|1.2}' },
        { label: 'Hver uke', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Helsemyndigheter som britiske NHS og amerikanske CDC anbefaler et gradvis tempo på omtrent 0,5 til 1 kg i uken. Snakk med legen din om et mål som passer for deg.',
      tips: [
        { title: 'Vei deg samme dag hver uke', body: 'Vekten går opp og ned fra dag til dag. Én veiing i uken, til samme tid på dagen, viser den virkelige trenden.' },
        { title: 'Se på trenden, ikke på dagen', body: 'Diagrammet på trackerens side viser hvilken vei det går, og det betyr mer enn en enkelt registrering.' },
        { title: 'Følg vanene også', body: 'Legg til trackere for det som tar deg dit, for eksempel treningsøkter i uken eller skritt om dagen.' },
      ],
      variant: { title: 'Følg det du gjør i stedet', body: 'Hvis badevekten ikke motiverer deg, kan du følge vanene dine i stedet: treningsøkter i uken, skritt om dagen eller hjemmelagde måltider i uken, hver med sin egen tilbakestilling.' },
    },
    habits: {
      meta: {
        title: 'Habit tracker: tren 3 ganger i uken i {year} | Fremgang',
        description: 'Mal for et nyttårsforsett om en ny vane: tren tre ganger i uken med en tracker som starter på nytt hver uke. Fungerer for alle vaner, fra meditasjon til piano.',
      },
      name: 'Bygg en vane',
      card: 'Tren tre ganger i uken',
      h1: 'Tren tre ganger i uken',
      intro: 'Vaner bygges uke for uke. En tracker som tilbakestilles hver uke, gir deg et lite og tydelig mål, og historikken viser hver uke du har klart det.',
      setup: 'Legg til en tracker med enheten Treningsøkter og målverdien 3, og still den inn til å tilbakestilles hver uke. Med en hurtighandling som legger til én, logger du en treningsøkt med ett enkelt trykk.',
      pace: [
        { label: 'Hver uke', value: '3 treningsøkter' },
        { label: 'Hver måned', value: 'Omtrent 13 treningsøkter' },
        { label: 'På ett år', value: '156 treningsøkter' },
      ],
      paceNote: 'Summen for hver uke lagres i trackerens historikk, så du kan se tilbake på et helt år med uker.',
      tips: [
        { title: 'Begynn mindre enn du tror', body: 'To treningsøkter i uken som du aldri hopper over, slår fem du ikke klarer å holde. Øk målverdien når det føles lett.' },
        { title: 'Sett det inn i kalenderen', body: 'Velg dagene og klokkeslettet, og sett en påminnelse for dem.' },
        { title: 'Hopp aldri over to ganger', body: 'Én glemt treningsøkt er en tilfeldighet. Få inn den neste, så holder vanen seg.' },
      ],
      variant: { title: 'Alle vaner fungerer på samme måte', body: 'Øv på et instrument 150 minutter i uken, mediter 10 minutter om dagen eller studer et språk 5 dager i uken. Velg enheten, målverdien og hvor ofte trackeren skal tilbakestilles.' },
    },
  },

  labels: {
    kicker: 'Mal for nyttårsforsett',
    setupTitle: 'Sett det opp i appen Fremgang',
    paceTitle: 'Hva som skal til',
    tipsTitle: 'Tips for å holde ut',
    moreTitle: 'Flere maler for nyttårsforsetter',
    guideLink: 'Slik holder du nyttårsforsettene dine',
  },

  // The app's own Norwegian strings for the Add Tracker screen; tracker names from its onboarding.
  app: {
    addTracker: 'Legg til tracker',
    name: 'Navn',
    unit: 'Enhet',
    initialValue: 'Startverdi',
    targetValue: 'Målverdi',
    dueDate: 'Frist',
    start: 'Start',
    resets: 'Omstart',
    daily: 'Daglig',
    weekly: 'Ukentlig',
    quickActions: 'Hurtighandlinger',
    addAmount: 'Legg til {amount}',
    units: { books: 'Bøker', glasses: 'Glass', workouts: 'Treningsøkter', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Sparing', debt: 'Nedbetalt gjeld', books: 'Leste bøker', water: 'Vann', workouts: 'Treningsøkter' },
  },
};

export default content;
