// Novoročné predsavzatia, Slovak. Formal "vy", as in the rest of the Slovak copy.
// The app is in Slovak („aplikácia Pokrok“): the drawn Add Tracker card uses its
// Slovak strings, a tracker is a počítadlo, as in the app, and units and buttons
// the copy names are quoted as the app shows them („Knihy“, „Aktualizovať
// hodnotu“). Plain-text amounts are metric (kg); money stays in tokens (EUR).
// Search terms: novoročné predsavzatia, ako dodržať predsavzatia, sporiaci cieľ,
// 52-týždňová výzva, čitateľský cieľ, bežecký cieľ, pitný režim, chudnutie, návyky.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Novoročné predsavzatia {year} pod kontrolou | Pokrok',
      description: 'Premeňte predsavzatia na rok {year} na ciele, ktoré máte na očiach: cieľová hodnota, termín a tempo. Šablóny na sporenie, čítanie, beh a ďalšie.',
    },
    name: 'Novoročné predsavzatia',
    h1: 'Novoročné predsavzatia, pri ktorých vydržíte celý rok',
    intro: 'Dajte každému predsavzatiu číslo a dátum. Aplikácia Pokrok ukáže, kam ste sa už dostali, koľko máte každý deň urobiť a či to do {date:12-31} stihnete.',
    whyTitle: 'Prečo predsavzatia vyšumia a ako pomáha ich sledovať',
    whyBody: 'Väčšina predsavzatí sa neskončí rozhodnutím s tým seknúť. Vyšumia postupne, pár vynechaných dní tu a pár tam, pretože nič neukazuje, že zaostávate, kým sa nezdá, že je na dobiehanie neskoro. Keď pokrok sledujete, máte ho každý deň pred očami.',
    benefits: [
      { title: 'Číslo namiesto želania', body: 'Z „viac čítať“ sa stane 24 kníh do {date:12-31}. Jasná cieľová hodnota presne hovorí, kedy máte hotovo.' },
      { title: 'Dnešné tempo', body: 'Aplikácia Pokrok vypočíta, koľko musíte každý deň urobiť, aby ste to stihli načas, a s každým záznamom to prepočíta.' },
      { title: 'Stále na očiach', body: 'Widgety na ploche a zamknutej obrazovke držia vaše predsavzatia tam, kde ich uvidíte každý deň.' },
    ],
    templatesTitle: 'Šablóny predsavzatí',
    templatesIntro: 'Začnite s hotovým cieľom: s hodnotami, ktoré zadáte do aplikácie Pokrok, a s tým, čo si vyžaduje každý mesiac, týždeň a deň.',
    stepsTitle: 'Nastavte si predsavzatia v troch krokoch',
    steps: [
      { title: 'Vyberte jedno až tri predsavzatia', body: 'Menej cieľov dostane viac pozornosti. Začnite tými, na ktorých vám tento rok záleží najviac.' },
      { title: 'Ku každému pridajte počítadlo', body: 'Dajte mu cieľovú hodnotu a termín {date:12-31}, alebo denný či týždenný cieľ, ktorý sám začína odznova.' },
      { title: 'Priebežne zapisujte', body: 'Zakaždým, keď sa posuniete, klepnite na rýchlu akciu alebo widget a raz týždenne skontrolujte svoje tempo.' },
    ],
    guideKicker: 'Sprievodca',
    guideTitle: 'Ako dodržať novoročné predsavzatia',
    guideBody: 'Osem návykov podložených výskumom, vďaka ktorým predsavzatia vydržia aj po januári.',
    guideLink: 'Prečítať sprievodcu',
    faqTitle: 'Otázky',
    faq: [
      { q: 'Ako sledovať novoročné predsavzatia?', a: 'Pre každé predsavzatie pridajte do aplikácie Pokrok počítadlo. Dajte mu cieľovú hodnotu, napríklad 24 kníh alebo {money:5000}, a termín na konci roka. Priebežne zapisujte, ako postupujete, a aplikácia Pokrok ukáže, kam ste sa dostali a koľko vám každý deň zostáva urobiť.' },
      { q: 'Aké je dobré novoročné predsavzatie?', a: 'Také, ktoré sa dá zmerať. Namiesto „viac šetriť“ si zvoľte sumu a dátum. Veľká štúdia novoročných predsavzatí navyše zistila, že ciele niečo začať robiť fungujú lepšie ako ciele s niečím prestať, takže „každý deň sa ísť prejsť“ vyhráva nad „menej sedieť“.' },
      { q: 'Čo ak začnem zaostávať?', a: 'Pokračujte. Denné tempo sa s každým záznamom prepočíta, takže vždy viete, čo treba, aby ste to dohnali. Ak cieľ prestane zodpovedať vášmu roku, zmeňte ho alebo posuňte termín. Menší cieľ, ktorý splníte, je lepší ako veľký, ktorý vzdáte.' },
      { q: 'Môžem sledovať predsavzatie, ktoré sa opakuje každý deň alebo týždeň?', a: 'Áno. Nastavte, aby sa počítadlo resetovalo denne, týždenne alebo mesačne, napríklad 8 pohárov vody denne alebo 3 tréningy týždenne. Samo začne odznova a každé uplynulé obdobie si ponechá v histórii.' },
      { q: 'Musím začať {date:01-01}?', a: 'Nie. Počítadlo môže začať ktorýkoľvek deň a tempo sa vypočíta z dní, ktoré vám zostávajú. Začať v polovici januára alebo v marci funguje rovnako dobre.' },
    ],
    ctaTitle: 'Pustite sa do predsavzatí na rok {year}',
    ctaBody: 'Aplikácia Pokrok pre iPhone, iPad a Mac.',
  },

  guide: {
    meta: {
      title: 'Ako dodržať novoročné predsavzatia v roku {year} | Pokrok',
      description: 'Osem výskumom podložených spôsobov, ako dodržať novoročné predsavzatia aj po januári: merateľné ciele, plánované tempo, sledovanie pokroku a návrat po zaváhaní.',
    },
    name: 'Ako ich dodržať',
    h1: 'Ako dodržať novoročné predsavzatia',
    intro: 'Vo veľkej štúdii 55 % ľudí, ktorí si dali novoročné predsavzatia, uviedlo, že ich po roku dodržali. Týchto osem návykov vám pomôže patriť medzi nich.',
    sections: [
      {
        title: 'Dajte si menej predsavzatí',
        body: ['Každé predsavzatie súperí o rovnaký čas a rovnakú vôľu. Vyberte jedno až tri, na ktorých vám tento rok záleží najviac, a venujte im plnú pozornosť. Ďalšie môžete pridať, keď sa z tých prvých stanú návyky.'],
      },
      {
        title: 'Niečo začnite namiesto toho, aby ste s niečím prestávali',
        body: ['V štúdii s viac ako 1 000 ľuďmi mali po roku väčší úspech tí, ktorých predsavzatia sa týkali toho, že niečo začnú, ako tí, ktorí sa snažili s niečím prestať: 59 % oproti 47 % ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). „Každý deň sa ísť prejsť“ funguje lepšie ako „menej sedieť“.'],
      },
      {
        title: 'Urobte z neho číslo a dátum',
        body: ['„Dostať sa do formy“ je želanie. „150 tréningov do {date:12-31}“ je cieľ, ktorý môžete overiť. Cieľová hodnota hovorí, kedy máte hotovo, a dátum, ako rýchlo musíte postupovať.'],
      },
      {
        title: 'Vypočítajte si tempo',
        body: ['Vydeľte cieľovú hodnotu počtom týždňov alebo dní, ktoré máte. Našetriť {money:5000} za rok znamená zhruba {money:96} týždenne a prečítať 24 kníh zhruba 20 strán denne. S denným alebo týždenným číslom sa pracuje oveľa ľahšie ako s ročným. Aplikácia Pokrok to vypočíta za vás a s každým záznamom to prepočíta.'],
      },
      {
        title: 'Sledujte svoj pokrok',
        body: ['Prehľad 138 štúdií zistil, že ľudia, ktorí sledovali svoj pokrok, dosahovali ciele častejšie a že účinok bol väčší, keď si pokrok zapisovali alebo ho zdieľali ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Zapíšte si pokrok hneď, ako ho urobíte, kým je čerstvý.'],
      },
      {
        title: 'Naplánujte si kedy a kde',
        body: ['Rozhodnite sa presne, kedy budete konať: „Po večeri si budem 20 minút čítať.“ Prehľad 94 štúdií zistil, že takéto plány typu „ak – tak“ majú na dosahovanie cieľov stredne veľký až veľký účinok ([Gollwitzer a Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Pomôže aj pripomienka v tom čase.'],
      },
      {
        title: 'Majte ho na očiach',
        body: ['Zíde z očí, zíde z mysle. Dajte si počítadlá do widgetu na ploche alebo zamknutej obrazovke, aby ste videli, ako na tom ste, zakaždým, keď vezmete telefón do ruky.'],
      },
      {
        title: 'Počítajte so zaváhaním a naplánujte si návrat',
        body: ['Každý niekedy deň vynechá. Dôležité je, čo urobíte potom: snažte sa nikdy nevynechať dvakrát po sebe. Keď začnete zaostávať, tempo vám presne ukáže, čo treba, aby ste to dohnali. A ak cieľ prestane zodpovedať vášmu životu, zmeňte cieľovú hodnotu alebo dátum, namiesto toho, aby ste to vzdali.'],
      },
    ],
    templatesTitle: 'Začnite so šablónou',
  },

  templates: {
    savings: {
      meta: {
        title: 'Sporiaci cieľ: našetrite {money:5000} v roku {year} | Pokrok',
        description: 'Šablóna sporiaceho predsavzatia: našetrite {money:5000} v roku {year}, zhruba {money:96} týždenne. Nastavte si plán v aplikácii Pokrok a sledujte, ako úspory rastú.',
      },
      name: 'Ušetriť peniaze',
      card: 'Našetriť {money:5000} do konca roka',
      h1: 'Našetrite {money:5000} v roku {year}',
      intro: 'Sporiaci cieľ patrí k predsavzatiam, ktoré sa sledujú najľahšie, pretože každý vklad je číslo. Takto ho nastavíte a toto si vyžaduje každý mesiac, týždeň a deň.',
      setup: 'Pridajte počítadlo vo svojej mene s cieľovou hodnotou {money:5000} a termínom {date:12-31}. Aplikácia Pokrok potom ukáže, koľko si musíte každý deň odložiť, a dve rýchle akcie zapíšu vklad jedným klepnutím.',
      pace: [
        { label: 'Mesačne', value: '{money:417}' },
        { label: 'Týždenne', value: '{money:96}' },
        { label: 'Denne', value: '{money:14}' },
      ],
      paceNote: 'Začínate neskôr ako {date:01-01}? Aplikácia Pokrok vypočíta tempo z dní, ktoré vám zostávajú.',
      tips: [
        { title: 'Plaťte najprv sebe', body: 'Nastavte si na deň výplaty trvalý príkaz na sporiaci účet a v ten istý deň ho zapíšte do aplikácie Pokrok.' },
        { title: 'Zapisujte aj malé výhry', body: 'Peniaze, ktoré vám zostali, pretože ste odolali impulzívnemu nákupu, sa počítajú. Presuňte ich na sporenie a zapíšte.' },
        { title: 'Pomenujte ho podľa účelu', body: 'Dajte počítadlu názov podľa toho, na čo sporíte, napríklad Finančná rezerva alebo Letná dovolenka. Pri cieli, ktorý má zmysel, sa vydrží ľahšie.' },
      ],
      variant: { title: 'Vyskúšajte 52-týždňovú výzvu', body: 'V prvom týždni odložte {money:1}, v druhom {money:2} a tak ďalej až po {money:52} v 52. týždni. Ako cieľovú hodnotu nastavte celkovú sumu {money:1378} a každý týždeň zapíšte, koľko ste odložili.' },
    },
    debt: {
      meta: {
        title: 'Splácanie dlhov: splaťte {money:6000} v roku {year} | Pokrok',
        description: 'Šablóna predsavzatia na splácanie dlhov: splaťte {money:6000} v roku {year}, {money:500} mesačne. Zapisujte každú splátku a uvidíte, kedy budete bez dlhov.',
      },
      name: 'Splatiť dlhy',
      card: 'Splatiť {money:6000} dlhov za rok',
      h1: 'Splaťte {money:6000} dlhov v roku {year}',
      intro: 'Vidieť, ako dlh ubúda, motivuje ako máločo. Sledujte, koľko už máte splatené, a každá splátka posunie váš pokrok o kus ďalej.',
      setup: 'Pridajte počítadlo, ktoré počíta od {money:0} nahor až k sume, ktorú chcete splatiť, s termínom {date:12-31}, a každú splátku zapíšte hneď, ako ju zaplatíte. Chcete radšej vidieť, ako dlh klesá? Nastavte počiatočnú hodnotu na dlžnú sumu a cieľovú hodnotu na {money:0}.',
      pace: [
        { label: 'Mesačne', value: '{money:500}' },
        { label: 'Týždenne', value: '{money:115}' },
        { label: 'Denne', value: '{money:16}' },
      ],
      paceNote: 'Splácate viac, ako je minimálna splátka? Zapíšte aj to, čo platíte navyše, a sledujte, ako sa dátum splatenia približuje.',
      tips: [
        { title: 'Zvoľte metódu', body: 'Splaťte najprv najmenší zostatok, aby ste rýchlo videli výsledky (metóda snehovej gule), alebo dlh s najvyšším úrokom, aby ste celkovo zaplatili menej (lavínová metóda).' },
        { title: 'Na každý dlh jedno počítadlo', body: 'Sledujte každú kartu alebo pôžičku zvlášť a zoskupte ich do kategórie, aby ste ich videli všetky pokope.' },
        { title: 'Zapisujte splátky v deň výplaty', body: 'Mesačná pripomienka v deň výplaty udrží zvyk v chode.' },
      ],
      variant: { title: 'Bez dlhov k určitému dátumu', body: 'Máte na mysli konkrétny dátum, napríklad pred sťahovaním alebo svadbou? Nastavte ho ako termín a aplikácia Pokrok ukáže, koľko musíte každý deň splatiť, aby ste to stihli.' },
    },
    reading: {
      meta: {
        title: 'Čitateľský cieľ: prečítajte 24 kníh v roku {year} | Pokrok',
        description: 'Šablóna čitateľského predsavzatia: 24 kníh v roku {year}, dve mesačne. Zapisujte každú knihu, sledujte tempo a majte prehľad, či svoj čitateľský cieľ stíhate.',
      },
      name: 'Čítať viac kníh',
      card: 'Prečítať tento rok 24 kníh',
      h1: 'Prečítajte 24 kníh v roku {year}',
      intro: 'Dve knihy mesačne dajú do konca roka 24. Zapisujte každú dočítanú knihu a uvidíte, či ste so svojím čitateľským cieľom v predstihu, alebo musíte pridať.',
      setup: 'Pridajte počítadlo s jednotkou „Knihy“, cieľovou hodnotou 24 a termínom {date:12-31}. Zakaždým, keď dočítate knihu, klepnite na rýchlu akciu. Radšej počítate strany? Ako jednotku zvoľte „Strany“.',
      pace: [
        { label: 'Mesačne', value: '2 knihy' },
        { label: 'Týždenne', value: 'Zhruba 140 strán' },
        { label: 'Denne', value: 'Zhruba 20 strán' },
      ],
      paceNote: 'Počty strán platia pre knihy s približne 300 stranami.',
      tips: [
        { title: 'Čítajte každý deň v rovnakom čase', body: 'Desať strán pri rannej káve alebo pred spaním dá dokopy knihu za mesiac.' },
        { title: 'Majte pripravenú ďalšiu knihu', body: 'Vyberte si ďalšie čítanie skôr, ako dočítate tú rozčítanú, aby medzi knihami nevznikla medzera.' },
        { title: 'Počítajte aj audioknihy', body: 'Počúvanie sa počíta. Rovnako ako krátka kniha, ktorá vás vráti k čítaniu.' },
      ],
      variant: { title: 'Urobte z toho denný návyk', body: 'Ako jednotku zvoľte „Strany“, nastavte cieľovú hodnotu 20 a nechajte počítadlo denne resetovať. Každé ráno začne odznova.' },
    },
    running: {
      meta: {
        title: 'Bežecký cieľ: {distance:1000} v roku {year} | Pokrok',
        description: 'Šablóna bežeckého predsavzatia: {distance:1000} v roku {year}, zhruba {distance:19.2} týždenne. Zapisujte každý beh, sledujte tempo a uvidíte, kedy budete v cieli.',
      },
      name: 'Behať viac',
      card: 'Odbehnúť {distance:1000} za rok',
      h1: 'Odbehnite {distance:1000} v roku {year}',
      intro: '{distance:1000} za rok znie ako veľa. Po rozpočítaní je to zhruba {distance:19.2} týždenne, teda tri alebo štyri pohodové behy. Takto to budete sledovať.',
      setup: 'Pridajte počítadlo na vzdialenosť s cieľovou hodnotou {distance:1000} a termínom {date:12-31}. Každý beh zapíšte rýchlou akciou pre svoju obvyklú vzdialenosť, alebo zadajte presné číslo.',
      pace: [
        { label: 'Mesačne', value: '{distance:83.3}' },
        { label: 'Týždenne', value: '{distance:19.2}' },
        { label: 'Denne', value: '{distance:2.7}' },
      ],
      paceNote: 'Väčšina ľudí nebehá každý deň, preto sledujte týždenné číslo a prognóza vám povie, či cieľ stíhate.',
      tips: [
        { title: 'Pridávajte pomaly', body: 'Mnohí tréneri odporúčajú zvyšovať týždenný objem naraz najviac o zhruba 10 %.' },
        { title: 'Rozhodnite, čo sa počíta', body: 'Do cieľa sa môžu počítať aj prechádzky, túry a beh na páse. Vopred si určte, čo doň zahrniete.' },
        { title: 'Počítajte so slabšími týždňami', body: 'Dovolenka či nádcha prídu. Keď v dobrých týždňoch odbehnete trochu viac, budete mať náskok, keď budete potrebovať pauzu.' },
      ],
      variant: { title: 'Počítajte behy namiesto kilometrov', body: 'Ešte len začínate? Počítajte behy, nie vzdialenosť: ako jednotku zvoľte „Tréningy“ a cieľovú hodnotu 150, teda zhruba tri týždenne.' },
    },
    water: {
      meta: {
        title: 'Pitný režim: pite 8 pohárov vody denne | Pokrok',
        description: 'Šablóna na pitný režim: 8 pohárov vody denne s počítadlom, ktoré každé ráno začína odznova. Každý pohár zapíšete jedným klepnutím vo widgete alebo v aplikácii.',
      },
      name: 'Piť viac vody',
      card: '8 pohárov denne, každý deň',
      h1: 'Pite 8 pohárov vody denne',
      intro: 'Piť viac vody je predsavzatie, ktoré môžete splniť každý deň znova. Počítadlo, ktoré sa každé ráno resetuje, vám dá čerstvý cieľ a každý pohár zapíšete jedným klepnutím.',
      setup: 'Pridajte počítadlo s jednotkou „Poháre“ a cieľovou hodnotou 8 a reset nastavte na „Denne“. Vďaka rýchlym akciám na jeden a dva poháre a widgetu na ploche stačí na zápis jedno klepnutie.',
      pace: [
        { label: 'Denne', value: '8 pohárov' },
        { label: 'Týždenne', value: '56 pohárov' },
        { label: 'Za rok', value: '{n:2920} pohárov' },
      ],
      paceNote: 'Osem pohárov je bežný cieľ, nie pravidlo. Koľko potrebujete, závisí od vás, takže si zvoľte číslo, ktoré vám sedí.',
      tips: [
        { title: 'Majte fľašu na očiach', body: 'Plná fľaša na stole je tá najjednoduchšia pripomienka.' },
        { title: 'Spojte to s tým, čo už robíte', body: 'Pohár po prebudení, jeden ku každému jedlu a jeden po príchode domov vás dostanú takmer k cieľu.' },
        { title: 'Nastavte si pripomienku', body: 'Popoludňajšia pripomienka zachráni dni, keď zabudnete.' },
      ],
      variant: { title: 'Počítajte fľaše namiesto pohárov', body: 'Pijete z fľaše? Pomenujte si vlastnú jednotku, napríklad Fľaše, a nastavte cieľovú hodnotu na počet, ktorý chcete každý deň vypiť.' },
    },
    weight: {
      meta: {
        title: 'Chudnutie: schudnite {weight:15|7} za šesť mesiacov | Pokrok',
        description: 'Šablóna predsavzatia na chudnutie: schudnite {weight:15|7} do {date:06-30} stálym, udržateľným tempom. Zapisujte svoju hmotnosť a uvidíte, či svoj cieľ stíhate.',
      },
      name: 'Schudnúť',
      card: 'Schudnúť {weight:15|7} za šesť mesiacov',
      h1: 'Schudnite {weight:15|7} za šesť mesiacov',
      intro: 'Cieľ chudnutia funguje najlepšie pri stálom tempe. Raz týždenne zapíšte svoju hmotnosť a aplikácia Pokrok ukáže, kam ste sa dostali a či svoj cieľový termín stíhate.',
      setup: 'Ako počiatočnú hodnotu nastavte svoju dnešnú hmotnosť a ako cieľovú hodnotu hmotnosť, ktorú chcete mať. Cieľová hodnota je nižšia, takže počítadlo počíta nadol. Dajte mu termín {date:06-30} a každé váženie zapíšte cez „Aktualizovať hodnotu“.',
      pace: [
        { label: 'Za šesť mesiacov', value: '{weight:15|7}' },
        { label: 'Mesačne', value: '{weight:2.5|1.2}' },
        { label: 'Týždenne', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Zdravotnícke inštitúcie ako britská NHS alebo americké CDC odporúčajú pozvoľné tempo približne 0,5 až 1 kg týždenne. Cieľ, ktorý je pre vás vhodný, preberte so svojím lekárom.',
      tips: [
        { title: 'Vážte sa každý týždeň v rovnaký deň', body: 'Hmotnosť kolíše zo dňa na deň. Jedno váženie týždenne v rovnakom dennom čase ukáže skutočný trend.' },
        { title: 'Sledujte trend, nie jednotlivé dni', body: 'Graf na stránke počítadla ukazuje, kam smerujete, a to je dôležitejšie ako ktorýkoľvek jednotlivý záznam.' },
        { title: 'Zapisujte aj návyky', body: 'Pridajte počítadlá pre to, čo vás k cieľu dovedie, napríklad tréningy týždenne alebo kroky denne.' },
      ],
      variant: { title: 'Sledujte radšej, čo robíte', body: 'Ak vás váha nemotivuje, sledujte svoje návyky: tréningy týždenne, kroky denne alebo jedlá uvarené doma za týždeň, každý s vlastným resetom.' },
    },
    habits: {
      meta: {
        title: 'Habit tracker: cvičte 3× týždenne v roku {year} | Pokrok',
        description: 'Šablóna na budovanie návyku: cvičte trikrát týždenne s počítadlom, ktoré každý týždeň začína odznova. Funguje pre akýkoľvek návyk, od meditácie po klavír.',
      },
      name: 'Vytvoriť si návyk',
      card: 'Cvičiť trikrát týždenne',
      h1: 'Cvičte trikrát týždenne',
      intro: 'Návyky sa budujú týždeň po týždni. Počítadlo, ktoré sa každý týždeň resetuje, vám dá malý a jasný cieľ a v jeho histórii uvidíte každý týždeň, keď ste ho splnili.',
      setup: 'Pridajte počítadlo s jednotkou „Tréningy“ a cieľovou hodnotou 3 a reset nastavte na „Týždenne“. Vďaka rýchlej akcii, ktorá pridá jeden tréning, ho zapíšete jedným klepnutím.',
      pace: [
        { label: 'Týždenne', value: '3 tréningy' },
        { label: 'Mesačne', value: 'Zhruba 13 tréningov' },
        { label: 'Za rok', value: '156 tréningov' },
      ],
      paceNote: 'Súčet za každý týždeň zostáva v histórii počítadla, takže si môžete prezrieť celý rok, týždeň po týždni.',
      tips: [
        { title: 'Začnite s menším cieľom, ako si myslíte', body: 'Dva tréningy týždenne, ktoré nikdy nevynecháte, sú lepšie ako päť, ktoré neudržíte. Cieľovú hodnotu zvýšte, keď vám to príde ľahké.' },
        { title: 'Zapíšte si to do kalendára', body: 'Vyberte si dni a čas a nastavte si na ne pripomienku.' },
        { title: 'Nikdy nevynechajte dvakrát', body: 'Jeden vynechaný tréning je len zakolísanie. Dajte si ten ďalší a návyk zostane na dobrej ceste.' },
      ],
      variant: { title: 'Rovnako funguje akýkoľvek návyk', body: 'Cvičte na hudobnom nástroji 150 minút týždenne, meditujte 10 minút denne alebo sa učte jazyk 5 dní v týždni. Zvoľte jednotku, cieľovú hodnotu a ako často sa má počítadlo resetovať.' },
    },
  },

  labels: {
    kicker: 'Šablóna predsavzatia',
    setupTitle: 'Nastavte si to v aplikácii Pokrok',
    paceTitle: 'Čo si to vyžaduje',
    tipsTitle: 'Tipy, ako vydržať',
    moreTitle: 'Ďalšie šablóny predsavzatí',
    guideLink: 'Ako dodržať predsavzatia',
  },

  // The app's own Slovak strings (addTrackerTitle, unitTitle, unitBooks…,
  // quickActionAdd with its colon, onboardingTracker…).
  app: {
    addTracker: 'Pridať počítadlo',
    name: 'Názov',
    unit: 'Jednotka',
    initialValue: 'Počiatočná hodnota',
    targetValue: 'Cieľová hodnota',
    dueDate: 'Termín',
    start: 'Začiatok',
    resets: 'Reset',
    daily: 'Denne',
    weekly: 'Týždenne',
    quickActions: 'Rýchle akcie',
    addAmount: 'Pridať: {amount}',
    units: { books: 'Knihy', glasses: 'Poháre', workouts: 'Tréningy', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Úspory', debt: 'Splatený dlh', books: 'Prečítané knihy', water: 'Voda', workouts: 'Tréningy' },
  },
};

export default content;
