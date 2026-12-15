// Gratis kalkulatorer, Norwegian Bokmål. Voice ("du"), the app's name (appen
// Fremgang) and terms (tracker, målverdi, frist, hurtighandlinger, fremdrift)
// as in nb.ts; the Add Tracker card uses the app's own Norwegian labels.
// Amounts are in kroner and metric units through the build tokens. Search
// terms: sparekalkulator, sparemål, gjeldskalkulator, snøballmetoden,
// snøskredmetoden, lesemål, hvor mye vann bør jeg drikke, målvekt.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Gratis målkalkulatorer: sparing, gjeld, lesing og mer | Fremgang',
      description: 'Gratis kalkulatorer for målene dine: hvor mye du må spare, når du blir gjeldfri, sider om dagen, løpedistanse i uken, vann om dagen og når du når målvekten.',
    },
    name: 'Kalkulatorer',
    h1: 'Gratis kalkulatorer for målene dine',
    intro: 'Gjør et mål om til en plan. Hver kalkulator regner ut hva som skal til hver måned, uke eller dag, og viser hvordan du følger det i appen Fremgang.',
    resolutionsTitle: 'Planlegger du nyttårsforsettene dine?',
    resolutionsBody: 'Hver kalkulator hører sammen med en mal for nyttårsforsetter, med verdiene du legger inn i appen Fremgang, og tips for å holde ut.',
    resolutionsLink: 'Se malene for nyttårsforsetter',
    ctaTitle: 'Nå målene dine med appen Fremgang',
    ctaBody: 'Appen Fremgang for iPhone, iPad og Mac.',
  },

  fromResolutions: {
    title: 'Regn ut dine egne tall',
    body: 'Gratis kalkulatorer for sparing, nedbetaling av gjeld, lesing, løping, vanndrikking og målvekt.',
  },

  savings: {
    meta: {
      title: 'Sparekalkulator: hvor mye bør jeg spare i måneden? | Fremgang',
      description: 'Regn ut hvor mye du må spare hver måned, uke og dag for å nå sparemålet ditt innen en bestemt dato, med eller uten rente. Følg det deretter i appen Fremgang.',
    },
    name: 'Sparekalkulator',
    card: 'Hvor mye du må spare hver måned for å nå et mål i tide',
    h1: 'Sparekalkulator for sparemålet ditt',
    intro: 'Skriv inn hvor mye du vil spare, og når du trenger pengene. Se hva som skal til hver måned, uke og dag, og sett opp en tracker som tar deg dit.',
    templateCta: 'Regn ut din egen spareplan med sparekalkulatoren',
    trackBody: 'Legg til en tracker med disse verdiene. Appen Fremgang viser hvor mye du må sette av hver dag, oppdaterer det hver gang du logger et innskudd, og viser om du er i rute.',
    howTitle: 'Slik fungerer kalkulatoren',
    how: [
      'Den tar det som gjenstår å spare, altså sparemålet minus det du allerede har spart, og fordeler det over tiden frem til måldatoen. Å spare {money:5000} fra {date:01-01} til {date:12-31} blir omtrent {money:417} i måneden, {money:96} i uken eller {money:14} om dagen.',
      'Legger du inn en rente, regner kalkulatoren med at renten legges til hver måned og blir stående på kontoen, så du trenger å sette inn litt mindre. Beløpene rundes opp, så du blir ferdig i tide.',
    ],
    faq: [
      { q: 'Hvor mye bør jeg spare hver måned?', a: 'Ta sparemålet ditt, trekk fra det du allerede har spart, og del på antall måneder du har igjen. Kalkulatoren gjør dette for deg og viser også beløpene per uke og per dag, som kan føles lettere å håndtere.' },
      { q: 'Hvordan sparer jeg {money:5000} på ett år?', a: 'Sett av omtrent {money:417} i måneden, {money:96} i uken eller {money:14} om dagen. En automatisk overføring på lønningsdagen gjør sparingen til en selvfølge, og en tracker i appen Fremgang viser om du ligger foran eller bak skjema.' },
      { q: 'Hva om jeg begynner sent eller hopper over en måned?', a: 'Endre startdatoen, så regner kalkulatoren ut det nye beløpet fra tiden du har igjen. I appen Fremgang oppdateres tempoet per dag hver gang du logger, så du vet alltid hva som skal til for å ta det igjen.' },
    ],
    fields: {
      goal: 'Sparemål',
      saved: 'Spart så langt',
      rate: 'Rente',
      rateHint: 'Den effektive årsrenten på sparekontoen din.',
    },
    out: {
      label: 'Spar hver måned',
      sentence: 'Spar {month} i måneden fra {start} for å nå {goal} innen {due}.',
      interest: 'Opptjent rente',
      done: 'Du har allerede spart {goal}. På tide med et større mål?',
    },
  },

  debt: {
    meta: {
      title: 'Gjeldskalkulator: snøballmetoden eller snøskredmetoden | Fremgang',
      description: 'Sammenlign snøballmetoden og snøskredmetoden: se når du blir gjeldfri, hvor mye rente du betaler, og hvilken gjeld du bør betale ned først.',
    },
    name: 'Gjeldskalkulator',
    card: 'Snøball eller snøskred: når du blir gjeldfri',
    h1: 'Gjeldskalkulator: snøballmetoden eller snøskredmetoden?',
    intro: 'List opp gjelden din og hvor mye du kan betale hver måned. Se når du blir gjeldfri med hver metode, hvor mye rente du betaler, og hvilken gjeld du bør ta tak i først.',
    templateCta: 'Sammenlign snøball og snøskred med gjeldskalkulatoren',
    trackBody: 'Legg til en tracker med disse verdiene, og logg hver innbetaling når du gjør den. Appen Fremgang viser hvor langt du har kommet, og om du er i rute til å bli gjeldfri i tide. Vil du heller følge hver gjeld for seg? Legg til én tracker per gjeld, og samle dem i en kategori.',
    howTitle: 'Snøball eller snøskred?',
    how: [
      'Med begge metodene betaler du minstebeløpet på all gjeld og bruker resten av månedsbudsjettet på én gjeld om gangen. Når den er nedbetalt, går beløpet videre til den neste, så du betaler samme sum hver måned til du er gjeldfri.',
      'Snøballmetoden betaler ned den minste gjelden først. Du blir kvitt den første gjelden raskere, og de raske seirene hjelper mange med å holde ut. Snøskredmetoden betaler ned gjelden med høyest rente først, så du betaler mindre rente totalt.',
      'Kalkulatoren legger til renten på hver gjeld månedlig og regner med at du ikke låner mer. De nøyaktige tallene fra långiveren kan avvike litt.',
    ],
    faq: [
      { q: 'Hva er snøballmetoden?', a: 'Du betaler minstebeløpet på all gjeld og bruker alle ekstra penger på den minste gjelden. Når den er nedbetalt, går beløpet videre til den nest minste, så innbetalingene dine vokser som en snøball.' },
      { q: 'Hva er snøskredmetoden?', a: 'Du betaler minstebeløpet på all gjeld og bruker alle ekstra penger på gjelden med høyest rente. Det koster minst i renter, fordi den dyreste gjelden forsvinner først.' },
      { q: 'Hvilken metode er best?', a: 'Snøskredmetoden koster like mye eller mindre i renter. Snøballmetoden gir deg raskere seire. Den beste metoden er den du holder fast ved, så hvis forskjellen i renter er liten, kan de tidlige seirene være verdt det.' },
    ],
    fields: {
      debts: 'Gjelden din',
      name: 'Navn',
      balance: 'Restgjeld',
      rate: 'Rente',
      minimum: 'Minstebeløp',
      samples: ['Kredittkort', 'Billån', 'Forbrukslån'],
      newName: 'Gjeld {n}',
      add: 'Legg til gjeld',
      remove: 'Fjern {name}',
      extra: 'Ekstra innbetaling hver måned',
      extraHint: 'I tillegg til minstebeløpene.',
    },
    out: {
      budget: 'Du betaler {amount} i måneden totalt.',
      snowball: 'Snøball',
      snowballHint: 'Minst gjeld først',
      avalanche: 'Snøskred',
      avalancheHint: 'Høyest rente først',
      debtFree: 'Gjeldfri',
      time: 'Tid',
      interest: 'Renter totalt',
      first: 'Første gjeld nedbetalt',
      order: 'Rekkefølge',
      saves: 'Med snøskredmetoden sparer du {amount} i renter.',
      sooner: 'Med snøballmetoden er den første gjelden nedbetalt {time} tidligere.',
      same: 'Begge metodene betaler ned denne gjelden i samme rekkefølge, så resultatet blir det samme.',
      never: 'Disse innbetalingene dekker ikke rentene, så gjelden fortsetter å vokse. Øk den ekstra innbetalingen eller minstebeløpene.',
      tooLong: 'Med disse innbetalingene ville det ta mer enn 50 år. Prøv en større ekstra innbetaling.',
      incomplete: 'Skriv inn restgjeld, rente og minstebeløp for hver gjeld.',
    },
  },

  reading: {
    meta: {
      title: 'Lesekalkulator: hvor mange sider om dagen? | Fremgang',
      description: 'Finn ut hvor mange sider om dagen du må lese for å nå lesemålet ditt, enten det er 12, 24 eller 52 bøker i år, og hvor lang tid det tar hver dag.',
    },
    name: 'Lesekalkulator',
    card: 'Sider om dagen for å nå lesemålet ditt',
    h1: 'Lesekalkulator for lesemålet ditt',
    intro: 'Skriv inn hvor mange bøker du vil lese, og innen når. Se hvor mange sider om dagen som skal til, hvor lang tid det tar, og hvor ofte du leser ut en bok.',
    templateCta: 'Regn ut sider om dagen med lesekalkulatoren',
    trackBody: 'Legg til en tracker med disse verdiene, og trykk på hurtighandlingen hver gang du leser ut en bok. Appen Fremgang viser om du ligger foran lesemålet ditt eller må øke tempoet.',
    howTitle: 'Slik fungerer kalkulatoren',
    how: [
      'Den ganger bøkene du har igjen, med gjennomsnittlig lengde, og deler deretter sidene på antall dager frem til måldatoen. 24 bøker på 300 sider på ett år blir {n:7200} sider, eller omtrent 20 sider om dagen.',
      'Lesetiden regnes ut fra lesehastigheten din. 40 sider i timen er et rolig tempo for en vanlig roman; ta tiden på deg selv i ti minutter for å finne ditt eget.',
    ],
    faq: [
      { q: 'Hvor mange sider om dagen for å lese 52 bøker i året?', a: 'Omtrent 43 sider om dagen, hvis bøkene dine i snitt har 300 sider. Med 40 sider i timen blir det litt over en time om dagen.' },
      { q: 'Hvor mange bøker kan jeg lese på ett år?', a: '20 sider om dagen blir omtrent 24 bøker på 300 sider i året. Ti sider om dagen blir omtrent 12 bøker.' },
      { q: 'Teller lydbøker?', a: 'Det er ditt mål, så du bestemmer. Mange lesere teller dem med. Logg dem i den samme trackeren, eller legg til en egen for lytting.' },
    ],
    fields: {
      books: 'Bøker å lese',
      pages: 'Sider per bok',
      read: 'Leste bøker så langt',
      speed: 'Lesehastighet',
      speedHint: 'Sider i timen.',
    },
    out: {
      label: 'Les hver dag',
      sentence: 'Les {pages} om dagen for å lese ut {books} innen {due}.',
      minutes: 'Lesetid per dag',
      month: 'Bøker i måneden',
      everyBook: 'Tid per bok',
      done: 'Du har allerede lest {books}. På tide med et større mål?',
    },
  },

  running: {
    meta: {
      title: 'Løpekalkulator: planlegg årsdistansen din | Fremgang',
      description: 'Gjør et løpemål for året, for eksempel {distance:1000}, om til en distanse per uke og per løpetur, med en plan for å øke trygt.',
    },
    name: 'Løpekalkulator',
    card: 'Ukedistanse for et løpemål for året',
    h1: 'Løpekalkulator for løpemålet ditt',
    intro: 'Skriv inn distansemålet ditt og hvor ofte du løper. Se hvor langt du må løpe hver uke og hver tur, og hvordan du bygger deg opp dit.',
    templateCta: 'Planlegg ukedistansen med løpekalkulatoren',
    trackBody: 'Legg til en tracker med disse verdiene, og logg hver løpetur med en hurtighandling. Appen Fremgang viser tempoet ditt, og om du er i rute til å bli ferdig i tide.',
    howTitle: 'Slik fungerer kalkulatoren',
    how: [
      'Den deler distansen du har igjen, på antall uker frem til måldatoen og deretter på antall løpeturer i uken. Å løpe {distance:1000} på ett år blir omtrent {distance:19.2} i uken, eller {distance:6.4} per tur med tre turer i uken.',
      'Løper du kortere enn det i dag? Skriv inn den nåværende ukedistansen din for å få en opptrappingsplan. Mange trenere anbefaler å ikke øke med mer enn omtrent 10 % i uken, så planen øker i det tempoet og holder deretter en jevn ukedistanse som likevel får deg i mål i tide.',
    ],
    faq: [
      { q: 'Hvor langt i uken er {distance:1000} i året?', a: 'Omtrent {distance:19.2} i uken, eller {distance:2.7} om dagen. Tre turer i uken på omtrent {distance:6.4} hver tar deg dit.' },
      { q: 'Hvor raskt bør jeg øke ukedistansen?', a: 'En vanlig tommelfingerregel er maks omtrent 10 % i uken, med en lettere uke med noen ukers mellomrom. Øk gradvis, og lytt til kroppen.' },
      { q: 'Teller gåturer mot et løpemål?', a: 'Det er ditt mål, så du bestemmer. Gåturer, fjellturer og løping på tredemølle kan alle telle. Bestem på forhånd hva du tar med, og logg det i den samme trackeren.' },
    ],
    fields: {
      goal: 'Distansemål',
      done: 'Allerede løpt',
      runs: 'Løpeturer i uken',
      now: 'Hvor langt du løper i uken nå',
      nowHint: 'For en plan som bygger deg opp til målet.',
    },
    out: {
      label: 'Løp hver uke',
      sentence: 'Løp {week} i uken for å nå {goal} innen {due}.',
      perRun: 'Per tur',
      ramp: 'Løper du {now} i uken nå? Øk med omtrent 10 % i uken, så er du oppe i {target} i uken innen {date}. Hold det nivået, så blir du ferdig i tide.',
      rampTooShort: 'Med 10 % økning i uken fra {now} når du ikke målet innen {due}. Prøv en senere dato eller en kortere distanse.',
      already: 'Med {now} i uken løper du allerede nok til å bli ferdig i tide.',
      done: 'Du har allerede løpt {goal}. På tide med et større mål?',
    },
    tracker: { mile: 'Løpte miles', kilometer: 'Løpte kilometer' },
  },

  water: {
    meta: {
      title: 'Vannkalkulator: hvor mye vann bør jeg drikke? | Fremgang',
      description: 'Regn ut omtrent hvor mye vann du bør drikke om dagen ut fra vekten din og hvor mye du trener, og hvor mange glass det blir. Følg det deretter i appen Fremgang.',
    },
    name: 'Vannkalkulator',
    card: 'Hvor mye vann du bør drikke om dagen',
    h1: 'Vannkalkulator: hvor mye vann trenger du?',
    intro: 'Skriv inn vekten din og hvor mye du trener. Se omtrent hvor mye vann du bør drikke hver dag, og hvor mange glass det blir.',
    templateCta: 'Finn dagsmålet ditt med vannkalkulatoren',
    trackBody: 'Legg til en tracker med disse verdiene. Den starter på nytt hver morgen, og en hurtighandling eller en widget logger hvert glass med ett trykk.',
    howTitle: 'Slik fungerer kalkulatoren',
    how: [
      'Den tar utgangspunkt i en vanlig tommelfingerregel: omtrent 33 ml vann per kilo kroppsvekt. Den legger til {volume:12|350} for hver halvtime med trening, og {volume:17|500} hvis det er varmt eller du svetter mye.',
      'Til sammenligning anslår [US National Academies](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) det totale væskebehovet til omtrent {volume:91|2700} om dagen for kvinner og {volume:125|3700} for menn, der omtrent 80 % kommer fra drikke og resten fra maten.',
      'Dette er et anslag for friske voksne, ikke medisinske råd. For de fleste er tørsten en god rettesnor. Har du en hjerte- eller nyresykdom, eller er du gravid eller ammer, bør du spørre legen din hvor mye som er riktig for deg.',
    ],
    faq: [
      { q: 'Hvor mye vann bør jeg drikke om dagen?', a: 'Det avhenger av størrelsen din, hvor aktiv du er, og været. Et vanlig anslag er omtrent 33 ml per kilo kroppsvekt: rundt {volume:80|2300} for en som veier {weight:160|70}, pluss mer når du trener.' },
      { q: 'Teller kaffe og te?', a: 'Ja. Vann, melk, te og kaffe teller alle med i væsken du trenger, og det gjør også vannet i mat som frukt, grønnsaker og suppe.' },
      { q: 'Hvordan kan jeg drikke mer vann?', a: 'Ha en flaske innen synsvidde, drikk et glass til hvert måltid, og logg hvert glass i appen Fremgang. Når du ser hvor mange glass som gjenstår i dag, blir det lettere å ta det neste.' },
    ],
    fields: {
      weight: 'Vekten din',
      exercise: 'Trening per dag',
      exerciseHint: 'I minutter.',
      hot: 'Det er varmt der jeg bor, eller jeg svetter mye',
      glass: 'Glasstørrelse',
    },
    out: {
      label: 'Drikk hver dag',
      sentence: 'Sikt på omtrent {total} om dagen: {glasses} à {size}.',
      base: 'For vekten din',
      exercise: 'For trening',
      hot: 'For varmen',
      glasses: 'Glass om dagen',
      note: 'Et anslag for friske voksne. Du får også vann fra maten, og tørsten er en god rettesnor.',
    },
  },

  weight: {
    meta: {
      title: 'Målvektkalkulator: når når jeg målvekten min? | Fremgang',
      description: 'Finn ut hvilken dato du når målvekten din i et jevnt tempo. Skriv inn vekten din, målet ditt og et tempo per uke, og følg deretter vekten i appen Fremgang.',
    },
    name: 'Målvektkalkulator',
    card: 'Datoen du når målvekten din',
    h1: 'Når når jeg målvekten min?',
    intro: 'Skriv inn nåværende vekt, målet ditt og et tempo per uke. Se hvilken dato du er der, og sett opp en tracker for å følge fremdriften din.',
    templateCta: 'Finn måldatoen din med målvektkalkulatoren',
    trackBody: 'Legg til en tracker med disse verdiene, og logg vekten din én gang i uken. Appen Fremgang viser hvor langt du har kommet, og om du er i rute til måldatoen.',
    howTitle: 'Slik fungerer kalkulatoren',
    how: [
      'Den deler vekten du vil gå ned, på tempoet ditt per uke for å finne antall uker, og teller dem fra startdatoen din. Å gå ned {weight:20|10} med {weight:1|0.5} i uken tar 20 uker, omtrent fire og en halv måned.',
      'Ekte fremdrift følger ikke en rett linje. Vekten går opp og ned fra dag til dag, så vei deg én gang i uken, til samme tid på dagen, og se på trenden.',
      'Helsemyndigheter som britiske NHS og amerikanske CDC anbefaler å gå ned omtrent 0,5 til 1 kg i uken. Denne kalkulatoren er ikke medisinske råd; snakk med legen din om et mål og et tempo som passer for deg.',
    ],
    faq: [
      { q: 'Hvor lang tid tar det å gå ned {weight:20|10}?', a: 'Med {weight:1|0.5} i uken omtrent 20 uker, eller fire og en halv måned. Med {weight:2|1} i uken omtrent 10 uker.' },
      { q: 'Kan jeg bruke den til å gå opp i vekt?', a: 'Ja. Skriv inn et mål over den nåværende vekten din, så viser kalkulatoren når du er der i tempoet ditt per uke.' },
      { q: 'Hvorfor går ikke vekten ned hver uke?', a: 'Svingninger i væske, salt og mat fra dag til dag kan skjule fremdriften din i en uke eller to. Se på trenden over en måned; diagrammet i appen Fremgang viser hvilken vei det går.' },
    ],
    fields: {
      current: 'Nåværende vekt',
      goal: 'Målvekt',
      pace: 'Tempo',
      perWeek: '{amount} i uken',
    },
    out: {
      label: 'Du når målet ditt',
      sentence: 'Med {pace} i uken når du {goal} den {date}.',
      lose: 'Vektnedgang',
      gain: 'Vektøkning',
      note: 'NHS og CDC anbefaler omtrent 0,5 til 1 kg i uken. Snakk med legen din om et mål som passer for deg.',
      same: 'Du har allerede nådd målvekten din.',
    },
  },

  labels: {
    kicker: 'Gratis kalkulator',
    start: 'Startdato',
    due: 'Måldato',
    unit: 'Enhet',
    optional: '(valgfritt)',
    resultTitle: 'Planen din',
    trackTitle: 'Følg det i appen Fremgang',
    templateLink: 'Mal for nyttårsforsett: {name}',
    moreTitle: 'Flere gratis kalkulatorer',
    faqTitle: 'Spørsmål',
    noscript: 'Denne kalkulatoren krever JavaScript. Slå det på i nettleseren for å se planen din.',
    per: { month: 'Hver måned', week: 'Hver uke', day: 'Hver dag' },
    timeLeft: 'Tid igjen',
    dateOrder: 'Velg en måldato etter startdatoen.',
    number: 'Skriv inn et tall over null.',
    counts: {
      pages: { one: '{n} side', other: '{n} sider' },
      books: { one: '{n} bok', other: '{n} bøker' },
      glasses: { one: '{n} glass', other: '{n} glass' },
    },
  },
};

export default content;
