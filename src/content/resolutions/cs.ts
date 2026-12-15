// Novoroční předsevzetí, Czech. Formal "vy", as in the rest of the Czech copy.
// The app is in Czech („aplikace Pokrok“): the drawn Add Tracker card uses its
// Czech strings, and units and buttons the copy names are quoted as the app
// shows them („Knihy“, „Aktualizovat hodnotu“). Plain-text amounts are metric
// (kg); money stays in tokens (CZK).
// Search terms: novoroční předsevzetí, jak dodržet předsevzetí, spořicí cíl,
// 52týdenní výzva, čtenářský cíl, běžecký cíl, pitný režim, hubnutí, návyky.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Novoroční předsevzetí {year} pod kontrolou | Pokrok',
      description: 'Udělejte z předsevzetí na rok {year} cíle, které máte na očích: cílová hodnota, termín a tempo, které vás tam dovede. Šablony pro spoření, čtení, běh a další.',
    },
    name: 'Novoroční předsevzetí',
    h1: 'Novoroční předsevzetí, u kterých vydržíte celý rok',
    intro: 'Dejte každému předsevzetí číslo a datum. Aplikace Pokrok ukáže, kam jste se už dostali, kolik toho máte každý den udělat a jestli to do {date:12-31} stihnete.',
    whyTitle: 'Proč předsevzetí vyšumí a jak pomáhá je sledovat',
    whyBody: 'Většina předsevzetí neskončí rozhodnutím s tím seknout. Vyšumí postupně, pár vynechaných dní tu a pár tam, protože nic neukazuje, že zaostáváte, dokud se nezdá, že je na dohánění pozdě. Když pokrok sledujete, máte ho každý den před očima.',
    benefits: [
      { title: 'Číslo místo přání', body: 'Z „víc číst“ se stane 24 knih do {date:12-31}. Jasná cílová hodnota přesně říká, kdy máte hotovo.' },
      { title: 'Dnešní tempo', body: 'Aplikace Pokrok spočítá, kolik toho musíte každý den udělat, abyste to stihli včas, a s každým záznamem to přepočítá.' },
      { title: 'Pořád na očích', body: 'Widgety na ploše a zamčené obrazovce drží vaše předsevzetí tam, kde je uvidíte každý den.' },
    ],
    templatesTitle: 'Šablony předsevzetí',
    templatesIntro: 'Začněte s hotovým cílem: s hodnotami, které zadáte do aplikace Pokrok, a s tím, co obnáší každý měsíc, týden a den.',
    stepsTitle: 'Nastavte si předsevzetí ve třech krocích',
    steps: [
      { title: 'Vyberte jedno až tři předsevzetí', body: 'Méně cílů dostane víc pozornosti. Začněte těmi, na kterých vám letos záleží nejvíc.' },
      { title: 'Ke každému přidejte tracker', body: 'Dejte mu cílovou hodnotu a termín {date:12-31}, nebo denní či týdenní cíl, který sám začíná nanovo.' },
      { title: 'Průběžně zapisujte', body: 'Pokaždé, když se posunete, klepněte na rychlou akci nebo widget, a jednou týdně zkontrolujte své tempo.' },
    ],
    guideKicker: 'Průvodce',
    guideTitle: 'Jak dodržet novoroční předsevzetí',
    guideBody: 'Osm návyků podložených výzkumem, díky kterým předsevzetí vydrží i po lednu.',
    guideLink: 'Přečíst průvodce',
    faqTitle: 'Otázky',
    faq: [
      { q: 'Jak sledovat novoroční předsevzetí?', a: 'Pro každé předsevzetí přidejte do aplikace Pokrok tracker. Dejte mu cílovou hodnotu, třeba 24 knih nebo {money:5000}, a termín na konci roku. Průběžně zapisujte, jak postupujete, a aplikace Pokrok ukáže, kam jste se dostali a kolik vám každý den zbývá udělat.' },
      { q: 'Jaké je dobré novoroční předsevzetí?', a: 'Takové, které jde změřit. Místo „víc šetřit“ si zvolte částku a datum. Velká studie novoročních předsevzetí navíc zjistila, že cíle něco začít dělat fungují lépe než cíle s něčím přestat, takže „každý den se jít projít“ vyhrává nad „míň sedět“.' },
      { q: 'Co když začnu zaostávat?', a: 'Pokračujte. Denní tempo se s každým záznamem přepočítá, takže vždycky víte, co je potřeba, abyste to dohnali. Pokud cíl přestane odpovídat vašemu roku, změňte ho nebo posuňte termín. Menší cíl, který splníte, je lepší než velký, který vzdáte.' },
      { q: 'Mohu sledovat předsevzetí, které se opakuje každý den nebo týden?', a: 'Ano. Nastavte, aby se tracker resetoval denně, týdně nebo měsíčně, třeba 8 sklenic vody denně nebo 3 tréninky týdně. Sám začne nanovo a každé uplynulé období si ponechá v historii.' },
      { q: 'Musím začít {date:01-01}?', a: 'Ne. Tracker může začít kterýkoli den a tempo se spočítá ze dnů, které vám zbývají. Začít v polovině ledna nebo v březnu funguje stejně dobře.' },
    ],
    ctaTitle: 'Pusťte se do předsevzetí na rok {year}',
    ctaBody: 'Aplikace Pokrok pro iPhone, iPad a Mac.',
  },

  guide: {
    meta: {
      title: 'Jak dodržet novoroční předsevzetí v roce {year} | Pokrok',
      description: 'Osm výzkumem podložených způsobů, jak dodržet novoroční předsevzetí i po lednu: měřitelné cíle, plánované tempo, sledování pokroku a návrat po zaváhání.',
    },
    name: 'Jak je dodržet',
    h1: 'Jak dodržet novoroční předsevzetí',
    intro: 'Ve velké studii 55 % lidí, kteří si dali novoroční předsevzetí, uvedlo, že je po roce dodrželi. Těchto osm návyků vám pomůže patřit mezi ně.',
    sections: [
      {
        title: 'Dejte si méně předsevzetí',
        body: ['Každé předsevzetí soupeří o stejný čas a stejnou vůli. Vyberte jedno až tři, na kterých vám letos záleží nejvíc, a věnujte jim plnou pozornost. Další můžete přidat, až se z těch prvních stanou návyky.'],
      },
      {
        title: 'Něco začněte, místo abyste s něčím přestávali',
        body: ['Ve studii s více než 1 000 lidmi měli po roce větší úspěch ti, jejichž předsevzetí se týkala toho, že něco začnou, než ti, kdo se snažili s něčím přestat: 59 % oproti 47 % ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). „Každý den se jít projít“ funguje lépe než „míň sedět“.'],
      },
      {
        title: 'Udělejte z něj číslo a datum',
        body: ['„Dostat se do formy“ je přání. „150 tréninků do {date:12-31}“ je cíl, který můžete ověřit. Cílová hodnota říká, kdy máte hotovo, a datum, jak rychle musíte postupovat.'],
      },
      {
        title: 'Spočítejte si tempo',
        body: ['Vydělte cílovou hodnotu počtem týdnů nebo dní, které máte. Našetřit {money:5000} za rok znamená zhruba {money:96} týdně a přečíst 24 knih zhruba 20 stran denně. S denním nebo týdenním číslem se pracuje mnohem snáz než s ročním. Aplikace Pokrok to spočítá za vás a s každým záznamem to přepočítá.'],
      },
      {
        title: 'Sledujte svůj pokrok',
        body: ['Přehled 138 studií zjistil, že lidé, kteří sledovali svůj pokrok, dosahovali cílů častěji a že účinek byl větší, když si pokrok zapisovali nebo ho sdíleli ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Zapište si pokrok hned, jak ho uděláte, dokud je čerstvý.'],
      },
      {
        title: 'Naplánujte si kdy a kde',
        body: ['Rozhodněte se přesně, kdy budete jednat: „Po večeři si budu 20 minut číst.“ Přehled 94 studií zjistil, že takové plány „když–pak“ mají na dosahování cílů středně velký až velký účinek ([Gollwitzer a Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Pomůže i připomínka v tu dobu.'],
      },
      {
        title: 'Mějte ho na očích',
        body: ['Sejde z očí, sejde z mysli. Dejte si trackery do widgetu na ploše nebo zamčené obrazovce, ať vidíte, jak na tom jste, pokaždé, když vezmete telefon do ruky.'],
      },
      {
        title: 'Počítejte se zaváháním a naplánujte si návrat',
        body: ['Každý někdy den vynechá. Důležité je, co uděláte potom: snažte se nikdy nevynechat dvakrát po sobě. Když začnete zaostávat, tempo vám přesně ukáže, co je potřeba, abyste to dohnali. A pokud cíl přestane odpovídat vašemu životu, změňte cílovou hodnotu nebo datum, místo abyste to vzdali.'],
      },
    ],
    templatesTitle: 'Začněte se šablonou',
  },

  templates: {
    savings: {
      meta: {
        title: 'Spořicí cíl: našetřete {money:5000} v roce {year} | Pokrok',
        description: 'Šablona spořicího předsevzetí: našetřete {money:5000} v roce {year}, zhruba {money:96} týdně. Nastavte si plán v aplikaci Pokrok a sledujte, jak úspory rostou.',
      },
      name: 'Ušetřit peníze',
      card: 'Našetřit {money:5000} do konce roku',
      h1: 'Našetřete {money:5000} v roce {year}',
      intro: 'Spořicí cíl patří k předsevzetím, která se sledují nejsnáz, protože každý vklad je číslo. Tady je, jak ho nastavit a co obnáší každý měsíc, týden a den.',
      setup: 'Přidejte tracker ve své měně s cílovou hodnotou {money:5000} a termínem {date:12-31}. Aplikace Pokrok pak ukáže, kolik si musíte každý den odložit, a dvě rychlé akce zapíšou vklad jedním klepnutím.',
      pace: [
        { label: 'Měsíčně', value: '{money:417}' },
        { label: 'Týdně', value: '{money:96}' },
        { label: 'Denně', value: '{money:14}' },
      ],
      paceNote: 'Začínáte později než {date:01-01}? Aplikace Pokrok spočítá tempo ze dnů, které vám zbývají.',
      tips: [
        { title: 'Plaťte nejdřív sobě', body: 'Nastavte si na den výplaty trvalý příkaz na spořicí účet a ve stejný den ho zapište do aplikace Pokrok.' },
        { title: 'Zapisujte i malé výhry', body: 'Peníze, které vám zůstaly, protože jste odolali impulzivnímu nákupu, se počítají. Převeďte je na spoření a zapište.' },
        { title: 'Pojmenujte ho podle účelu', body: 'Dejte trackeru název podle toho, na co spoříte, třeba Finanční rezerva nebo Letní dovolená. U cíle, který má smysl, se vydrží snáz.' },
      ],
      variant: { title: 'Zkuste 52týdenní spořicí výzvu', body: 'V prvním týdnu odložte {money:1}, ve druhém {money:2} a tak dál až po {money:52} v 52. týdnu. Jako cílovou hodnotu nastavte celkovou částku {money:1378} a každý týden zapište, kolik jste odložili.' },
    },
    debt: {
      meta: {
        title: 'Splácení dluhů: splaťte {money:6000} v roce {year} | Pokrok',
        description: 'Šablona předsevzetí pro splácení dluhů: splaťte {money:6000} v roce {year}, {money:500} měsíčně. Zapisujte každou splátku a uvidíte, kdy budete bez dluhů.',
      },
      name: 'Splatit dluhy',
      card: 'Splatit {money:6000} dluhů za rok',
      h1: 'Splaťte {money:6000} dluhů v roce {year}',
      intro: 'Vidět, jak dluh ubývá, motivuje jako máloco. Sledujte, kolik už máte splaceno, a každá splátka posune váš pokrok o kus dál.',
      setup: 'Přidejte tracker, který počítá od {money:0} nahoru až k částce, kterou chcete splatit, s termínem {date:12-31}, a každou splátku zapište, jakmile ji zaplatíte. Chcete raději vidět, jak dluh klesá? Nastavte počáteční hodnotu na dlužnou částku a cílovou hodnotu na {money:0}.',
      pace: [
        { label: 'Měsíčně', value: '{money:500}' },
        { label: 'Týdně', value: '{money:115}' },
        { label: 'Denně', value: '{money:16}' },
      ],
      paceNote: 'Splácíte víc, než je minimální splátka? Zapište i to, co platíte navíc, a sledujte, jak se datum splacení přibližuje.',
      tips: [
        { title: 'Zvolte metodu', body: 'Splaťte nejdřív nejmenší zůstatek, abyste rychle viděli výsledky (metoda sněhové koule), nebo dluh s nejvyšším úrokem, abyste celkově zaplatili méně (lavinová metoda).' },
        { title: 'Na každý dluh jeden tracker', body: 'Sledujte každou kartu nebo půjčku zvlášť a seskupte je do kategorie, ať je vidíte všechny pohromadě.' },
        { title: 'Zapisujte splátky v den výplaty', body: 'Měsíční připomínka v den výplaty udrží zvyk v chodu.' },
      ],
      variant: { title: 'Bez dluhů k určitému datu', body: 'Máte na mysli konkrétní datum, třeba před stěhováním nebo svatbou? Nastavte ho jako termín a aplikace Pokrok ukáže, kolik musíte každý den splatit, abyste to stihli.' },
    },
    reading: {
      meta: {
        title: 'Čtenářský cíl: přečtěte 24 knih v roce {year} | Pokrok',
        description: 'Šablona čtenářského předsevzetí: 24 knih v roce {year}, dvě za měsíc. Zapisujte každou knihu, sledujte tempo a mějte přehled, jestli svůj čtenářský cíl stíháte.',
      },
      name: 'Číst víc knih',
      card: 'Přečíst letos 24 knih',
      h1: 'Přečtěte 24 knih v roce {year}',
      intro: 'Dvě knihy měsíčně dají do konce roku 24. Zapisujte každou dočtenou knihu a uvidíte, jestli jste se svým čtenářským cílem v předstihu, nebo musíte přidat.',
      setup: 'Přidejte tracker s jednotkou „Knihy“, cílovou hodnotou 24 a termínem {date:12-31}. Pokaždé, když dočtete knihu, klepněte na rychlou akci. Raději počítáte stránky? Jako jednotku zvolte „Strany“.',
      pace: [
        { label: 'Měsíčně', value: '2 knihy' },
        { label: 'Týdně', value: 'Zhruba 140 stran' },
        { label: 'Denně', value: 'Zhruba 20 stran' },
      ],
      paceNote: 'Počty stran platí pro knihy o zhruba 300 stranách.',
      tips: [
        { title: 'Čtěte každý den ve stejnou dobu', body: 'Deset stran u ranní kávy nebo před spaním dá dohromady knihu za měsíc.' },
        { title: 'Mějte připravenou další knihu', body: 'Vyberte si další čtení dřív, než dočtete tu rozečtenou, ať mezi knihami nevzniká mezera.' },
        { title: 'Počítejte i audioknihy', body: 'Poslech se počítá. Stejně jako krátká kniha, která vás vrátí ke čtení.' },
      ],
      variant: { title: 'Udělejte z toho denní návyk', body: 'Jako jednotku zvolte „Strany“, nastavte cílovou hodnotu 20 a nechte tracker denně resetovat. Každé ráno začne nanovo.' },
    },
    running: {
      meta: {
        title: 'Uběhněte {distance:1000} v roce {year}: běžecký cíl | Pokrok',
        description: 'Šablona běžeckého předsevzetí: {distance:1000} v roce {year}, zhruba {distance:19.2} týdně. Zapisujte každý běh, sledujte tempo a uvidíte, kdy budete v cíli.',
      },
      name: 'Běhat víc',
      card: 'Uběhnout {distance:1000} za rok',
      h1: 'Uběhněte {distance:1000} v roce {year}',
      intro: '{distance:1000} za rok zní jako hodně. Po rozpočítání je to zhruba {distance:19.2} týdně, tedy tři nebo čtyři pohodové běhy. Tady je, jak to sledovat.',
      setup: 'Přidejte tracker pro vzdálenost s cílovou hodnotou {distance:1000} a termínem {date:12-31}. Každý běh zapište rychlou akcí pro svou obvyklou vzdálenost, nebo zadejte přesné číslo.',
      pace: [
        { label: 'Měsíčně', value: '{distance:83.3}' },
        { label: 'Týdně', value: '{distance:19.2}' },
        { label: 'Denně', value: '{distance:2.7}' },
      ],
      paceNote: 'Většina lidí neběhá každý den, takže sledujte týdenní číslo a předpověď vám řekne, jestli cíl stíháte.',
      tips: [
        { title: 'Přidávejte pomalu', body: 'Mnoho trenérů doporučuje zvyšovat týdenní objem najednou nanejvýš o zhruba 10 %.' },
        { title: 'Rozhodněte, co se počítá', body: 'Do cíle se mohou počítat i procházky, túry a běh na pásu. Předem si určete, co do něj zahrnete.' },
        { title: 'Počítejte se slabšími týdny', body: 'Dovolená nebo nachlazení přijdou. Když v dobrých týdnech uběhnete trochu víc, budete mít náskok, až budete potřebovat pauzu.' },
      ],
      variant: { title: 'Počítejte běhy místo kilometrů', body: 'Teprve začínáte? Počítejte běhy, ne vzdálenost: jako jednotku zvolte „Tréninky“ a cílovou hodnotu 150, tedy zhruba tři týdně.' },
    },
    water: {
      meta: {
        title: 'Pitný režim: pijte 8 sklenic vody denně | Pokrok',
        description: 'Šablona pro pitný režim: 8 sklenic vody denně s trackerem, který každé ráno začíná znovu. Každou sklenici zapíšete jedním klepnutím ve widgetu nebo v aplikaci.',
      },
      name: 'Pít víc vody',
      card: '8 sklenic denně, každý den',
      h1: 'Pijte 8 sklenic vody denně',
      intro: 'Pít víc vody je předsevzetí, které můžete splnit každý den znovu. Tracker, který se každé ráno resetuje, vám dá čerstvý cíl a každou sklenici zapíšete jedním klepnutím.',
      setup: 'Přidejte tracker s jednotkou „Sklenice“ a cílovou hodnotou 8 a reset nastavte na „Denně“. Díky rychlým akcím pro jednu a dvě sklenice a widgetu na ploše stačí k zápisu jedno klepnutí.',
      pace: [
        { label: 'Denně', value: '8 sklenic' },
        { label: 'Týdně', value: '56 sklenic' },
        { label: 'Za rok', value: '{n:2920} sklenic' },
      ],
      paceNote: 'Osm sklenic je běžný cíl, ne pravidlo. Kolik potřebujete, záleží na vás, takže si zvolte číslo, které vám sedí.',
      tips: [
        { title: 'Mějte láhev na očích', body: 'Plná láhev na stole je ta nejjednodušší připomínka.' },
        { title: 'Spojte to s tím, co už děláte', body: 'Sklenice po probuzení, jedna ke každému jídlu a jedna po příchodu domů vás dostanou skoro k cíli.' },
        { title: 'Nastavte si připomínku', body: 'Odpolední připomínka zachrání dny, kdy zapomenete.' },
      ],
      variant: { title: 'Počítejte láhve místo sklenic', body: 'Pijete z láhve? Pojmenujte si vlastní jednotku, třeba Láhve, a nastavte cílovou hodnotu na počet, který chcete každý den vypít.' },
    },
    weight: {
      meta: {
        title: 'Hubnutí: zhubněte {weight:15|7} za šest měsíců | Pokrok',
        description: 'Šablona předsevzetí pro hubnutí: zhubněte {weight:15|7} do {date:06-30} stálým, udržitelným tempem. Zapisujte svou váhu a uvidíte, jestli svůj cíl stíháte včas.',
      },
      name: 'Zhubnout',
      card: 'Zhubnout {weight:15|7} za šest měsíců',
      h1: 'Zhubněte {weight:15|7} za šest měsíců',
      intro: 'Cíl hubnutí funguje nejlíp při stálém tempu. Jednou týdně zapište svou váhu a aplikace Pokrok ukáže, kam jste se dostali a jestli svůj cílový termín stíháte.',
      setup: 'Jako počáteční hodnotu nastavte svou dnešní váhu a jako cílovou hodnotu váhu, kterou chcete mít. Cílová hodnota je nižší, takže tracker počítá dolů. Dejte mu termín {date:06-30} a každé vážení zapište přes „Aktualizovat hodnotu“.',
      pace: [
        { label: 'Za šest měsíců', value: '{weight:15|7}' },
        { label: 'Měsíčně', value: '{weight:2.5|1.2}' },
        { label: 'Týdně', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Zdravotnické instituce jako britská NHS nebo americké CDC doporučují pozvolné tempo zhruba 0,5 až 1 kg týdně. Cíl, který je pro vás vhodný, proberte se svým lékařem.',
      tips: [
        { title: 'Važte se každý týden ve stejný den', body: 'Váha kolísá ze dne na den. Jedno vážení týdně ve stejnou denní dobu ukáže skutečný trend.' },
        { title: 'Sledujte trend, ne jednotlivé dny', body: 'Graf na stránce trackeru ukazuje, kam směřujete, a to je důležitější než kterýkoli jednotlivý záznam.' },
        { title: 'Zapisujte i návyky', body: 'Přidejte trackery pro to, co vás k cíli dovede, třeba tréninky týdně nebo kroky denně.' },
      ],
      variant: { title: 'Sledujte raději, co děláte', body: 'Pokud vás váha nemotivuje, sledujte své návyky: tréninky týdně, kroky denně nebo jídla uvařená doma za týden, každý s vlastním resetem.' },
    },
    habits: {
      meta: {
        title: 'Habit tracker: cvičte 3× týdně v roce {year} | Pokrok',
        description: 'Šablona předsevzetí pro budování návyku: cvičte třikrát týdně s trackerem, který každý týden začíná znovu. Funguje pro jakýkoli návyk, od meditace po klavír.',
      },
      name: 'Vytvořit si návyk',
      card: 'Cvičit třikrát týdně',
      h1: 'Cvičte třikrát týdně',
      intro: 'Návyky se budují týden po týdnu. Tracker, který se každý týden resetuje, vám dá malý a jasný cíl a v jeho historii uvidíte každý týden, kdy jste ho splnili.',
      setup: 'Přidejte tracker s jednotkou „Tréninky“ a cílovou hodnotou 3 a reset nastavte na „Týdně“. Díky rychlé akci, která přičte jedničku, zapíšete trénink jedním klepnutím.',
      pace: [
        { label: 'Týdně', value: '3 tréninky' },
        { label: 'Měsíčně', value: 'Zhruba 13 tréninků' },
        { label: 'Za rok', value: '156 tréninků' },
      ],
      paceNote: 'Součet za každý týden zůstává v historii trackeru, takže si můžete prohlédnout celý rok, týden po týdnu.',
      tips: [
        { title: 'Začněte s menším cílem, než si myslíte', body: 'Dva tréninky týdně, které nikdy nevynecháte, jsou lepší než pět, které neudržíte. Cílovou hodnotu zvyšte, až vám to přijde snadné.' },
        { title: 'Zapište si to do kalendáře', body: 'Vyberte si dny a čas a nastavte si na ně připomínku.' },
        { title: 'Nikdy nevynechte dvakrát', body: 'Jeden vynechaný trénink je jen zakolísání. Dejte si ten další a návyk zůstane na dobré cestě.' },
      ],
      variant: { title: 'Stejně funguje jakýkoli návyk', body: 'Cvičte na hudební nástroj 150 minut týdně, meditujte 10 minut denně nebo se učte jazyk 5 dní v týdnu. Zvolte jednotku, cílovou hodnotu a jak často se má tracker resetovat.' },
    },
  },

  labels: {
    kicker: 'Šablona předsevzetí',
    setupTitle: 'Nastavte si to v aplikaci Pokrok',
    paceTitle: 'Co to obnáší',
    tipsTitle: 'Tipy, jak vydržet',
    moreTitle: 'Další šablony předsevzetí',
    guideLink: 'Jak dodržet předsevzetí',
  },

  // The app's own Czech strings (addTrackerTitle, unitTitle, unitBooks…,
  // quickActionAdd with its colon, onboardingTracker…).
  app: {
    addTracker: 'Přidat tracker',
    name: 'Název',
    unit: 'Jednotka',
    initialValue: 'Počáteční hodnota',
    targetValue: 'Cílová hodnota',
    dueDate: 'Termín',
    start: 'Začátek',
    resets: 'Reset',
    daily: 'Denně',
    weekly: 'Týdně',
    quickActions: 'Rychlé akce',
    addAmount: 'Přidat: {amount}',
    units: { books: 'Knihy', glasses: 'Sklenice', workouts: 'Tréninky', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Úspory', debt: 'Splacený dluh', books: 'Přečtené knihy', water: 'Voda', workouts: 'Tréninky' },
  },
};

export default content;
