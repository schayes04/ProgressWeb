// Kalkulačky zdarma, Czech. Formal "vy", as in the rest of the Czech copy.
// Terms match the other Czech files and the app (tracker, cílová hodnota, termín,
// rychlé akce; „aplikace Pokrok“); the Add Tracker card uses the app's Czech
// strings, and the running tracker names are its onboarding samples. Plain-text
// amounts are metric. Result strings are worded so the counts and amounts the
// script fills in read naturally in Czech. Search terms: spořicí kalkulačka, kolik
// spořit měsíčně, splácení dluhů, metoda sněhové koule, lavinová metoda,
// čtenářský cíl, kalkulačka pitného režimu, kolik vody denně, kalkulačka hubnutí.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Kalkulačky zdarma: spoření, dluhy, čtení a další | Pokrok',
      description: 'Kalkulačky pro vaše cíle zdarma: kolik spořit, kdy budete bez dluhů, kolik stran denně číst, kolik týdně naběhat, kolik vody pít a kdy zhubnete.',
    },
    name: 'Kalkulačky',
    h1: 'Kalkulačky pro vaše cíle zdarma',
    intro: 'Udělejte z cíle plán. Každá kalkulačka spočítá, co obnáší každý měsíc, týden nebo den, a ukáže, jak to sledovat v aplikaci Pokrok.',
    resolutionsTitle: 'Plánujete novoroční předsevzetí?',
    resolutionsBody: 'Ke každé kalkulačce patří šablona předsevzetí s hodnotami, které zadáte do aplikace Pokrok, a s tipy, jak vydržet.',
    resolutionsLink: 'Zobrazit šablony předsevzetí',
    ctaTitle: 'Dosáhněte svých cílů s aplikací Pokrok',
    ctaBody: 'Aplikace Pokrok pro iPhone, iPad a Mac.',
  },

  fromResolutions: {
    title: 'Spočítejte si vlastní čísla',
    body: 'Kalkulačky zdarma pro spoření, splácení dluhů, čtení, běh, pitný režim a cílovou váhu.',
  },

  savings: {
    meta: {
      title: 'Spořicí kalkulačka: kolik spořit měsíčně | Pokrok',
      description: 'Spočítejte si, kolik měsíčně, týdně a denně spořit, abyste spořicího cíle dosáhli k určitému datu, s úroky i bez nich. Pak ho sledujte v aplikaci Pokrok.',
    },
    name: 'Spořicí kalkulačka',
    card: 'Kolik měsíčně spořit, abyste cíle dosáhli včas',
    h1: 'Spořicí kalkulačka',
    intro: 'Zadejte, kolik chcete našetřit a kdy to potřebujete. Uvidíte, co to obnáší každý měsíc, týden a den, a nastavíte si tracker, který vás k cíli dovede.',
    templateCta: 'Spočítejte si vlastní spořicí plán v kalkulačce',
    trackBody: 'Přidejte tracker s těmito hodnotami. Aplikace Pokrok ukáže, kolik si každý den odložit, s každým zapsaným vkladem to přepočítá a řekne vám, jestli cíl stíháte.',
    howTitle: 'Jak kalkulačka počítá',
    how: [
      'Vezme to, co vám zbývá našetřit, tedy cíl minus to, co už máte, a rozloží to do doby, která zbývá do cílového data. Našetřit {money:5000} od {date:01-01} do {date:12-31} vychází zhruba na {money:417} měsíčně, {money:96} týdně nebo {money:14} denně.',
      'Když zadáte úrokovou sazbu, kalkulačka počítá s tím, že se úroky připisují měsíčně a zůstávají na účtu, takže stačí vložit o něco méně. Částky se zaokrouhlují nahoru, abyste to stihli včas.',
    ],
    faq: [
      { q: 'Kolik měsíčně spořit?', a: 'Od cíle odečtěte, co už máte našetřeno, a zbytek vydělte počtem měsíců, které vám zbývají. Kalkulačka to udělá za vás a ukáže i týdenní a denní částky, které se mohou zdát snáz zvládnutelné.' },
      { q: 'Jak našetřit {money:5000} za rok?', a: 'Odkládejte si zhruba {money:417} měsíčně, {money:96} týdně nebo {money:14} denně. Trvalý příkaz v den výplaty udělá ze spoření samozřejmost a tracker v aplikaci Pokrok ukáže, jestli jste v předstihu, nebo ve skluzu.' },
      { q: 'Co když začnu pozdě nebo měsíc vynechám?', a: 'Změňte datum začátku a kalkulačka spočítá novou částku podle času, který vám zbývá. V aplikaci Pokrok se denní tempo přepočítá s každým záznamem, takže vždycky víte, co je potřeba, abyste to dohnali.' },
    ],
    fields: {
      goal: 'Spořicí cíl',
      saved: 'Už našetřeno',
      rate: 'Úroková sazba',
      rateHint: 'Roční úroková sazba vašeho spořicího účtu.',
    },
    out: {
      label: 'Spořte měsíčně',
      sentence: 'Od {start} si každý měsíc odložte {month} a do {due} budete mít {goal}.',
      interest: 'Získané úroky',
      done: 'Už máte našetřeno {goal}. Co takhle větší cíl?',
    },
  },

  debt: {
    meta: {
      title: 'Splácení dluhů: sněhová koule, nebo lavina? | Pokrok',
      description: 'Porovnejte metodu sněhové koule a lavinovou metodu: zjistěte, kdy budete bez dluhů, kolik zaplatíte na úrocích a který dluh splatit jako první.',
    },
    name: 'Kalkulačka splácení dluhů',
    card: 'Sněhová koule, nebo lavina: kdy budete bez dluhů',
    h1: 'Kalkulačka splácení dluhů: sněhová koule, nebo lavina?',
    intro: 'Zadejte své dluhy a kolik můžete každý měsíc splácet. Uvidíte, kdy budete s každou z metod bez dluhů, kolik zaplatíte na úrocích a který dluh vzít jako první.',
    templateCta: 'Porovnejte sněhovou kouli a lavinu v kalkulačce splácení dluhů',
    trackBody: 'Přidejte tracker s těmito hodnotami a každou splátku zapište, jakmile ji zaplatíte. Aplikace Pokrok ukáže, kam jste se dostali a jestli stíháte datum, kdy budete bez dluhů. Chcete sledovat každý dluh zvlášť? Přidejte pro každý vlastní tracker a seskupte je do kategorie.',
    howTitle: 'Sněhová koule, nebo lavina?',
    how: [
      'Obě metody platí minimální splátku u všech dluhů a zbytek měsíčního rozpočtu posílají vždy na jeden dluh. Když je splacený, jeho splátka se převede na další, takže každý měsíc platíte stejnou částku, dokud nejste bez dluhů.',
      'Metoda sněhové koule splácí nejdřív nejmenší zůstatek. První dluh tak budete mít z krku dřív a tyhle rychlé úspěchy pomáhají mnoha lidem vydržet. Lavinová metoda splácí nejdřív dluh s nejvyšší úrokovou sazbou, takže na úrocích celkově zaplatíte méně.',
      'Kalkulačka připisuje úroky u každého dluhu měsíčně a počítá s tím, že si už nepůjčujete. Přesná čísla od věřitele se mohou mírně lišit.',
    ],
    faq: [
      { q: 'Co je metoda sněhové koule?', a: 'Platíte minimální splátku u všech dluhů a všechny peníze navíc posíláte na dluh s nejmenším zůstatkem. Jakmile je splacený, jeho splátka přejde na další nejmenší, takže vaše splátky rostou jako sněhová koule.' },
      { q: 'Co je lavinová metoda?', a: 'Platíte minimální splátku u všech dluhů a všechny peníze navíc posíláte na dluh s nejvyšší úrokovou sazbou. Na úrocích to vyjde nejlevněji, protože nejdražší dluh zmizí jako první.' },
      { q: 'Která metoda je lepší?', a: 'Lavinová metoda vás na úrocích stojí stejně nebo méně. Metoda sněhové koule přináší rychlejší úspěchy. Nejlepší je ta, u které vydržíte, takže pokud je rozdíl v úrocích malý, mohou se rané úspěchy vyplatit.' },
    ],
    fields: {
      debts: 'Vaše dluhy',
      name: 'Název',
      balance: 'Zůstatek',
      rate: 'Úroková sazba',
      minimum: 'Minimální splátka',
      samples: ['Kreditní karta', 'Půjčka na auto', 'Spotřebitelský úvěr'],
      newName: 'Dluh {n}',
      add: 'Přidat dluh',
      remove: 'Odstranit položku {name}',
      extra: 'Splátka navíc každý měsíc',
      extraHint: 'Nad rámec minimálních splátek.',
    },
    out: {
      budget: 'Celkem splácíte {amount} měsíčně.',
      snowball: 'Sněhová koule',
      snowballHint: 'Nejmenší zůstatek jako první',
      avalanche: 'Lavina',
      avalancheHint: 'Nejvyšší úrok jako první',
      debtFree: 'Bez dluhů',
      time: 'Doba',
      interest: 'Úroky celkem',
      first: 'První splacený dluh',
      order: 'Pořadí',
      saves: 'Lavinová metoda vám na úrocích ušetří {amount}.',
      sooner: 'Metodou sněhové koule splatíte první dluh o {time} dřív.',
      same: 'Obě metody splácejí tyto dluhy ve stejném pořadí, takže vyjdou nastejno.',
      never: 'Tyto splátky nepokryjí úroky, takže dluh dál roste. Zvyšte splátku navíc nebo minimální splátky.',
      tooLong: 'S těmito splátkami by to trvalo víc než 50 let. Zkuste vyšší splátku navíc.',
      incomplete: 'U každého dluhu zadejte zůstatek, úrokovou sazbu a minimální splátku.',
    },
  },

  reading: {
    meta: {
      title: 'Čtenářský cíl: kolik stran denně číst? | Pokrok',
      description: 'Zjistěte, kolik stran denně musíte číst, abyste splnili čtenářský cíl, ať je to 12, 24 nebo 52 knih za rok, a kolik času vám to každý den zabere.',
    },
    name: 'Kalkulačka čtenářského cíle',
    card: 'Kolik stran denně pro váš čtenářský cíl',
    h1: 'Kalkulačka čtenářského cíle',
    intro: 'Zadejte, kolik knih chcete přečíst a do kdy. Uvidíte, kolik stran denně to obnáší, jak dlouho vám to zabere a jak často dočtete knihu.',
    templateCta: 'Spočítejte si strany na den v kalkulačce čtenářského cíle',
    trackBody: 'Přidejte tracker s těmito hodnotami a pokaždé, když dočtete knihu, klepněte na rychlou akci. Aplikace Pokrok ukáže, jestli jste se čtenářským cílem v předstihu, nebo musíte přidat.',
    howTitle: 'Jak kalkulačka počítá',
    how: [
      'Vynásobí počet knih, které vám zbývají, jejich průměrnou délkou a počet stran vydělí počtem dní do cílového data. 24 knih po 300 stranách za rok je {n:7200} stran, tedy zhruba 20 stran denně.',
      'Čas na čtení vychází z vaší rychlosti čtení. 40 stran za hodinu je pohodové tempo u běžného románu; svou rychlost zjistíte, když si deset minut čtení změříte.',
    ],
    faq: [
      { q: 'Kolik stran denně je potřeba na 52 knih za rok?', a: 'Zhruba 43 stran denně, pokud mají vaše knihy v průměru 300 stran. Při 40 stranách za hodinu je to něco přes hodinu denně.' },
      { q: 'Kolik knih se dá přečíst za rok?', a: '20 stran denně dá za rok zhruba 24 knih po 300 stranách. Deset stran denně je zhruba 12 knih.' },
      { q: 'Počítají se audioknihy?', a: 'Je to váš cíl, takže rozhodujete vy. Mnoho čtenářů je počítá. Zapisujte je do stejného trackeru, nebo si na poslech přidejte druhý.' },
    ],
    fields: {
      books: 'Počet knih',
      pages: 'Stran na knihu',
      read: 'Už přečteno',
      speed: 'Rychlost čtení',
      speedHint: 'Stran za hodinu.',
    },
    out: {
      label: 'Čtěte denně',
      sentence: 'Čtěte {pages} denně a do {due} dočtete {books}.',
      minutes: 'Čas na čtení denně',
      month: 'Knihy za měsíc',
      everyBook: 'Jedna kniha za',
      done: 'Svůj cíl {books} už máte splněný. Co takhle vyšší?',
    },
  },

  running: {
    meta: {
      title: 'Běžecká kalkulačka: naplánujte si roční kilometry | Pokrok',
      description: 'Proměňte roční běžecký cíl, třeba {distance:1000}, v týdenní vzdálenost a vzdálenost na jeden běh, s plánem, jak objem bezpečně navyšovat.',
    },
    name: 'Kalkulačka běžeckého cíle',
    card: 'Týdenní vzdálenost pro roční běžecký cíl',
    h1: 'Kalkulačka běžeckého cíle',
    intro: 'Zadejte svůj cíl a jak často běháte. Uvidíte, kolik uběhnout každý týden a při každém běhu a jak se k tomu postupně dopracovat.',
    templateCta: 'Naplánujte si týdenní vzdálenost v kalkulačce běžeckého cíle',
    trackBody: 'Přidejte tracker s těmito hodnotami a každý běh zapište rychlou akcí. Aplikace Pokrok ukáže vaše tempo a jestli to do termínu stihnete.',
    howTitle: 'Jak kalkulačka počítá',
    how: [
      'Vydělí vzdálenost, která vám zbývá, počtem týdnů do cílového data a pak počtem běhů za týden. Uběhnout {distance:1000} za rok znamená zhruba {distance:19.2} týdně, tedy {distance:6.4} na běh při třech bězích týdně.',
      'Teď běháte méně? Zadejte svůj současný týdenní objem a dostanete plán postupného navyšování. Mnoho trenérů doporučuje přidávat nanejvýš zhruba 10 % týdně, takže plán navyšuje tímto tempem a pak drží stálý týdenní objem, se kterým to i tak stihnete včas.',
    ],
    faq: [
      { q: 'Kolik týdně je potřeba na {distance:1000} za rok?', a: 'Zhruba {distance:19.2} týdně neboli {distance:2.7} denně. Dostanou vás tam tři běhy týdně, každý zhruba na {distance:6.4}.' },
      { q: 'Jak rychle navyšovat týdenní objem?', a: 'Běžné pravidlo je nanejvýš zhruba 10 % týdně a každých pár týdnů jeden lehčí týden. Přidávejte pomalu a poslouchejte své tělo.' },
      { q: 'Počítají se do běžeckého cíle i procházky?', a: 'Je to váš cíl, takže rozhodujete vy. Počítat se mohou procházky, túry i běh na pásu. Předem si určete, co do cíle zahrnete, a zapisujte to do stejného trackeru.' },
    ],
    fields: {
      goal: 'Cílová vzdálenost',
      done: 'Už naběháno',
      runs: 'Běhů týdně',
      now: 'Kolik teď naběháte za týden',
      nowHint: 'Pro plán, který vás k cíli postupně dovede.',
    },
    out: {
      label: 'Uběhněte týdně',
      sentence: 'Uběhněte {week} týdně a do {due} budete mít za sebou {goal}.',
      perRun: 'Na jeden běh',
      ramp: 'Teď naběháte {now} týdně? Přidávejte zhruba 10 % týdně a do {date} se dostanete na {target} týdně. Tam se pak držte a stihnete to včas.',
      rampTooShort: 'Když budete od {now} přidávat 10 % týdně, do {due} to nestihnete. Zkuste pozdější datum nebo kratší vzdálenost.',
      already: 'Při {now} týdně už běháte dost na to, abyste to stihli včas.',
      done: 'Už máte naběháno {goal}. Co takhle větší cíl?',
    },
    tracker: { mile: 'Uběhnuté míle', kilometer: 'Uběhnuté kilometry' },
  },

  water: {
    meta: {
      title: 'Pitný režim: kolik vody denně vypít? | Pokrok',
      description: 'Odhadněte, kolik vody denně pít podle své váhy a toho, kolik se hýbete, a kolik sklenic to je. Pak svůj pitný režim sledujte v aplikaci Pokrok.',
    },
    name: 'Kalkulačka pitného režimu',
    card: 'Kolik vody denně vypít',
    h1: 'Kalkulačka pitného režimu',
    intro: 'Zadejte svou váhu a kolik se hýbete. Uvidíte, kolik vody byste měli zhruba denně vypít a kolik sklenic to je.',
    templateCta: 'Najděte svůj denní cíl v kalkulačce pitného režimu',
    trackBody: 'Přidejte tracker s těmito hodnotami. Každé ráno začne znovu a každou sklenici zapíšete jedním klepnutím rychlou akcí nebo ve widgetu.',
    howTitle: 'Jak kalkulačka počítá',
    how: [
      'Vychází z běžného orientačního pravidla: zhruba 33 ml vody na každý kilogram tělesné hmotnosti. Přidá {volume:12|350} za každých 30 minut pohybu a {volume:17|500}, pokud je horko nebo se hodně potíte.',
      'Pro srovnání: [americké Národní akademie věd](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) uvádějí celkovou potřebu vody zhruba {volume:91|2700} denně u žen a {volume:125|3700} u mužů, přičemž asi 80 % pochází z nápojů a zbytek z jídla.',
      'Jde o odhad pro zdravé dospělé, ne o lékařskou radu. Většině lidí dobře poslouží jako vodítko žízeň. Pokud máte onemocnění srdce nebo ledvin, jste těhotná nebo kojíte, zeptejte se lékaře, kolik je pro vás vhodné.',
    ],
    faq: [
      { q: 'Kolik vody denně pít?', a: 'Záleží na vaší postavě, na tom, jak jste aktivní, a na počasí. Běžný odhad je zhruba 33 ml na kilogram tělesné hmotnosti: asi {volume:80|2300} pro člověka, který váží {weight:160|70}, a víc, když sportujete.' },
      { q: 'Počítá se káva a čaj?', a: 'Ano. Do příjmu tekutin se počítá voda, mléko, čaj i káva, stejně jako voda v jídle, například v ovoci, zelenině a polévce.' },
      { q: 'Jak pít víc vody?', a: 'Mějte láhev na očích, ke každému jídlu si dejte sklenici a každou zapište do aplikace Pokrok. Když vidíte, kolik sklenic vám dnes ještě zbývá, snáz sáhnete po další.' },
    ],
    fields: {
      weight: 'Vaše váha',
      exercise: 'Pohyb denně',
      exerciseHint: 'V minutách.',
      hot: 'Žiji v horku nebo se hodně potím',
      glass: 'Velikost sklenice',
    },
    out: {
      label: 'Vypijte denně',
      sentence: 'Zkuste denně vypít zhruba {total}: {glasses} po {size}.',
      base: 'Podle vaší váhy',
      exercise: 'Za pohyb',
      hot: 'Za horko',
      glasses: 'Počet sklenic',
      note: 'Odhad pro zdravé dospělé. Část vody získáte i z jídla a dobrým vodítkem je žízeň.',
    },
  },

  weight: {
    meta: {
      title: 'Kalkulačka hubnutí: kdy dosáhnu cílové váhy? | Pokrok',
      description: 'Zjistěte, kdy při stálém tempu dosáhnete cílové váhy. Zadejte svou váhu, cíl a týdenní tempo a pak sledujte svůj pokrok v aplikaci Pokrok.',
    },
    name: 'Kalkulačka cílové váhy',
    card: 'Kdy dosáhnete cílové váhy',
    h1: 'Kdy dosáhnu cílové váhy?',
    intro: 'Zadejte svou současnou váhu, cíl a týdenní tempo. Uvidíte, kdy budete v cíli, a nastavíte si tracker, se kterým budete svůj pokrok sledovat.',
    templateCta: 'Zjistěte své cílové datum v kalkulačce cílové váhy',
    trackBody: 'Přidejte tracker s těmito hodnotami a jednou týdně zapište svou váhu. Aplikace Pokrok ukáže, kam jste se dostali a jestli cílové datum stíháte.',
    howTitle: 'Jak kalkulačka počítá',
    how: [
      'Vydělí váhu, kterou chcete zhubnout, vaším týdenním tempem, zjistí tak počet týdnů a ty připočte k datu začátku. Zhubnout {weight:20|10} při {weight:1|0.5} týdně trvá 20 týdnů, tedy zhruba čtyři a půl měsíce.',
      'Skutečný pokrok neprobíhá v přímce. Váha kolísá ze dne na den, proto se važte jednou týdně ve stejnou denní dobu a sledujte trend.',
      'Zdravotnické instituce jako britská NHS nebo americké CDC doporučují hubnout zhruba 0,5 až 1 kg týdně. Tato kalkulačka nenahrazuje lékařskou radu; cíl a tempo, které jsou pro vás vhodné, proberte se svým lékařem.',
    ],
    faq: [
      { q: 'Jak dlouho trvá zhubnout {weight:20|10}?', a: 'Při {weight:1|0.5} týdně zhruba 20 týdnů, tedy čtyři a půl měsíce. Při {weight:2|1} týdně zhruba 10 týdnů.' },
      { q: 'Dá se kalkulačka použít i na přibírání?', a: 'Ano. Zadejte cíl vyšší, než je vaše současná váha, a kalkulačka ukáže, kdy ho při svém týdenním tempu dosáhnete.' },
      { q: 'Proč moje váha neklesá každý týden?', a: 'Výkyvy v množství vody, soli a jídla mohou váš pokrok na týden či dva zakrýt. Sledujte trend za měsíc; graf v aplikaci Pokrok ukazuje, kterým směrem se ubíráte.' },
    ],
    fields: {
      current: 'Současná váha',
      goal: 'Cílová váha',
      pace: 'Tempo',
      perWeek: '{amount} týdně',
    },
    out: {
      label: 'Cíle dosáhnete',
      sentence: 'Při tempu {pace} týdně budete {date} vážit {goal}.',
      lose: 'Zhubnout',
      gain: 'Přibrat',
      note: 'NHS a CDC doporučují zhruba 0,5 až 1 kg týdně. Cíl, který je pro vás vhodný, proberte se svým lékařem.',
      same: 'Svou cílovou váhu už máte.',
    },
  },

  labels: {
    kicker: 'Kalkulačka zdarma',
    start: 'Datum začátku',
    due: 'Cílové datum',
    unit: 'Jednotka',
    optional: '(nepovinné)',
    resultTitle: 'Váš plán',
    trackTitle: 'Sledujte to v aplikaci Pokrok',
    templateLink: 'Šablona předsevzetí: {name}',
    moreTitle: 'Další kalkulačky zdarma',
    faqTitle: 'Otázky',
    noscript: 'Tato kalkulačka potřebuje JavaScript. Zapněte ho v prohlížeči, abyste viděli svůj plán.',
    per: { month: 'Měsíčně', week: 'Týdně', day: 'Denně' },
    timeLeft: 'Čas do cíle',
    dateOrder: 'Zvolte cílové datum, které je až po datu začátku.',
    number: 'Zadejte číslo větší než nula.',
    counts: {
      pages: { one: '{n} strana', few: '{n} strany', many: '{n} strany', other: '{n} stran' },
      books: { one: '{n} kniha', few: '{n} knihy', many: '{n} knihy', other: '{n} knih' },
      glasses: { one: '{n} sklenice', few: '{n} sklenice', many: '{n} sklenice', other: '{n} sklenic' },
    },
  },
};

export default content;
