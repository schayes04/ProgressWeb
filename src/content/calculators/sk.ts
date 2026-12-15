// Bezplatné kalkulačky, Slovak. Formal "vy", as in the rest of the Slovak copy.
// Terms match the other Slovak files and the app (počítadlo, cieľová hodnota,
// termín, rýchle akcie; „aplikácia Pokrok“); the Add Tracker card uses the app's
// Slovak strings, and the running tracker names are its onboarding samples.
// Plain-text amounts are metric. Result strings are worded so the counts and amounts the
// script fills in read naturally in Slovak. Search terms: kalkulačka sporenia,
// koľko sporiť mesačne, splácanie dlhov, metóda snehovej gule, lavínová metóda,
// čitateľský cieľ, pitný režim, koľko vody denne, kalkulačka chudnutia.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Bezplatné kalkulačky: sporenie, dlhy, čítanie | Pokrok',
      description: 'Bezplatné kalkulačky pre vaše ciele: koľko sporiť, kedy budete bez dlhov, koľko strán denne čítať, koľko týždenne nabehať, koľko vody piť a kedy schudnete.',
    },
    name: 'Kalkulačky',
    h1: 'Bezplatné kalkulačky pre vaše ciele',
    intro: 'Urobte z cieľa plán. Každá kalkulačka vypočíta, čo si vyžaduje každý mesiac, týždeň alebo deň, a ukáže, ako to sledovať v aplikácii Pokrok.',
    resolutionsTitle: 'Plánujete novoročné predsavzatia?',
    resolutionsBody: 'Ku každej kalkulačke patrí šablóna predsavzatia s hodnotami, ktoré zadáte do aplikácie Pokrok, a s tipmi, ako vydržať.',
    resolutionsLink: 'Zobraziť šablóny predsavzatí',
    ctaTitle: 'Dosiahnite svoje ciele s aplikáciou Pokrok',
    ctaBody: 'Aplikácia Pokrok pre iPhone, iPad a Mac.',
  },

  fromResolutions: {
    title: 'Vypočítajte si vlastné čísla',
    body: 'Bezplatné kalkulačky na sporenie, splácanie dlhov, čítanie, beh, pitný režim a cieľovú hmotnosť.',
  },

  savings: {
    meta: {
      title: 'Kalkulačka sporenia: koľko sporiť mesačne | Pokrok',
      description: 'Vypočítajte si, koľko sporiť mesačne, týždenne a denne, aby ste sporiaci cieľ dosiahli včas, s úrokmi aj bez nich. Potom ho sledujte v aplikácii Pokrok.',
    },
    name: 'Kalkulačka sporenia',
    card: 'Koľko mesačne sporiť, aby ste cieľ dosiahli včas',
    h1: 'Kalkulačka sporenia',
    intro: 'Zadajte, koľko chcete našetriť a kedy to potrebujete. Uvidíte, čo si to vyžaduje každý mesiac, týždeň a deň, a nastavíte si počítadlo, ktoré vás k cieľu dovedie.',
    templateCta: 'Vypočítajte si vlastný sporiaci plán v kalkulačke',
    trackBody: 'Pridajte počítadlo s týmito hodnotami. Aplikácia Pokrok ukáže, koľko si každý deň odložiť, s každým zapísaným vkladom to prepočíta a povie vám, či cieľ stíhate.',
    howTitle: 'Ako kalkulačka počíta',
    how: [
      'Vezme to, čo vám zostáva našetriť, teda cieľ mínus to, čo už máte, a rozloží to na čas, ktorý zostáva do cieľového dátumu. Našetriť {money:5000} od {date:01-01} do {date:12-31} vychádza zhruba na {money:417} mesačne, {money:96} týždenne alebo {money:14} denne.',
      'Keď zadáte úrokovú sadzbu, kalkulačka počíta s tým, že sa úroky pripisujú mesačne a zostávajú na účte, takže stačí vložiť o niečo menej. Sumy sa zaokrúhľujú nahor, aby ste to stihli načas.',
    ],
    faq: [
      { q: 'Koľko mesačne sporiť?', a: 'Od cieľa odpočítajte, čo už máte našetrené, a zvyšok vydeľte počtom mesiacov, ktoré vám zostávajú. Kalkulačka to urobí za vás a ukáže aj týždenné a denné sumy, ktoré sa môžu zdať ľahšie zvládnuteľné.' },
      { q: 'Ako našetriť {money:5000} za rok?', a: 'Odkladajte si zhruba {money:417} mesačne, {money:96} týždenne alebo {money:14} denne. Trvalý príkaz v deň výplaty urobí zo sporenia samozrejmosť a počítadlo v aplikácii Pokrok ukáže, či ste v predstihu, alebo v sklze.' },
      { q: 'Čo ak začnem neskoro alebo mesiac vynechám?', a: 'Zmeňte dátum začiatku a kalkulačka vypočíta novú sumu podľa času, ktorý vám zostáva. V aplikácii Pokrok sa denné tempo prepočíta s každým záznamom, takže vždy viete, čo treba, aby ste to dohnali.' },
    ],
    fields: {
      goal: 'Sporiaci cieľ',
      saved: 'Už našetrené',
      rate: 'Úroková sadzba',
      rateHint: 'Ročná úroková sadzba vášho sporiaceho účtu.',
    },
    out: {
      label: 'Sporte mesačne',
      sentence: 'Od {start} si každý mesiac odložte {month} a do {due} budete mať {goal}.',
      interest: 'Získané úroky',
      done: 'Už ste našetrili {goal}. Čo tak väčší cieľ?',
    },
  },

  debt: {
    meta: {
      title: 'Splácanie dlhov: snehová guľa, alebo lavína? | Pokrok',
      description: 'Porovnajte metódu snehovej gule a lavínovú metódu: zistite, kedy budete bez dlhov, koľko zaplatíte na úrokoch a ktorý dlh splatiť ako prvý.',
    },
    name: 'Kalkulačka splácania dlhov',
    card: 'Snehová guľa, alebo lavína: kedy budete bez dlhov',
    h1: 'Kalkulačka splácania dlhov: snehová guľa, alebo lavína?',
    intro: 'Zadajte svoje dlhy a koľko môžete každý mesiac splácať. Uvidíte, kedy budete s každou z metód bez dlhov, koľko zaplatíte na úrokoch a ktorý dlh vziať ako prvý.',
    templateCta: 'Porovnajte snehovú guľu a lavínu v kalkulačke splácania dlhov',
    trackBody: 'Pridajte počítadlo s týmito hodnotami a každú splátku zapíšte hneď, ako ju zaplatíte. Aplikácia Pokrok ukáže, kam ste sa dostali a či stíhate dátum, keď budete bez dlhov. Chcete sledovať každý dlh zvlášť? Pridajte pre každý vlastné počítadlo a zoskupte ich do kategórie.',
    howTitle: 'Snehová guľa, alebo lavína?',
    how: [
      'Obe metódy platia minimálnu splátku pri všetkých dlhoch a zvyšok mesačného rozpočtu posielajú vždy na jeden dlh. Keď je splatený, jeho splátka sa presunie na ďalší, takže každý mesiac platíte rovnakú sumu, kým nie ste bez dlhov.',
      'Metóda snehovej gule spláca najprv najmenší zostatok. Prvý dlh tak budete mať z krku skôr a tieto rýchle úspechy pomáhajú mnohým ľuďom vydržať. Lavínová metóda spláca najprv dlh s najvyššou úrokovou sadzbou, takže na úrokoch celkovo zaplatíte menej.',
      'Kalkulačka pripisuje úroky pri každom dlhu mesačne a počíta s tým, že si už nepožičiavate. Presné čísla od veriteľa sa môžu mierne líšiť.',
    ],
    faq: [
      { q: 'Čo je metóda snehovej gule?', a: 'Platíte minimálnu splátku pri všetkých dlhoch a všetky peniaze navyše posielate na dlh s najmenším zostatkom. Keď je splatený, jeho splátka prejde na ďalší najmenší, takže vaše splátky rastú ako snehová guľa.' },
      { q: 'Čo je lavínová metóda?', a: 'Platíte minimálnu splátku pri všetkých dlhoch a všetky peniaze navyše posielate na dlh s najvyššou úrokovou sadzbou. Na úrokoch to vyjde najlacnejšie, pretože najdrahší dlh zmizne ako prvý.' },
      { q: 'Ktorá metóda je lepšia?', a: 'Lavínová metóda vás na úrokoch stojí rovnako alebo menej. Metóda snehovej gule prináša rýchlejšie úspechy. Najlepšia je tá, pri ktorej vydržíte, takže ak je rozdiel v úrokoch malý, môžu sa skoré úspechy oplatiť.' },
    ],
    fields: {
      debts: 'Vaše dlhy',
      name: 'Názov',
      balance: 'Zostatok',
      rate: 'Úroková sadzba',
      minimum: 'Minimálna splátka',
      samples: ['Kreditná karta', 'Úver na auto', 'Spotrebný úver'],
      newName: 'Dlh {n}',
      add: 'Pridať dlh',
      remove: 'Odstrániť položku {name}',
      extra: 'Splátka navyše každý mesiac',
      extraHint: 'Nad rámec minimálnych splátok.',
    },
    out: {
      budget: 'Celkovo splácate {amount} mesačne.',
      snowball: 'Snehová guľa',
      snowballHint: 'Najmenší zostatok ako prvý',
      avalanche: 'Lavína',
      avalancheHint: 'Najvyšší úrok ako prvý',
      debtFree: 'Bez dlhov',
      time: 'Doba',
      interest: 'Úroky celkovo',
      first: 'Prvý splatený dlh',
      order: 'Poradie',
      saves: 'Lavínová metóda vám na úrokoch ušetrí {amount}.',
      sooner: 'Metódou snehovej gule splatíte prvý dlh o {time} skôr.',
      same: 'Obe metódy splácajú tieto dlhy v rovnakom poradí, takže vyjdú rovnako.',
      never: 'Tieto splátky nepokryjú úroky, takže dlh ďalej rastie. Zvýšte splátku navyše alebo minimálne splátky.',
      tooLong: 'S týmito splátkami by to trvalo viac ako 50 rokov. Skúste vyššiu splátku navyše.',
      incomplete: 'Pri každom dlhu zadajte zostatok, úrokovú sadzbu a minimálnu splátku.',
    },
  },

  reading: {
    meta: {
      title: 'Čitateľský cieľ: koľko strán denne čítať? | Pokrok',
      description: 'Zistite, koľko strán denne musíte čítať, aby ste splnili čitateľský cieľ, či je to 12, 24 alebo 52 kníh za rok, a koľko času vám to každý deň zaberie.',
    },
    name: 'Kalkulačka čitateľského cieľa',
    card: 'Koľko strán denne pre váš čitateľský cieľ',
    h1: 'Kalkulačka čitateľského cieľa',
    intro: 'Zadajte, koľko kníh chcete prečítať a dokedy. Uvidíte, koľko strán denne to znamená, ako dlho vám to potrvá a ako často dočítate knihu.',
    templateCta: 'Vypočítajte si strany na deň v kalkulačke čitateľského cieľa',
    trackBody: 'Pridajte počítadlo s týmito hodnotami a zakaždým, keď dočítate knihu, klepnite na rýchlu akciu. Aplikácia Pokrok ukáže, či ste s čitateľským cieľom v predstihu, alebo musíte pridať.',
    howTitle: 'Ako kalkulačka počíta',
    how: [
      'Vynásobí počet kníh, ktoré vám zostávajú, ich priemernou dĺžkou a počet strán vydelí počtom dní do cieľového dátumu. 24 kníh po 300 stranách za rok je {n:7200} strán, teda zhruba 20 strán denne.',
      'Čas na čítanie vychádza z vašej rýchlosti čítania. 40 strán za hodinu je pohodové tempo pri bežnom románe; svoju rýchlosť zistíte, keď si odmeriate desať minút čítania.',
    ],
    faq: [
      { q: 'Koľko strán denne treba na 52 kníh za rok?', a: 'Zhruba 43 strán denne, ak majú vaše knihy v priemere 300 strán. Pri 40 stranách za hodinu je to niečo vyše hodiny denne.' },
      { q: 'Koľko kníh sa dá prečítať za rok?', a: '20 strán denne dá za rok zhruba 24 kníh po 300 stranách. Desať strán denne je zhruba 12 kníh.' },
      { q: 'Počítajú sa audioknihy?', a: 'Je to váš cieľ, takže rozhodujete vy. Mnohí čitatelia ich počítajú. Zapisujte ich do rovnakého počítadla, alebo si na počúvanie pridajte druhé.' },
    ],
    fields: {
      books: 'Počet kníh',
      pages: 'Strán na knihu',
      read: 'Už prečítané',
      speed: 'Rýchlosť čítania',
      speedHint: 'Strán za hodinu.',
    },
    out: {
      label: 'Čítajte denne',
      sentence: 'Čítajte {pages} denne a do {due} dočítate {books}.',
      minutes: 'Čas na čítanie denne',
      month: 'Knihy za mesiac',
      everyBook: 'Jedna kniha za',
      done: 'Už ste prečítali {books}. Čo tak väčší cieľ?',
    },
  },

  running: {
    meta: {
      title: 'Bežecká kalkulačka: naplánujte si ročné kilometre | Pokrok',
      description: 'Premeňte ročný bežecký cieľ, napríklad {distance:1000}, na týždennú vzdialenosť a vzdialenosť na jeden beh, s plánom, ako objem bezpečne zvyšovať.',
    },
    name: 'Kalkulačka bežeckého cieľa',
    card: 'Týždenná vzdialenosť pre ročný bežecký cieľ',
    h1: 'Kalkulačka bežeckého cieľa',
    intro: 'Zadajte svoj cieľ a ako často beháte. Uvidíte, koľko odbehnúť každý týždeň a pri každom behu a ako sa k tomu postupne dopracovať.',
    templateCta: 'Naplánujte si týždennú vzdialenosť v kalkulačke bežeckého cieľa',
    trackBody: 'Pridajte počítadlo s týmito hodnotami a každý beh zapíšte rýchlou akciou. Aplikácia Pokrok ukáže vaše tempo a či to do termínu stihnete.',
    howTitle: 'Ako kalkulačka počíta',
    how: [
      'Vydelí vzdialenosť, ktorá vám zostáva, počtom týždňov do cieľového dátumu a potom počtom behov za týždeň. Odbehnúť {distance:1000} za rok znamená zhruba {distance:19.2} týždenne, teda {distance:6.4} na beh pri troch behoch týždenne.',
      'Teraz beháte menej? Zadajte svoj súčasný týždenný objem a dostanete plán postupného zvyšovania. Mnohí tréneri odporúčajú pridávať najviac zhruba 10 % týždenne, takže plán zvyšuje objem týmto tempom a potom drží stály týždenný objem, s ktorým to aj tak stihnete načas.',
    ],
    faq: [
      { q: 'Koľko týždenne treba na {distance:1000} za rok?', a: 'Zhruba {distance:19.2} týždenne alebo {distance:2.7} denne. Dostanú vás tam tri behy týždenne, každý zhruba na {distance:6.4}.' },
      { q: 'Ako rýchlo zvyšovať týždenný objem?', a: 'Bežné pravidlo je najviac zhruba 10 % týždenne a každých pár týždňov jeden ľahší týždeň. Pridávajte pomaly a počúvajte svoje telo.' },
      { q: 'Počítajú sa do bežeckého cieľa aj prechádzky?', a: 'Je to váš cieľ, takže rozhodujete vy. Počítať sa môžu prechádzky, túry aj beh na páse. Vopred si určte, čo do cieľa zahrniete, a zapisujte to do rovnakého počítadla.' },
    ],
    fields: {
      goal: 'Cieľová vzdialenosť',
      done: 'Už nabehané',
      runs: 'Behov týždenne',
      now: 'Koľko teraz nabeháte za týždeň',
      nowHint: 'Pre plán, ktorý vás k cieľu postupne dovedie.',
    },
    out: {
      label: 'Odbehnite týždenne',
      sentence: 'Odbehnite {week} týždenne a do {due} budete mať za sebou {goal}.',
      perRun: 'Na jeden beh',
      ramp: 'Teraz nabeháte {now} týždenne? Pridávajte zhruba 10 % týždenne a do {date} sa dostanete na {target} týždenne. Tam sa potom držte a stihnete to načas.',
      rampTooShort: 'Keď budete od {now} pridávať 10 % týždenne, do {due} to nestihnete. Skúste neskorší dátum alebo kratšiu vzdialenosť.',
      already: 'Pri {now} týždenne už beháte dosť na to, aby ste to stihli načas.',
      done: 'Už ste odbehli {goal}. Čo tak väčší cieľ?',
    },
    tracker: { mile: 'Nabehané míle', kilometer: 'Nabehané kilometre' },
  },

  water: {
    meta: {
      title: 'Pitný režim: koľko vody denne vypiť? | Pokrok',
      description: 'Odhadnite, koľko vody denne piť podľa svojej hmotnosti a toho, koľko sa hýbete, a koľko pohárov to je. Potom svoj pitný režim sledujte v aplikácii Pokrok.',
    },
    name: 'Kalkulačka pitného režimu',
    card: 'Koľko vody denne vypiť',
    h1: 'Kalkulačka pitného režimu',
    intro: 'Zadajte svoju hmotnosť a koľko sa hýbete. Uvidíte, koľko vody by ste mali zhruba denne vypiť a koľko pohárov to je.',
    templateCta: 'Nájdite svoj denný cieľ v kalkulačke pitného režimu',
    trackBody: 'Pridajte počítadlo s týmito hodnotami. Každé ráno začne odznova a každý pohár zapíšete jedným klepnutím rýchlou akciou alebo vo widgete.',
    howTitle: 'Ako kalkulačka počíta',
    how: [
      'Vychádza z bežného orientačného pravidla: zhruba 33 ml vody na každý kilogram telesnej hmotnosti. Pridá {volume:12|350} za každých 30 minút pohybu a {volume:17|500}, ak je horúco alebo sa veľa potíte.',
      'Pre porovnanie: [americké Národné akadémie vied](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) uvádzajú celkovú potrebu vody zhruba {volume:91|2700} denne pri ženách a {volume:125|3700} pri mužoch, pričom asi 80 % pochádza z nápojov a zvyšok z jedla.',
      'Ide o odhad pre zdravých dospelých, nie o lekársku radu. Väčšine ľudí dobre poslúži ako vodítko smäd. Ak máte ochorenie srdca alebo obličiek, ste tehotná alebo dojčíte, opýtajte sa lekára, koľko je pre vás vhodné.',
    ],
    faq: [
      { q: 'Koľko vody denne piť?', a: 'Závisí to od vašej postavy, od toho, ako ste aktívni, a od počasia. Bežný odhad je zhruba 33 ml na kilogram telesnej hmotnosti: asi {volume:80|2300} pre človeka, ktorý váži {weight:160|70}, a viac, keď športujete.' },
      { q: 'Počíta sa káva a čaj?', a: 'Áno. Do príjmu tekutín sa počíta voda, mlieko, čaj aj káva, rovnako ako voda v jedle, napríklad v ovocí, zelenine a polievke.' },
      { q: 'Ako piť viac vody?', a: 'Majte fľašu na očiach, ku každému jedlu si dajte pohár a každý zapíšte do aplikácie Pokrok. Keď vidíte, koľko pohárov vám dnes ešte zostáva, ľahšie siahnete po ďalšom.' },
    ],
    fields: {
      weight: 'Vaša hmotnosť',
      exercise: 'Pohyb denne',
      exerciseHint: 'V minútach.',
      hot: 'Žijem v horúcom podnebí alebo sa veľa potím',
      glass: 'Veľkosť pohára',
    },
    out: {
      label: 'Vypite denne',
      sentence: 'Skúste denne vypiť zhruba {total}: {glasses} po {size}.',
      base: 'Podľa vašej hmotnosti',
      exercise: 'Za pohyb',
      hot: 'Za horúčavu',
      glasses: 'Počet pohárov',
      note: 'Odhad pre zdravých dospelých. Časť vody získate aj z jedla a dobrým vodítkom je smäd.',
    },
  },

  weight: {
    meta: {
      title: 'Kalkulačka chudnutia: kedy dosiahnem svoj cieľ? | Pokrok',
      description: 'Zistite, kedy pri stálom tempe dosiahnete cieľovú hmotnosť. Zadajte svoju hmotnosť, cieľ a týždenné tempo a potom sledujte svoj pokrok v aplikácii Pokrok.',
    },
    name: 'Kalkulačka cieľovej hmotnosti',
    card: 'Kedy dosiahnete cieľovú hmotnosť',
    h1: 'Kedy dosiahnem cieľovú hmotnosť?',
    intro: 'Zadajte svoju súčasnú hmotnosť, cieľ a týždenné tempo. Uvidíte, kedy budete v cieli, a nastavíte si počítadlo, s ktorým budete svoj pokrok sledovať.',
    templateCta: 'Zistite svoj cieľový dátum v kalkulačke cieľovej hmotnosti',
    trackBody: 'Pridajte počítadlo s týmito hodnotami a raz týždenne zapíšte svoju hmotnosť. Aplikácia Pokrok ukáže, kam ste sa dostali a či cieľový dátum stíhate.',
    howTitle: 'Ako kalkulačka počíta',
    how: [
      'Vydelí hmotnosť, ktorú chcete schudnúť, vaším týždenným tempom, zistí tak počet týždňov a tie pripočíta k dátumu začiatku. Schudnúť {weight:20|10} pri {weight:1|0.5} týždenne trvá 20 týždňov, teda zhruba štyri a pol mesiaca.',
      'Skutočný pokrok neprebieha priamočiaro. Hmotnosť kolíše zo dňa na deň, preto sa vážte raz týždenne v rovnakom dennom čase a sledujte trend.',
      'Zdravotnícke inštitúcie ako britská NHS alebo americké CDC odporúčajú chudnúť približne 0,5 až 1 kg týždenne. Táto kalkulačka nenahrádza lekársku radu; cieľ a tempo, ktoré sú pre vás vhodné, preberte so svojím lekárom.',
    ],
    faq: [
      { q: 'Ako dlho trvá schudnúť {weight:20|10}?', a: 'Pri {weight:1|0.5} týždenne zhruba 20 týždňov, teda štyri a pol mesiaca. Pri {weight:2|1} týždenne zhruba 10 týždňov.' },
      { q: 'Dá sa kalkulačka použiť aj na priberanie?', a: 'Áno. Zadajte cieľ vyšší, ako je vaša súčasná hmotnosť, a kalkulačka ukáže, kedy ho pri svojom týždennom tempe dosiahnete.' },
      { q: 'Prečo moja hmotnosť neklesá každý týždeň?', a: 'Výkyvy v množstve vody, soli a jedla môžu váš pokrok na týždeň či dva zakryť. Sledujte trend za mesiac; graf v aplikácii Pokrok ukazuje, ktorým smerom sa uberáte.' },
    ],
    fields: {
      current: 'Súčasná hmotnosť',
      goal: 'Cieľová hmotnosť',
      pace: 'Tempo',
      perWeek: '{amount} týždenne',
    },
    out: {
      label: 'Cieľ dosiahnete',
      sentence: 'Pri tempe {pace} týždenne budete {date} vážiť {goal}.',
      lose: 'Schudnúť',
      gain: 'Pribrať',
      note: 'NHS a CDC odporúčajú približne 0,5 až 1 kg týždenne. Cieľ, ktorý je pre vás vhodný, preberte so svojím lekárom.',
      same: 'Svoju cieľovú hmotnosť už máte.',
    },
  },

  labels: {
    kicker: 'Bezplatná kalkulačka',
    start: 'Dátum začiatku',
    due: 'Cieľový dátum',
    unit: 'Jednotka',
    optional: '(nepovinné)',
    resultTitle: 'Váš plán',
    trackTitle: 'Sledujte to v aplikácii Pokrok',
    templateLink: 'Šablóna predsavzatia: {name}',
    moreTitle: 'Ďalšie bezplatné kalkulačky',
    faqTitle: 'Otázky',
    noscript: 'Táto kalkulačka potrebuje JavaScript. Zapnite ho v prehliadači, aby ste videli svoj plán.',
    per: { month: 'Mesačne', week: 'Týždenne', day: 'Denne' },
    timeLeft: 'Čas do cieľa',
    dateOrder: 'Zvoľte cieľový dátum, ktorý je až po dátume začiatku.',
    number: 'Zadajte číslo väčšie ako nula.',
    counts: {
      pages: { one: '{n} strana', few: '{n} strany', many: '{n} strany', other: '{n} strán' },
      books: { one: '{n} kniha', few: '{n} knihy', many: '{n} knihy', other: '{n} kníh' },
      glasses: { one: '{n} pohár', few: '{n} poháre', many: '{n} pohára', other: '{n} pohárov' },
    },
  },
};

export default content;
