// Nytårsforsætter, Danish. Voice "du" and Apple's comma style, as on Apple's
// Danish pages. The app is in Danish as Fremskridt ("appen Fremskridt" in
// running text), so the Add Tracker card and the units named in the copy are
// the app's own strings (Bøger, Sider, Glas, Træningspas, Opdater værdi).
// Terms: tracker, mål/målværdi, deadline, hurtige handlinger, skabelon.
// Weight guidance names the NHS and the CDC. Search terms: nytårsforsætter,
// holde nytårsforsætter, spare op, opsparingsmål, 52-ugers-spareudfordringen,
// gældsafvikling, læsemål, løbemål, vægttab, vanetracker.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Hold dine nytårsforsætter i {year} med en tracker | Fremskridt',
      description: 'Gør dine nytårsforsætter for {year} til mål, du kan se: en målværdi, en deadline og tempoet derhen. Med skabeloner til opsparing, læsning, løb og meget mere.',
    },
    name: 'Nytårsforsætter',
    h1: 'En tracker til nytårsforsætter, der holder dig i gang hele året',
    intro: 'Giv hvert forsæt et tal og en dato. Appen Fremskridt viser, hvor langt du er nået, hvor meget du skal nå hver dag, og om du er på rette spor til at nå i mål senest {date:12-31}.',
    whyTitle: 'Hvorfor forsætter fiser ud, og hvordan en tracker hjælper',
    whyBody: 'De fleste forsætter ender ikke med en beslutning om at stoppe. De fiser ud, et par oversprungne dage ad gangen, fordi intet viser dig, at du sakker bagud, før det føles for sent at indhente det. Med en tracker har du dine fremskridt for øje hver dag.',
    benefits: [
      { title: 'Et tal, ikke et ønske', body: '»Læse mere« bliver til 24 bøger inden {date:12-31}. En klar målværdi fortæller dig præcis, hvornår du er i mål.' },
      { title: 'Dagens tempo', body: 'Appen Fremskridt regner ud, hvor meget du skal nå hver dag for at blive færdig til tiden, og opdaterer det, hver gang du registrerer.' },
      { title: 'Altid i syne', body: 'Widgets på hjemmeskærmen og låseskærmen holder dine forsætter der, hvor du ser dem hver dag.' },
    ],
    templatesTitle: 'Skabeloner til nytårsforsætter',
    templatesIntro: 'Start med et færdigt mål: de værdier, du skal indtaste i appen Fremskridt, og hvad det kræver hver måned, uge og dag.',
    stepsTitle: 'Sæt dine forsætter op i tre trin',
    steps: [
      { title: 'Vælg et til tre forsætter', body: 'Færre mål får mere af din opmærksomhed. Start med dem, der betyder mest for dig i år.' },
      { title: 'Tilføj en tracker til hvert forsæt', body: 'Giv den en målværdi og {date:12-31} som deadline, eller et dagligt eller ugentligt mål, der starter forfra af sig selv.' },
      { title: 'Registrer undervejs', body: 'Tryk på en hurtig handling eller en widget, hver gang du gør fremskridt, og tjek dit tempo en gang om ugen.' },
    ],
    guideKicker: 'Vejledning',
    guideTitle: 'Sådan holder du dine nytårsforsætter',
    guideBody: 'Otte vaner, underbygget af forskning, der hjælper dine forsætter med at holde længere end januar.',
    guideLink: 'Læs vejledningen',
    faqTitle: 'Spørgsmål',
    faq: [
      { q: 'Hvordan holder jeg styr på mine nytårsforsætter?', a: 'Tilføj en tracker i appen Fremskridt for hvert forsæt. Giv den en målværdi, f.eks. 24 bøger eller {money:5000}, og en deadline ved årets udgang. Registrer dine fremskridt, efterhånden som du gør dem, så viser appen, hvor langt du er nået, og hvor meget der mangler hver dag.' },
      { q: 'Hvad er et godt nytårsforsæt?', a: 'Et, du kan måle. I stedet for »spare mere op« skal du vælge et beløb og en dato. Et stort studie af nytårsforsætter viste også, at mål om at begynde på noget virker bedre end mål om at holde op med noget. »Gå en tur hver dag« slår altså »sidde mindre stille«.' },
      { q: 'Hvad hvis jeg kommer bagud?', a: 'Bliv ved. Dit daglige tempo opdateres, hver gang du registrerer, så du altid ved, hvad der skal til for at indhente det. Hvis målet ikke længere passer til dit år, så ret målværdien, eller flyt deadlinen. Et mindre mål, du når, er bedre end et stort, du opgiver.' },
      { q: 'Kan jeg følge et forsæt, der gentages hver dag eller uge?', a: 'Ja. Indstil trackeren til at starte forfra hver dag, uge eller måned, f.eks. til 8 glas vand om dagen eller 3 træningspas om ugen. Den starter forfra af sig selv og gemmer alle tidligere perioder i sin historik.' },
      { q: 'Skal jeg starte den {date:01-01}?', a: 'Nej. En tracker kan starte på en hvilken som helst dag, og tempoet beregnes ud fra de dage, du har tilbage. At starte midt i januar eller i marts fungerer lige så godt.' },
    ],
    ctaTitle: 'Kom i gang med dine forsætter for {year}',
    ctaBody: 'Fremskridt til iPhone, iPad og Mac.',
  },

  guide: {
    meta: {
      title: 'Sådan holder du dine nytårsforsætter i {year} | Fremskridt',
      description: 'Otte forskningsbaserede råd til at holde dine nytårsforsætter efter januar: Gør dem målbare, planlæg tempoet, følg dine fremskridt, og kom igen efter et svigt.',
    },
    name: 'Sådan holder du dem',
    h1: 'Sådan holder du dine nytårsforsætter',
    intro: 'I et stort studie sagde 55 % af dem, der havde lavet nytårsforsætter, at de stadig holdt dem et år senere. Disse otte vaner hjælper dig med at blive en af dem.',
    sections: [
      {
        title: 'Tag færre forsætter',
        body: ['Hvert forsæt kæmper om den samme tid og viljestyrke. Vælg de et til tre, der betyder mest i år, og giv dem din fulde opmærksomhed. Du kan tilføje flere, når de første er blevet til vaner.'],
      },
      {
        title: 'Begynd på noget i stedet for at holde op med noget',
        body: ['I et studie med over 1.000 deltagere havde de, hvis forsætter handlede om at begynde på noget, større succes efter et år end dem, der prøvede at holde op med noget: 59 % mod 47 % ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). »Gå en tur hver dag« virker bedre end »sidde mindre stille«.'],
      },
      {
        title: 'Gør det til et tal og en dato',
        body: ['»Kom i form« er et ønske. »150 træningspas inden {date:12-31}« er et mål, du kan tjekke. Målværdien fortæller dig, hvornår du er i mål, og datoen, hvor hurtigt du skal gå frem.'],
      },
      {
        title: 'Regn tempoet ud',
        body: ['Divider målværdien med de uger eller dage, du har. At spare {money:5000} op på et år er ca. {money:96} om ugen, og at læse 24 bøger er ca. 20 sider om dagen. Et dagligt eller ugentligt tal er langt lettere at handle på end et årligt. Appen Fremskridt regner det ud for dig og opdaterer det, hver gang du registrerer.'],
      },
      {
        title: 'Følg dine fremskridt',
        body: ['En gennemgang af 138 studier viste, at folk, der fulgte med i deres fremskridt, oftere nåede deres mål, og at effekten var større, når de skrev fremskridtene ned eller delte dem med andre ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Registrer dine fremskridt, lige når du har gjort dem, mens det er frisk i hukommelsen.'],
      },
      {
        title: 'Planlæg hvornår og hvor',
        body: ['Beslut præcis, hvornår du vil handle: »Efter aftensmaden læser jeg i 20 minutter.« En gennemgang af 94 studier viste, at den slags hvis-så-planer har en mellemstor til stor effekt på at nå sine mål ([Gollwitzer og Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). En påmindelse på det tidspunkt hjælper også.'],
      },
      {
        title: 'Hav det for øje',
        body: ['Ude af øje, ude af sind. Læg dine trackere i en widget på hjemmeskærmen eller låseskærmen, så du ser, hvordan det går, hver gang du tager telefonen frem.'],
      },
      {
        title: 'Regn med svigt, og planlæg dit comeback',
        body: ['Alle springer en dag over en gang imellem. Det afgørende er, hvad du gør bagefter: Prøv aldrig at springe over to gange i træk. Hvis du kommer bagud, viser dit tempo præcis, hvad der skal til for at indhente det. Og hvis målet ikke længere passer til dit liv, så ret målværdien eller datoen i stedet for at give op.'],
      },
    ],
    templatesTitle: 'Start med en skabelon',
  },

  templates: {
    savings: {
      meta: {
        title: 'Opsparingsmål: spar {money:5000} op i {year} | Fremskridt',
        description: 'Skabelon til dit opsparingsforsæt: spar {money:5000} op i {year} med ca. {money:96} om ugen. Se planen, sæt den op i appen Fremskridt, og se din opsparing vokse.',
      },
      name: 'Spar penge op',
      card: 'Spar {money:5000} op inden årets udgang',
      h1: 'Spar {money:5000} op i {year}',
      intro: 'Et opsparingsmål er et af de letteste forsætter at følge, for hver indbetaling er et tal. Her kan du se, hvordan du sætter det op, og hvad det kræver hver måned, uge og dag.',
      setup: 'Tilføj en tracker i din valuta med {money:5000} som målværdi og {date:12-31} som deadline. Appen Fremskridt viser så, hvor meget du skal lægge til side hver dag for at nå det, og to hurtige handlinger registrerer en indbetaling med ét tryk.',
      pace: [
        { label: 'Om måneden', value: '{money:417}' },
        { label: 'Om ugen', value: '{money:96}' },
        { label: 'Om dagen', value: '{money:14}' },
      ],
      paceNote: 'Starter du senere end {date:01-01}? Appen Fremskridt beregner tempoet ud fra de dage, du har tilbage.',
      tips: [
        { title: 'Betal dig selv først', body: 'Opret en automatisk overførsel på lønningsdagen, og registrer den i appen Fremskridt samme dag.' },
        { title: 'Registrer de små sejre', body: 'Penge, du sparer ved at droppe et impulskøb, tæller med. Overfør dem til opsparingen, og registrer dem.' },
        { title: 'Navngiv den efter formålet', body: 'Kald trackeren det, pengene er til, f.eks. Nødopsparing eller Sommerferie. Et mål med et formål er lettere at holde fast i.' },
      ],
      variant: { title: 'Prøv 52-ugers-spareudfordringen', body: 'Spar {money:1} op i uge 1, {money:2} i uge 2 og så videre op til {money:52} i uge 52. Sæt målværdien til det samlede beløb, {money:1378}, og registrer hver uges beløb, når du har sparet det op.' },
    },
    debt: {
      meta: {
        title: 'Gældsafvikling: betal {money:6000} af i {year} | Fremskridt',
        description: 'Skabelon til dit forsæt om at afvikle gæld: betal {money:6000} af i {year} med {money:500} om måneden. Følg hver betaling, og se, hvornår du er gældfri.',
      },
      name: 'Betal gæld af',
      card: 'Betal {money:6000} i gæld af på et år',
      h1: 'Betal {money:6000} i gæld af i {year}',
      intro: 'At se en saldo skrumpe er noget af det mest motiverende, der findes. Følg med i, hvor meget du har betalt af, så rykker hver betaling dig et skridt nærmere målet.',
      setup: 'Tilføj en tracker, der tæller op fra {money:0} til det beløb, du vil betale af, med {date:12-31} som deadline, og registrer hver betaling, når du foretager den. Vil du hellere se saldoen falde? Så sæt startværdien til det, du skylder, og målværdien til {money:0} i stedet.',
      pace: [
        { label: 'Om måneden', value: '{money:500}' },
        { label: 'Om ugen', value: '{money:115}' },
        { label: 'Om dagen', value: '{money:16}' },
      ],
      paceNote: 'Betaler du mere end minimumsbeløbet? Registrer også det ekstra, og se din slutdato rykke tættere på.',
      tips: [
        { title: 'Vælg en metode', body: 'Betal den mindste saldo af først for at få hurtige sejre (sneboldmetoden), eller den højeste rente først for at betale mindre i alt (lavinemetoden).' },
        { title: 'Én tracker pr. gæld', body: 'Følg hvert kort eller lån for sig, og saml dem i en kategori, så du kan se dem alle sammen.' },
        { title: 'Registrer betalinger på lønningsdagen', body: 'En månedlig påmindelse på lønningsdagen holder vanen i gang.' },
      ],
      variant: { title: 'Gældfri inden en bestemt dato', body: 'Har du en dato i tankerne, f.eks. inden en flytning eller et bryllup? Gør den til deadline, så viser appen Fremskridt, hvor meget du skal betale af hver dag for at nå det.' },
    },
    reading: {
      meta: {
        title: 'Læsemål: læs 24 bøger i {year} | Fremskridt',
        description: 'Skabelon til dit læseforsæt: læs 24 bøger i {year}, to om måneden. Registrer hver bog, se dit tempo, og se, om du er på rette spor mod dit læsemål.',
      },
      name: 'Læs flere bøger',
      card: 'Læs 24 bøger i år',
      h1: 'Læs 24 bøger i {year}',
      intro: 'To bøger om måneden bliver til 24 ved årets udgang. Registrer hver bog, du læser færdig, og se, om du er foran med dit læsemål eller skal sætte tempoet op.',
      setup: 'Tilføj en tracker med Bøger som enhed, 24 som målværdi og {date:12-31} som deadline. Tryk på den hurtige handling, hver gang du har læst en bog færdig. Vil du hellere tælle sider? Så vælg Sider som enhed i stedet.',
      pace: [
        { label: 'Om måneden', value: '2 bøger' },
        { label: 'Om ugen', value: 'Ca. 140 sider' },
        { label: 'Om dagen', value: 'Ca. 20 sider' },
      ],
      paceNote: 'Sidetallene gælder for bøger på ca. 300 sider.',
      tips: [
        { title: 'Læs på samme tid hver dag', body: 'Ti sider til morgenkaffen eller før sengetid bliver til en bog om måneden.' },
        { title: 'Hav den næste bog klar', body: 'Vælg din næste bog, før du er færdig med den, du læser nu, så der ikke opstår et hul mellem bøgerne.' },
        { title: 'Tæl lydbøger med', body: 'Lytning tæller. Det gør en kort bog, der får dig i gang igen, også.' },
      ],
      variant: { title: 'Gør det til en daglig vane', body: 'Vælg Sider som enhed, sæt målværdien til 20, og lad trackeren starte forfra hver dag. Så begynder den på ny hver morgen.' },
    },
    running: {
      meta: {
        title: 'Løb {distance:1000} i {year}: tracker til dit løbemål | Fremskridt',
        description: 'Skabelon til dit løbeforsæt: løb {distance:1000} i {year}, ca. {distance:19.2} om ugen. Registrer hver løbetur, se dit tempo, og se, hvornår du er i mål.',
      },
      name: 'Løb mere',
      card: 'Løb {distance:1000} på et år',
      h1: 'Løb {distance:1000} i {year}',
      intro: '{distance:1000} på et år lyder af meget. Delt op er det ca. {distance:19.2} om ugen, eller tre-fire rolige løbeture. Her kan du se, hvordan du følger det.',
      setup: 'Tilføj en tracker til din distance med {distance:1000} som målværdi og {date:12-31} som deadline. Registrer hver løbetur med en hurtig handling for din sædvanlige distance, eller skriv det præcise tal.',
      pace: [
        { label: 'Om måneden', value: '{distance:83.3}' },
        { label: 'Om ugen', value: '{distance:19.2}' },
        { label: 'Om dagen', value: '{distance:2.7}' },
      ],
      paceNote: 'De fleste løber ikke hver dag, så hold øje med tallet for ugen, og lad din prognose fortælle dig, om du er på rette spor.',
      tips: [
        { title: 'Byg langsomt op', body: 'Mange trænere anbefaler, at du ikke øger din ugentlige distance med mere end ca. 10 % ad gangen.' },
        { title: 'Beslut, hvad der tæller', body: 'Gåture, vandreture og løb på løbebånd kan alle tælle med i et distancemål. Beslut på forhånd, hvad du vil tage med.' },
        { title: 'Planlæg for de dårlige uger', body: 'Ferier og forkølelser sker. Lidt ekstra i de gode uger holder dig foran, når du har brug for en pause.' },
      ],
      variant: { title: 'Tæl løbeture i stedet', body: 'Er du lige begyndt? Så tæl løbeture i stedet for distance: Vælg Træningspas som enhed med en målværdi på 150, ca. tre om ugen.' },
    },
    water: {
      meta: {
        title: 'Drik mere vand: 8 glas vand om dagen | Fremskridt',
        description: 'Skabelon til dit vandforsæt: drik 8 glas om dagen med en tracker, der starter forfra hver morgen. Registrer et glas med ét tryk fra en widget eller appen.',
      },
      name: 'Drik mere vand',
      card: '8 glas om dagen, hver dag',
      h1: 'Drik 8 glas vand om dagen',
      intro: 'At drikke mere vand er et forsæt, du kan vinde hver eneste dag. En tracker, der starter forfra hver morgen, giver dig et nyt mål, og ét tryk registrerer hvert glas.',
      setup: 'Tilføj en tracker med Glas som enhed og 8 som målværdi, og indstil den til at starte forfra hver dag. Med hurtige handlinger til et og to glas og en widget på hjemmeskærmen registrerer du hvert glas med ét tryk.',
      pace: [
        { label: 'Om dagen', value: '8 glas' },
        { label: 'Om ugen', value: '56 glas' },
        { label: 'På et år', value: '{n:2920} glas' },
      ],
      paceNote: 'Otte glas er et almindeligt mål, ikke en regel. Hvor meget du har brug for, afhænger af dig, så vælg et tal, der passer til dig.',
      tips: [
        { title: 'Hav en flaske inden for synsvidde', body: 'En fuld flaske på skrivebordet er den nemmeste påmindelse, der findes.' },
        { title: 'Knyt det til noget, du allerede gør', body: 'Et glas, når du står op, et til hvert måltid og et, når du kommer hjem, bringer dig det meste af vejen.' },
        { title: 'Indstil en påmindelse', body: 'En påmindelse om eftermiddagen redder de dage, hvor du glemmer det.' },
      ],
      variant: { title: 'Tæl flasker i stedet', body: 'Drikker du af en flaske? Navngiv din egen enhed, f.eks. Flasker, og sæt målværdien til det antal, du vil drikke hver dag.' },
    },
    weight: {
      meta: {
        title: 'Vægttab: tab {weight:15|7} på seks måneder | Fremskridt',
        description: 'Skabelon til dit vægttabsforsæt: tab {weight:15|7} inden {date:06-30} i et roligt tempo. Registrer din vægt, og se, om du er på rette spor mod dit mål.',
      },
      name: 'Tab dig',
      card: 'Tab {weight:15|7} på seks måneder',
      h1: 'Tab {weight:15|7} på seks måneder',
      intro: 'Et vægtmål fungerer bedst i et roligt tempo. Registrer din vægt en gang om ugen, så viser appen Fremskridt, hvor langt du er nået, og om du er på rette spor til din måldato.',
      setup: 'Sæt startværdien til din vægt i dag og målværdien til din målvægt. Målværdien er lavere, så trackeren tæller ned. Giv den {date:06-30} som deadline, og registrer hver vejning med Opdater værdi.',
      pace: [
        { label: 'På seks måneder', value: '{weight:15|7}' },
        { label: 'Om måneden', value: '{weight:2.5|1.2}' },
        { label: 'Om ugen', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Sundhedsmyndigheder som det britiske NHS og det amerikanske CDC anbefaler et gradvist tempo på ca. 0,5–1 kg om ugen. Tal med din læge om et mål, der passer til dig.',
      tips: [
        { title: 'Vej dig samme dag hver uge', body: 'Vægten svinger fra dag til dag. Én vejning om ugen på samme tidspunkt af dagen viser den reelle tendens.' },
        { title: 'Se på tendensen, ikke på dagen', body: 'Diagrammet på trackerens side viser, hvilken retning du bevæger dig i, og det betyder mere end en enkelt registrering.' },
        { title: 'Følg også vanerne', body: 'Tilføj trackere for det, der bringer dig i mål, f.eks. træningspas om ugen eller skridt om dagen.' },
      ],
      variant: { title: 'Følg det, du gør, i stedet', body: 'Hvis vægten ikke motiverer dig, så følg dine vaner: træningspas om ugen, skridt om dagen eller hjemmelavede måltider om ugen, hver med sin egen genstart.' },
    },
    habits: {
      meta: {
        title: 'Vanetracker: træn 3 gange om ugen i {year} | Fremskridt',
        description: 'Skabelon til et vaneforsæt: træn tre gange om ugen med en tracker, der starter forfra hver uge. Den virker til enhver vane, fra meditation til klaver.',
      },
      name: 'Skab en vane',
      card: 'Træn tre gange om ugen',
      h1: 'Træn tre gange om ugen',
      intro: 'Vaner bygges op uge for uge. En tracker, der starter forfra hver uge, giver dig et lille, klart mål, og dens historik viser hver uge, hvor du nåede det.',
      setup: 'Tilføj en tracker med Træningspas som enhed og 3 som målværdi, og indstil den til at starte forfra hver uge. Med en hurtig handling, der lægger én til, registrerer du et træningspas med ét tryk.',
      pace: [
        { label: 'Om ugen', value: '3 træningspas' },
        { label: 'Om måneden', value: 'Ca. 13 træningspas' },
        { label: 'På et år', value: '156 træningspas' },
      ],
      paceNote: 'Hver uges total bliver i trackerens historik, så du kan se tilbage på et helt års uger.',
      tips: [
        { title: 'Start mindre, end du tror', body: 'To træningspas om ugen, som du aldrig springer over, slår fem, du ikke kan holde. Hæv målværdien, når det føles let.' },
        { title: 'Sæt det i kalenderen', body: 'Vælg dagene og tidspunktet, og indstil en påmindelse til dem.' },
        { title: 'Spring aldrig over to gange', body: 'Ét misset træningspas er bare et bump på vejen. Få det næste med, så holder vanen kursen.' },
      ],
      variant: { title: 'Alle vaner fungerer på samme måde', body: 'Øv dig på et instrument 150 minutter om ugen, mediter 10 minutter om dagen, eller øv et sprog 5 dage om ugen. Vælg enheden, målværdien, og hvor ofte trackeren starter forfra.' },
    },
  },

  labels: {
    kicker: 'Skabelon til nytårsforsæt',
    setupTitle: 'Sæt det op i appen Fremskridt',
    paceTitle: 'Det skal der til',
    tipsTitle: 'Tips til at holde fast',
    moreTitle: 'Flere skabeloner til nytårsforsætter',
    guideLink: 'Sådan holder du dine forsætter',
  },

  // The Add Tracker screen, in the app's own Danish strings.
  app: {
    addTracker: 'Tilføj tracker',
    name: 'Navn',
    unit: 'Enhed',
    initialValue: 'Startværdi',
    targetValue: 'Målværdi',
    dueDate: 'Frist',
    start: 'Start',
    resets: 'Genstart',
    daily: 'Dagligt',
    weekly: 'Ugentligt',
    quickActions: 'Hurtige handlinger',
    addAmount: 'Tilføj {amount}',
    units: { books: 'Bøger', glasses: 'Glas', workouts: 'Træningspas', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Opsparing', debt: 'Afbetalt gæld', books: 'Læste bøger', water: 'Vand', workouts: 'Træningspas' },
  },
};

export default content;
