// Gratis beregnere, Danish. Voice "du" and Apple's comma style, as on Apple's
// Danish pages; tracker words (målværdi, deadline, hurtig handling) match the rest
// of the Danish site, the Add Tracker card uses the app's own Danish labels,
// and running text names the app "appen Fremskridt".
// Search terms: opsparingsberegner, hvor meget skal jeg spare op, gældsberegner,
// sneboldmetoden, lavinemetoden, læsemål, sider om dagen, løbemål, hvor meget
// vand skal man drikke, målvægt.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Gratis beregnere: opsparing, gæld, læsning og mere | Fremskridt',
      description: 'Gratis beregnere til dine mål: hvor meget du skal spare op, hvornår du er gældfri, sider om dagen, kilometer om ugen, vand om dagen og din målvægt.',
    },
    name: 'Beregnere',
    h1: 'Gratis beregnere til dine mål',
    intro: 'Gør et mål til en plan. Hver beregner regner ud, hvad det kræver hver måned, uge eller dag, og viser, hvordan du følger det i appen Fremskridt.',
    resolutionsTitle: 'Planlægger du dine nytårsforsætter?',
    resolutionsBody: 'Til hver beregner hører en skabelon til nytårsforsætter med de værdier, du skal indtaste i appen Fremskridt, og tips til at holde fast.',
    resolutionsLink: 'Se skabelonerne',
    ctaTitle: 'Nå dine mål med appen Fremskridt',
    ctaBody: 'Fremskridt til iPhone, iPad og Mac.',
  },

  fromResolutions: {
    title: 'Regn dine egne tal ud',
    body: 'Gratis beregnere til opsparing, gældsafvikling, læsning, løb, vand og målvægt.',
  },

  savings: {
    meta: {
      title: 'Opsparingsberegner: hvor meget skal jeg spare op? | Fremskridt',
      description: 'Regn ud, hvor meget du skal spare op hver måned, uge og dag for at nå dit opsparingsmål til tiden, med eller uden renter. Følg det derefter i appen Fremskridt.',
    },
    name: 'Opsparingsberegner',
    card: 'Hvor meget du skal spare op om måneden for at nå et mål til tiden',
    h1: 'Opsparingsberegner: hvor meget skal jeg spare op?',
    intro: 'Indtast, hvor meget du vil spare op, og hvornår du skal bruge pengene. Se, hvad det kræver hver måned, uge og dag, og opret en tracker, der får dig i mål.',
    templateCta: 'Regn din egen opsparingsplan ud med opsparingsberegneren',
    trackBody: 'Tilføj en tracker med disse værdier. Appen Fremskridt viser, hvor meget du skal lægge til side hver dag, opdaterer det, hver gang du registrerer en indbetaling, og fortæller dig, om du er på rette spor.',
    howTitle: 'Sådan virker beregneren',
    how: [
      'Den tager det, du mangler at spare op, altså dit mål minus det, du allerede har sparet, og fordeler det over tiden frem til din måldato. At spare {money:5000} op fra {date:01-01} til {date:12-31} svarer til ca. {money:417} om måneden, {money:96} om ugen eller {money:14} om dagen.',
      'Hvis du indtaster en rente, går beregneren ud fra, at renten tilskrives hver måned og bliver stående på kontoen, så du selv skal indbetale lidt mindre. Beløbene rundes op, så du når i mål til tiden.',
    ],
    faq: [
      { q: 'Hvor meget skal jeg spare op om måneden?', a: 'Tag dit mål, træk det fra, du allerede har sparet op, og divider med de måneder, du har tilbage. Beregneren gør det for dig og viser også beløbene pr. uge og pr. dag, som tit føles lettere at overskue.' },
      { q: 'Hvordan sparer jeg {money:5000} op på et år?', a: 'Læg ca. {money:417} til side om måneden, {money:96} om ugen eller {money:14} om dagen. En automatisk overførsel på lønningsdagen gør opsparingen til en selvfølge, og en tracker i appen Fremskridt viser, om du er foran eller bagud.' },
      { q: 'Hvad hvis jeg starter sent eller springer en måned over?', a: 'Ret startdatoen, så finder beregneren det nye beløb ud fra den tid, du har tilbage. I appen Fremskridt opdateres det daglige tempo, hver gang du registrerer, så du altid ved, hvad der skal til for at indhente det.' },
    ],
    fields: {
      goal: 'Opsparingsmål',
      saved: 'Sparet op indtil nu',
      rate: 'Rente',
      rateHint: 'Den årlige rente på din opsparingskonto.',
    },
    out: {
      label: 'Spar op hver måned',
      sentence: 'Spar {month} op om måneden fra {start} for at nå {goal} senest {due}.',
      interest: 'Optjente renter',
      done: 'Du har allerede sparet {goal} op. Tid til et større mål?',
    },
  },

  debt: {
    meta: {
      title: 'Gældsberegner: sneboldmetoden eller lavinemetoden | Fremskridt',
      description: 'Sammenlign sneboldmetoden og lavinemetoden: Se, hvornår du er gældfri, hvor meget du betaler i renter, og hvilken gæld du skal betale af først.',
    },
    name: 'Gældsberegner',
    card: 'Snebold eller lavine: hvornår du er gældfri',
    h1: 'Gældsberegner: snebold eller lavine?',
    intro: 'Skriv din gæld ind, og hvor meget du kan betale hver måned. Se, hvornår du er gældfri med hver metode, hvor meget du betaler i renter, og hvilken gæld du skal tage fat på først.',
    templateCta: 'Sammenlign snebold og lavine med gældsberegneren',
    trackBody: 'Tilføj en tracker med disse værdier, og registrer hver betaling, når du foretager den. Appen Fremskridt viser, hvor langt du er nået, og om du er på rette spor til at blive gældfri til tiden. Vil du hellere følge hver gæld for sig? Så tilføj en tracker pr. gæld, og saml dem i en kategori.',
    howTitle: 'Snebold eller lavine?',
    how: [
      'Med begge metoder betaler du minimumsbeløbet på al din gæld og bruger resten af dit månedlige budget på én gæld ad gangen. Når den er betalt, går dens betaling videre til den næste, så du betaler det samme beløb hver måned, indtil du er gældfri.',
      'Sneboldmetoden betaler den mindste saldo af først. Du bliver hurtigere fri af din første gæld, og de hurtige sejre hjælper mange med at holde ved. Lavinemetoden betaler den højeste rente af først, så du betaler mindre i renter i alt.',
      'Beregneren tilskriver renter på hver gæld månedligt og går ud fra, at du ikke låner mere. Din banks eller långivers præcise tal kan afvige en smule.',
    ],
    faq: [
      { q: 'Hvad er sneboldmetoden?', a: 'Du betaler minimumsbeløbet på al din gæld og bruger alle ekstra penge på den mindste saldo. Når den er betalt, går dens betaling videre til den næstmindste, så dine betalinger vokser som en snebold.' },
      { q: 'Hvad er lavinemetoden?', a: 'Du betaler minimumsbeløbet på al din gæld og bruger alle ekstra penge på gælden med den højeste rente. Det koster mindst i renter, fordi den dyreste gæld forsvinder først.' },
      { q: 'Hvilken metode er bedst?', a: 'Lavinemetoden koster det samme eller mindre i renter. Sneboldmetoden giver dig hurtigere sejre. Den bedste metode er den, du holder fast i, så hvis forskellen i renter er lille, kan de tidlige sejre være det værd.' },
    ],
    fields: {
      debts: 'Din gæld',
      name: 'Navn',
      balance: 'Saldo',
      rate: 'Rente',
      minimum: 'Minimumsbetaling',
      samples: ['Kreditkort', 'Billån', 'Forbrugslån'],
      newName: 'Gæld {n}',
      add: 'Tilføj gæld',
      remove: 'Fjern {name}',
      extra: 'Ekstra betaling hver måned',
      extraHint: 'Oven i dine minimumsbetalinger.',
    },
    out: {
      budget: 'Du betaler {amount} i alt om måneden.',
      snowball: 'Snebold',
      snowballHint: 'Mindste saldo først',
      avalanche: 'Lavine',
      avalancheHint: 'Højeste rente først',
      debtFree: 'Gældfri',
      time: 'Tid',
      interest: 'Renter i alt',
      first: 'Første gæld betalt',
      order: 'Rækkefølge',
      saves: 'Med lavinemetoden sparer du {amount} i renter.',
      sooner: 'Med sneboldmetoden er din første gæld betalt {time} tidligere.',
      same: 'Begge metoder betaler denne gæld af i samme rækkefølge, så resultatet er det samme.',
      never: 'Disse betalinger dækker ikke renterne, så saldoen bliver ved med at vokse. Hæv den ekstra betaling eller minimumsbetalingerne.',
      tooLong: 'Med disse betalinger ville det tage mere end 50 år. Prøv med en større ekstra betaling.',
      incomplete: 'Indtast en saldo, en rente og en minimumsbetaling for hver gæld.',
    },
  },

  reading: {
    meta: {
      title: 'Læsemål: hvor mange sider om dagen? | Fremskridt',
      description: 'Find ud af, hvor mange sider du skal læse om dagen for at nå dit læsemål, uanset om det er 12, 24 eller 52 bøger i år, og hvor lang tid det tager hver dag.',
    },
    name: 'Læsemålsberegner',
    card: 'Sider om dagen til dit læsemål',
    h1: 'Beregn dit læsemål',
    intro: 'Indtast, hvor mange bøger du vil læse, og hvornår du vil være færdig. Se, hvor mange sider om dagen det kræver, hvor lang tid det tager, og hvor ofte du læser en bog færdig.',
    templateCta: 'Regn dine sider om dagen ud med læsemålsberegneren',
    trackBody: 'Tilføj en tracker med disse værdier, og tryk på den hurtige handling, hver gang du har læst en bog færdig. Appen Fremskridt viser, om du er foran med dit læsemål eller skal sætte tempoet op.',
    howTitle: 'Sådan virker beregneren',
    how: [
      'Den ganger de bøger, du mangler at læse, med deres gennemsnitlige længde og dividerer siderne med dagene frem til din måldato. 24 bøger på 300 sider på et år er {n:7200} sider, eller ca. 20 sider om dagen.',
      'Læsetiden kommer fra din læsehastighed. 40 sider i timen er et roligt tempo for en typisk roman. Tag tid på dig selv i ti minutter for at finde dit eget.',
    ],
    faq: [
      { q: 'Hvor mange sider om dagen skal jeg læse for at nå 52 bøger om året?', a: 'Ca. 43 sider om dagen, hvis dine bøger i gennemsnit er på 300 sider. Med 40 sider i timen er det lidt over en time om dagen.' },
      { q: 'Hvor mange bøger kan jeg læse på et år?', a: '20 sider om dagen giver ca. 24 bøger på 300 sider om året. Ti sider om dagen giver ca. 12 bøger.' },
      { q: 'Tæller lydbøger med?', a: 'Det er dit mål, så det bestemmer du. Mange læsere tæller dem med. Registrer dem i den samme tracker, eller tilføj en ekstra tracker til lytning.' },
    ],
    fields: {
      books: 'Bøger, du vil læse',
      pages: 'Sider pr. bog',
      read: 'Læst indtil nu',
      speed: 'Læsehastighed',
      speedHint: 'Sider i timen.',
    },
    out: {
      label: 'Læs hver dag',
      sentence: 'Læs {pages} om dagen for at nå {books} senest {due}.',
      minutes: 'Læsetid om dagen',
      month: 'Bøger om måneden',
      everyBook: 'Tid pr. bog',
      done: 'Du har allerede læst {books}. Tid til et større mål?',
    },
  },

  running: {
    meta: {
      title: 'Løbemål: planlæg din distance for året | Fremskridt',
      description: 'Gør et løbemål for året, f.eks. {distance:1000}, til en distance om ugen og pr. løbetur med en plan, så du kan bygge op på en sikker måde.',
    },
    name: 'Løbemålsberegner',
    card: 'Kilometer om ugen til dit løbemål for året',
    h1: 'Beregn dit løbemål',
    intro: 'Indtast dit distancemål, og hvor ofte du løber. Se, hvor langt du skal løbe hver uge og på hver tur, og hvordan du bygger op til det.',
    templateCta: 'Planlæg dine kilometer om ugen med løbemålsberegneren',
    trackBody: 'Tilføj en tracker med disse værdier, og registrer hver løbetur med en hurtig handling. Appen Fremskridt viser dit tempo, og om du er på rette spor til at nå i mål til tiden.',
    howTitle: 'Sådan virker beregneren',
    how: [
      'Den dividerer den distance, du mangler, med ugerne frem til din måldato og derefter med dine løbeture om ugen. At løbe {distance:1000} på et år er ca. {distance:19.2} om ugen, eller {distance:6.4} pr. tur med tre ture om ugen.',
      'Løber du mindre end det nu? Indtast din nuværende ugentlige distance for at få en opbygningsplan. Mange trænere anbefaler ikke at lægge mere end ca. 10 % til om ugen, så planen bygger op i det tempo og holder derefter en fast ugentlig distance, der stadig får dig i mål til tiden.',
    ],
    faq: [
      { q: 'Hvor langt om ugen er {distance:1000} om året?', a: 'Ca. {distance:19.2} om ugen eller {distance:2.7} om dagen. Tre løbeture om ugen på ca. {distance:6.4} hver får dig i mål.' },
      { q: 'Hvor hurtigt skal jeg øge min ugentlige distance?', a: 'En almindelig tommelfingerregel er højst ca. 10 % om ugen med en lettere uge med få ugers mellemrum. Byg langsomt op, og lyt til din krop.' },
      { q: 'Tæller gåture med i et løbemål?', a: 'Det er dit mål, så det bestemmer du. Gåture, vandreture og løb på løbebånd kan alle tælle. Beslut på forhånd, hvad du vil tage med, og registrer det i den samme tracker.' },
    ],
    fields: {
      goal: 'Distancemål',
      done: 'Allerede løbet',
      runs: 'Løbeture om ugen',
      now: 'Hvor langt du løber om ugen nu',
      nowHint: 'Til en plan, der bygger op til dit mål.',
    },
    out: {
      label: 'Løb hver uge',
      sentence: 'Løb {week} om ugen for at nå {goal} senest {due}.',
      perRun: 'Pr. løbetur',
      ramp: 'Løber du {now} om ugen nu? Læg ca. 10 % til hver uge, så når du {target} om ugen den {date}. Hold det niveau, så når du i mål til tiden.',
      rampTooShort: 'Med 10 % mere om ugen fra {now} når du ikke i mål senest {due}. Prøv en senere dato eller en kortere distance.',
      already: 'Med {now} om ugen løber du allerede nok til at nå i mål til tiden.',
      done: 'Du har allerede løbet {goal}. Tid til et større mål?',
    },
    tracker: { mile: 'Løbne miles', kilometer: 'Løbne kilometer' },
  },

  water: {
    meta: {
      title: 'Hvor meget vand skal man drikke om dagen? | Fremskridt',
      description: 'Få et skøn over, hvor meget vand du skal drikke om dagen ud fra din vægt og din træning, og hvor mange glas det er. Følg det derefter i appen Fremskridt.',
    },
    name: 'Vandberegner',
    card: 'Hvor meget vand du skal drikke om dagen',
    h1: 'Hvor meget vand skal jeg drikke om dagen?',
    intro: 'Indtast din vægt, og hvor meget du træner. Se cirka, hvor meget vand du skal drikke hver dag, og hvor mange glas det er.',
    templateCta: 'Find dit daglige mål med vandberegneren',
    trackBody: 'Tilføj en tracker med disse værdier. Den starter forfra hver morgen, og en hurtig handling eller en widget registrerer hvert glas med ét tryk.',
    howTitle: 'Sådan virker beregneren',
    how: [
      'Den tager udgangspunkt i en almindelig tommelfingerregel: ca. 33 ml vand pr. kilo kropsvægt. Den lægger {volume:12|350} til for hver halve time, du træner, og {volume:17|500}, hvis det er varmt, eller du sveder meget.',
      'Til sammenligning anslår [US National Academies](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) det samlede væskebehov til ca. {volume:91|2700} om dagen for kvinder og {volume:125|3700} for mænd, hvoraf ca. 80 % kommer fra drikkevarer og resten fra mad.',
      'Det er et skøn for raske voksne, ikke lægefaglig rådgivning. For de fleste er tørst en god rettesnor. Hvis du har en hjerte- eller nyresygdom, er gravid eller ammer, så spørg din læge, hvor meget der er rigtigt for dig.',
    ],
    faq: [
      { q: 'Hvor meget vand skal jeg drikke om dagen?', a: 'Det afhænger af din størrelse, hvor aktiv du er, og vejret. Et almindeligt skøn er ca. 33 ml pr. kilo kropsvægt: ca. {volume:80|2300} for en, der vejer {weight:160|70}, plus mere, når du træner.' },
      { q: 'Tæller kaffe og te med?', a: 'Ja. Vand, mælk, te og kaffe tæller alle med i den væske, du har brug for, og det gør vandet i mad som frugt, grøntsager og suppe også.' },
      { q: 'Hvordan drikker jeg mere vand?', a: 'Hav en flaske inden for synsvidde, drik et glas til hvert måltid, og registrer hvert glas i appen Fremskridt. Når du kan se, hvor mange glas der mangler i dag, får du et lille skub til at tage det næste.' },
    ],
    fields: {
      weight: 'Din vægt',
      exercise: 'Træning om dagen',
      exerciseHint: 'I minutter.',
      hot: 'Der er varmt, hvor jeg bor, eller jeg sveder meget',
      glass: 'Glasstørrelse',
    },
    out: {
      label: 'Drik hver dag',
      sentence: 'Sigt efter ca. {total} om dagen: {glasses} à {size}.',
      base: 'Til din vægt',
      exercise: 'Til træning',
      hot: 'Til varmen',
      glasses: 'Glas om dagen',
      note: 'Et skøn for raske voksne. Du får også vand fra maden, og tørst er en god rettesnor.',
    },
  },

  weight: {
    meta: {
      title: 'Målvægtsberegner: hvornår når jeg min målvægt? | Fremskridt',
      description: 'Find den dato, hvor du når din målvægt i et roligt tempo. Indtast din vægt, dit mål og et ugentligt tempo, og følg dine fremskridt i appen Fremskridt.',
    },
    name: 'Målvægtsberegner',
    card: 'Datoen, hvor du når din målvægt',
    h1: 'Hvornår når jeg min målvægt?',
    intro: 'Indtast din nuværende vægt, dit mål og et ugentligt tempo. Se, hvilken dato du når dit mål, og opret en tracker, så du kan følge dine fremskridt.',
    templateCta: 'Find din måldato med målvægtsberegneren',
    trackBody: 'Tilføj en tracker med disse værdier, og registrer din vægt en gang om ugen. Appen Fremskridt viser, hvor langt du er nået, og om du er på rette spor til din måldato.',
    howTitle: 'Sådan virker beregneren',
    how: [
      'Den dividerer den vægt, du vil tabe, med dit ugentlige tempo for at finde antallet af uger og tæller dem fra din startdato. At tabe {weight:20|10} med {weight:1|0.5} om ugen tager 20 uger, ca. fire en halv måned.',
      'Virkelige fremskridt følger ikke en lige linje. Vægten svinger fra dag til dag, så vej dig en gang om ugen på samme tidspunkt af dagen, og hold øje med tendensen.',
      'Sundhedsmyndigheder som det britiske NHS og det amerikanske CDC anbefaler et vægttab på ca. 0,5–1 kg om ugen. Beregneren er ikke lægefaglig rådgivning. Tal med din læge om et mål og et tempo, der passer til dig.',
    ],
    faq: [
      { q: 'Hvor lang tid tager det at tabe {weight:20|10}?', a: 'Med {weight:1|0.5} om ugen ca. 20 uger, eller fire en halv måned. Med {weight:2|1} om ugen ca. 10 uger.' },
      { q: 'Kan jeg bruge den til at tage på?', a: 'Ja. Indtast et mål, der er højere end din nuværende vægt, så viser beregneren, hvornår du når det med dit ugentlige tempo.' },
      { q: 'Hvorfor falder min vægt ikke hver uge?', a: 'Udsving i væske, salt og mad kan skjule dine fremskridt i en uge eller to. Se på tendensen over en måned. Diagrammet i appen Fremskridt viser, hvilken retning du bevæger dig i.' },
    ],
    fields: {
      current: 'Nuværende vægt',
      goal: 'Målvægt',
      pace: 'Tempo',
      perWeek: '{amount} om ugen',
    },
    out: {
      label: 'Du når dit mål den',
      sentence: 'Med {pace} om ugen når du {goal} den {date}.',
      lose: 'At tabe',
      gain: 'At tage på',
      note: 'NHS og CDC anbefaler ca. 0,5–1 kg om ugen. Tal med din læge om et mål, der passer til dig.',
      same: 'Du har allerede nået din målvægt.',
    },
  },

  labels: {
    kicker: 'Gratis beregner',
    start: 'Startdato',
    due: 'Måldato',
    unit: 'Enhed',
    optional: '(valgfrit)',
    resultTitle: 'Din plan',
    trackTitle: 'Følg det i appen Fremskridt',
    templateLink: 'Skabelon til nytårsforsæt: {name}',
    moreTitle: 'Flere gratis beregnere',
    faqTitle: 'Spørgsmål',
    noscript: 'Denne beregner kræver JavaScript. Slå det til i din browser for at se din plan.',
    per: { month: 'Om måneden', week: 'Om ugen', day: 'Om dagen' },
    timeLeft: 'Tid tilbage',
    dateOrder: 'Vælg en måldato efter startdatoen.',
    number: 'Indtast et tal over nul.',
    counts: {
      pages: { one: '{n} side', other: '{n} sider' },
      books: { one: '{n} bog', other: '{n} bøger' },
      glasses: { one: '{n} glas', other: '{n} glas' },
    },
  },
};

export default content;
