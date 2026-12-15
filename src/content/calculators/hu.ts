// Ingyenes kalkulátorok, Hungarian. Voice: informal "te"; the app's name
// (Haladás, in running text „a Haladás app”) and tracker words (tracker,
// célérték, határidő, gyorsműveletek) follow the app's Hungarian strings, as on
// the rest of the Hungarian site.
// Result sentences: the script's dates ("2027. december 31.") and durations
// ("3 hónap") can't take case endings, so they stand after a colon, in
// parentheses or before a word that carries the ending ("3 hónap előnnyel").
// Counts already hold their noun ("20 oldal"), so they are used in the
// nominative. Amounts are always in forints, so they may take "-ot".
// No article stands before a number, since "a"/"az" depends on how it's read.
// Search terms: megtakarítási kalkulátor, mennyit spóroljak havonta,
// hógolyó-módszer, lavina-módszer, napi vízszükséglet, fogyás kalkulátor.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Ingyenes kalkulátorok: spórolás, adósság, olvasás | Haladás',
      description: 'Ingyenes kalkulátorok a céljaidhoz: mennyit spórolj, mikor leszel adósságmentes, napi oldalszám, heti futótáv, napi vízmennyiség és a célsúly dátuma.',
    },
    name: 'Kalkulátorok',
    h1: 'Ingyenes célkalkulátorok',
    intro: 'Készíts tervet a célodból. Minden kalkulátor kiszámolja, mit kíván a cél havonta, hetente vagy naponta, és megmutatja, hogyan követheted a Haladás appban.',
    resolutionsTitle: 'Az újévi fogadalmaidat tervezed?',
    resolutionsBody: 'Minden kalkulátorhoz tartozik egy fogadalomsablon a Haladás appba beírandó értékekkel és tippekkel a kitartáshoz.',
    resolutionsLink: 'Nézd meg a fogadalomsablonokat',
    ctaTitle: 'Érd el a céljaidat a Haladás app segítségével',
    ctaBody: 'A Haladás app iPhone-ra, iPadre és Macre.',
  },

  fromResolutions: {
    title: 'Számold ki a saját számaidat',
    body: 'Ingyenes kalkulátorok spóroláshoz, adósságtörlesztéshez, olvasáshoz, futáshoz, víziváshoz és a célsúly eléréséhez.',
  },

  savings: {
    meta: {
      title: 'Megtakarítási kalkulátor: mennyit spórolj havonta? | Haladás',
      description: 'Számold ki, mennyit kell havonta, hetente és naponta félretenned, hogy egy adott napig elérd a megtakarítási célodat, kamattal vagy anélkül.',
    },
    name: 'Megtakarítási kalkulátor',
    card: 'Mennyit tegyél félre havonta, hogy időben elérd a célt',
    h1: 'Megtakarítási kalkulátor',
    intro: 'Add meg, mennyit szeretnél összegyűjteni, és mikorra van rá szükséged. Látod, mit kíván ez havonta, hetente és naponta, és beállíthatsz egy trackert, amely elvisz a célig.',
    templateCta: 'Számold ki a saját megtakarítási tervedet a kalkulátorral',
    trackBody: 'Adj hozzá egy trackert ezekkel az értékekkel. A Haladás app megmutatja, mennyit tegyél félre naponta, minden befizetés rögzítésekor frissíti az összeget, és jelzi, jó úton jársz-e.',
    howTitle: 'Így működik a kalkulátor',
    how: [
      'Veszi a még hiányzó összeget, vagyis a célod és az eddig megtakarított pénz különbségét, és elosztja a céldátumig hátralévő időre. Ha {date:01-01} és {date:12-31} között {money:5000} a cél, az nagyjából havi {money:417}, heti {money:96} vagy napi {money:14}.',
      'Ha kamatot is megadsz, a kalkulátor azzal számol, hogy a kamatot havonta írják jóvá, és a számlán marad, így valamivel kevesebbet kell befizetned. Az összegeket felfelé kerekíti, hogy időben elérd a célt.',
    ],
    faq: [
      { q: 'Mennyit tegyek félre havonta?', a: 'Vond le a célodból, amit már összegyűjtöttél, és oszd el a maradékot a hátralévő hónapok számával. A kalkulátor ezt elvégzi helyetted, és a heti és napi összeget is megmutatja, amelyek sokszor könnyebben kezelhetőnek tűnnek.' },
      { q: 'Hogyan gyűjthetek össze {money:5000}-ot egy év alatt?', a: 'Tegyél félre nagyjából havi {money:417}, heti {money:96} vagy napi {money:14} összeget. Egy fizetésnapi automatikus átutalással a spórolás magától megy, a Haladás app trackere pedig megmutatja, előrébb jársz-e vagy le vagy maradva.' },
      { q: 'Mi van, ha később kezdek, vagy kihagyok egy hónapot?', a: 'Módosítsd a kezdőnapot, és a kalkulátor a hátralévő időből számolja ki az új összeget. A Haladás appban a napi tempó minden rögzítéskor frissül, így mindig tudod, mi kell a felzárkózáshoz.' },
    ],
    fields: {
      goal: 'Megtakarítási cél',
      saved: 'Eddig megtakarítva',
      rate: 'Kamatláb',
      rateHint: 'A megtakarítási számlád éves kamata (EBKM).',
    },
    out: {
      label: 'Tegyél félre havonta',
      sentence: 'Havonta {month}-ot kell félretenned ahhoz, hogy {goal} összegyűljön. Kezdés: {start}, határidő: {due}',
      interest: 'Kamatbevétel',
      done: 'A célod ({goal}) már megvan. Jöhet egy nagyobb cél?',
    },
  },

  debt: {
    meta: {
      title: 'Adósságtörlesztési kalkulátor: hógolyó vagy lavina? | Haladás',
      description: 'Hasonlítsd össze a hógolyó- és a lavina-módszert: nézd meg, mikor leszel adósságmentes, mennyi kamatot fizetsz, és melyik tartozást fizesd ki először.',
    },
    name: 'Adósságtörlesztési kalkulátor',
    card: 'Hógolyó vagy lavina: mikor leszel adósságmentes',
    h1: 'Adósságtörlesztési kalkulátor: hógolyó vagy lavina?',
    intro: 'Írd be a tartozásaidat, és hogy havonta mennyit tudsz fizetni. Látod, melyik módszerrel mikor leszel adósságmentes, mennyi kamatot fizetsz, és melyik tartozással kezdj.',
    templateCta: 'Hasonlítsd össze a hógolyó- és a lavina-módszert a kalkulátorral',
    trackBody: 'Adj hozzá egy trackert ezekkel az értékekkel, és rögzíts minden befizetést, amikor teljesíted. A Haladás app megmutatja, mennyit haladtál, és hogy tartod-e a tempót az adósságmentes nap felé. Inkább külön követnéd az egyes tartozásokat? Adj hozzá mindegyikhez egy trackert, és csoportosítsd őket egy kategóriába.',
    howTitle: 'Hógolyó vagy lavina?',
    how: [
      'Mindkét módszernél minden tartozásra a minimális részletet fizeted, a havi kereted maradékát pedig egyszerre egy tartozásra fordítod. Ha azt kifizetted, a részlete átkerül a következőre, így minden hónapban ugyanannyit fizetsz, amíg adósságmentes nem leszel.',
      'A hógolyó-módszer a legkisebb tartozással kezd. Az első tartozásodtól hamarabb szabadulsz meg, és ezek a gyors sikerek sokaknak segítenek kitartani. A lavina-módszer a legmagasabb kamatú tartozással kezd, így összességében kevesebb kamatot fizetsz.',
      'A kalkulátor havonta számolja fel minden tartozás kamatát, és feltételezi, hogy nem veszel fel újabb hitelt. A hitelező pontos számai kissé eltérhetnek.',
    ],
    faq: [
      { q: 'Mi az a hógolyó-módszer?', a: 'Minden tartozásra a minimális részletet fizeted, a többletet pedig a legkisebb tartozásra fordítod. Ha azt kifizetted, a részlete átkerül a következő legkisebbre, így a befizetéseid hógolyóként nőnek.' },
      { q: 'Mi az a lavina-módszer?', a: 'Minden tartozásra a minimális részletet fizeted, a többletet pedig a legmagasabb kamatú tartozásra fordítod. Így fizeted a legkevesebb kamatot, mert a legdrágább tartozás tűnik el elsőként.' },
      { q: 'Melyik módszer a jobb?', a: 'A lavina-módszer ugyanannyi vagy kevesebb kamattal jár. A hógolyó-módszer gyorsabb sikerélményt ad. A legjobb módszer az, amelynél kitartasz, így ha a kamatkülönbség kicsi, a korai sikerek megérhetik.' },
    ],
    fields: {
      debts: 'Tartozásaid',
      name: 'Név',
      balance: 'Tartozás',
      rate: 'Kamatláb',
      minimum: 'Minimális részlet',
      samples: ['Hitelkártya', 'Autóhitel', 'Személyi kölcsön'],
      newName: '{n}. tartozás',
      add: 'Tartozás hozzáadása',
      remove: '{name} eltávolítása',
      extra: 'Havi többletbefizetés',
      extraHint: 'A minimális részleteken felül.',
    },
    out: {
      budget: 'Havonta összesen {amount}-ot fizetsz.',
      snowball: 'Hógolyó',
      snowballHint: 'Legkisebb tartozás először',
      avalanche: 'Lavina',
      avalancheHint: 'Legmagasabb kamat először',
      debtFree: 'Adósságmentes',
      time: 'Időtartam',
      interest: 'Összes kamat',
      first: 'Első kifizetett tartozás',
      order: 'Sorrend',
      saves: 'A lavina-módszerrel {amount} kamatot spórolsz meg.',
      sooner: 'A hógolyó-módszerrel {time} előnnyel fizeted ki az első tartozásodat.',
      same: 'Mindkét módszer ugyanabban a sorrendben fizeti ki ezeket a tartozásokat, így az eredmény is ugyanaz.',
      never: 'Ezek a befizetések nem fedezik a kamatot, így a tartozás tovább nő. Emeld a többletbefizetést vagy a minimális részleteket.',
      tooLong: 'Ezekkel a befizetésekkel több mint 50 évig tartana. Próbálj nagyobb többletbefizetést.',
      incomplete: 'Minden tartozáshoz add meg az összeget, a kamatlábat és a minimális részletet.',
    },
  },

  reading: {
    meta: {
      title: 'Olvasási kalkulátor: hány oldalt olvass naponta? | Haladás',
      description: 'Számold ki, hány oldalt kell naponta olvasnod, hogy elérd az olvasási célodat, legyen az évi 12, 24 vagy 52 könyv, és ez mennyi időt jelent naponta.',
    },
    name: 'Olvasási kalkulátor',
    card: 'Napi oldalszám a könyves célodhoz',
    h1: 'Olvasási kalkulátor',
    intro: 'Add meg, hány könyvet szeretnél elolvasni, és meddig. Látod, hány oldalt kell naponta olvasnod, ez mennyi idő, és milyen gyakran fejezel be egy könyvet.',
    templateCta: 'Számold ki a napi oldalszámodat az olvasási kalkulátorral',
    trackBody: 'Adj hozzá egy trackert ezekkel az értékekkel, és koppints a gyorsműveletre, valahányszor befejezel egy könyvet. A Haladás app megmutatja, előrébb jársz-e az olvasási célodban, vagy rá kell kapcsolnod.',
    howTitle: 'Így működik a kalkulátor',
    how: [
      'Megszorozza a hátralévő könyvek számát az átlagos oldalszámukkal, majd az oldalakat elosztja a céldátumig hátralévő napokkal. Egy év alatt 24 darab 300 oldalas könyv {n:7200} oldal, vagyis nagyjából napi 20 oldal.',
      'Az olvasási idő az olvasási sebességedből adódik. Óránként 40 oldal kényelmes tempó egy átlagos regénynél; mérd le tíz percig, hogy megtudd a sajátodat.',
    ],
    faq: [
      { q: 'Hány oldalt kell naponta olvasni évi 52 könyvhöz?', a: 'Nagyjából napi 43 oldalt, ha a könyveid átlagosan 300 oldalasak. Óránként 40 oldallal ez naponta valamivel több mint egy óra.' },
      { q: 'Hány könyvet olvashatok el egy év alatt?', a: 'Napi 20 oldallal egy év alatt nagyjából 24 darab 300 oldalas könyv jön össze. Napi tíz oldal nagyjából 12 könyv.' },
      { q: 'Számítanak a hangoskönyvek?', a: 'A te célod, te döntöd el. Sok olvasó beszámítja őket. Rögzítsd őket ugyanabban a trackerben, vagy adj hozzá egy másodikat a hallgatáshoz.' },
    ],
    fields: {
      books: 'Elolvasandó könyvek',
      pages: 'Oldalszám könyvenként',
      read: 'Eddig elolvasott könyvek',
      speed: 'Olvasási sebesség',
      speedHint: 'Oldal óránként.',
    },
    out: {
      label: 'Olvass naponta',
      sentence: 'Naponta {pages} kell ahhoz, hogy a hátralévő {books} meglegyen. Határidő: {due}',
      minutes: 'Napi olvasási idő',
      month: 'Könyvek havonta',
      everyBook: 'Egy könyvre jutó idő',
      done: 'A célod ({books}) már megvan. Jöhet egy nagyobb cél?',
    },
  },

  running: {
    meta: {
      title: 'Futókalkulátor: tervezd meg az éves futótávodat | Haladás',
      description: 'Alakítsd át az éves futócélodat, például {distance:1000} futást, heti és futásonkénti távvá, egy tervvel, amellyel biztonságosan növelheted a terhelést.',
    },
    name: 'Futócél-kalkulátor',
    card: 'Heti táv az éves futócélodhoz',
    h1: 'Futócél-kalkulátor',
    intro: 'Add meg a távolsági célodat, és hogy milyen gyakran futsz. Látod, mennyit kell futnod hetente és alkalmanként, és hogyan építheted fel.',
    templateCta: 'Tervezd meg a heti távodat a futócél-kalkulátorral',
    trackBody: 'Adj hozzá egy trackert ezekkel az értékekkel, és rögzíts minden futást egy gyorsművelettel. A Haladás app megmutatja a tempódat, és hogy időben célba érsz-e.',
    howTitle: 'Így működik a kalkulátor',
    how: [
      'Elosztja a hátralévő távot a céldátumig hátralévő hetek számával, majd a heti futásaid számával. Egy év alatt {distance:1000} nagyjából heti {distance:19.2}, vagyis heti három futásnál alkalmanként {distance:6.4}.',
      'Most kevesebbet futsz? Add meg a jelenlegi heti távodat, és kapsz egy felépítési tervet. Sok edző azt javasolja, hogy hetente legfeljebb kb. 10%-kal növeld a távot, ezért a terv ilyen ütemben épít, majd egyenletes heti távot tart, amellyel így is időben célba érsz.',
    ],
    faq: [
      { q: 'Mennyi hetente az évi {distance:1000}?', a: 'Nagyjából heti {distance:19.2} vagy napi {distance:2.7}. Heti három futás, egyenként kb. {distance:6.4}, elég hozzá.' },
      { q: 'Milyen gyorsan növeljem a heti távot?', a: 'Gyakori irányelv, hogy hetente legfeljebb kb. 10%-kal, és néhány hetente iktass be egy könnyebb hetet. Építkezz lassan, és figyelj a testedre.' },
      { q: 'Beleszámítanak a séták a futócélba?', a: 'A te célod, te döntöd el. A séták, túrák és futópados futások mind beleszámíthatnak. Előre döntsd el, mit veszel bele, és rögzítsd ugyanabban a trackerben.' },
    ],
    fields: {
      goal: 'Távolsági cél',
      done: 'Eddig lefutva',
      runs: 'Futások hetente',
      now: 'Jelenlegi heti távod',
      nowHint: 'Egy tervhez, amely fokozatosan felépít a célodig.',
    },
    out: {
      label: 'Fuss hetente',
      sentence: 'Heti {week} kell ahhoz, hogy {goal} meglegyen. Határidő: {due}',
      perRun: 'Futásonként',
      ramp: 'Most heti {now} futsz? Ha hetente kb. 10%-kal növeled, ekkorra éred el a heti {target} távot: {date} Ha utána ezt tartod, időben célba érsz.',
      rampTooShort: 'Ha a mostani heti {now} távot hetente 10%-kal növeled, nem érsz célba a határidőig ({due}). Próbálj későbbi dátumot vagy rövidebb távot.',
      already: 'Heti {now} futással már most eleget futsz ahhoz, hogy időben célba érj.',
      done: 'A célod ({goal}) már megvan. Jöhet egy nagyobb cél?',
    },
    tracker: { mile: 'Lefutott mérföldek', kilometer: 'Lefutott kilométerek' },
  },

  water: {
    meta: {
      title: 'Vízszükséglet-kalkulátor: mennyi vizet igyál naponta? | Haladás',
      description: 'Becsüld meg a testsúlyod és a mozgásod alapján, mennyi vizet igyál naponta, és ez hány pohár. Utána kövesd a vízivást a Haladás appban.',
    },
    name: 'Vízszükséglet-kalkulátor',
    card: 'Mennyi vizet igyál naponta',
    h1: 'Vízszükséglet-kalkulátor',
    intro: 'Add meg a testsúlyodat, és hogy mennyit mozogsz. Látod, nagyjából mennyi vizet érdemes naponta innod, és ez hány pohár.',
    templateCta: 'Találd meg a napi célodat a vízszükséglet-kalkulátorral',
    trackBody: 'Adj hozzá egy trackert ezekkel az értékekkel. Minden reggel újraindul, és egy gyorsművelettel vagy widgettel egyetlen koppintással rögzíthetsz minden poharat.',
    howTitle: 'Így működik a kalkulátor',
    how: [
      'Egy elterjedt ökölszabályból indul ki: testsúlykilogrammonként kb. 33 ml víz. Minden fél óra mozgáshoz további {volume:12|350} jön hozzá, meleg időben vagy erős izzadásnál pedig további {volume:17|500}.',
      'Összehasonlításképpen: az [amerikai Nemzeti Akadémiák](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) szerint a teljes vízszükséglet nőknél napi kb. {volume:91|2700}, férfiaknál {volume:125|3700}, és ennek kb. 80%-a italokból, a többi az ételekből származik.',
      'Ez egészséges felnőttekre vonatkozó becslés, nem orvosi tanács. A legtöbb embernek a szomjúság jó iránytű. Ha szív- vagy vesebetegséged van, illetve várandós vagy, vagy szoptatsz, kérdezd meg az orvosodat, mennyi a megfelelő számodra.',
    ],
    faq: [
      { q: 'Mennyi vizet igyak naponta?', a: 'Ez a testméretedtől, az aktivitásodtól és az időjárástól függ. Egy elterjedt becslés szerint testsúlykilogrammonként kb. 33 ml kell: egy {weight:160|70} testsúlyú embernek ez nagyjából {volume:80|2300}, mozgás esetén pedig több.' },
      { q: 'Beleszámít a kávé és a tea?', a: 'Igen. A víz, a tej, a tea és a kávé is beleszámít a szükséges folyadékba, ahogy az ételek, például a gyümölcsök, zöldségek és levesek víztartalma is.' },
      { q: 'Hogyan ihatok több vizet?', a: 'Tarts szem előtt egy palackot, igyál meg egy pohár vizet minden étkezéshez, és rögzíts minden poharat a Haladás appban. Ha látod, hány pohár van még hátra a napból, könnyebben nyúlsz a következőért.' },
    ],
    fields: {
      weight: 'Testsúlyod',
      exercise: 'Napi mozgás',
      exerciseHint: 'Percben.',
      hot: 'Meleg helyen élek, vagy sokat izzadok',
      glass: 'Pohárméret',
    },
    out: {
      label: 'Igyál naponta',
      sentence: 'Napi kb. {total} legyen a cél: {glasses}, egyenként {size}.',
      base: 'A testsúlyod alapján',
      exercise: 'A mozgás miatt',
      hot: 'A meleg miatt',
      glasses: 'Pohár naponta',
      note: 'Becslés egészséges felnőtteknek. Az ételből is jut víz, és a szomjúság jó iránytű.',
    },
  },

  weight: {
    meta: {
      title: 'Fogyáskalkulátor: mikor éred el a célsúlyodat? | Haladás',
      description: 'Számold ki, melyik napon éred el a célsúlyodat egyenletes tempóban. Add meg a testsúlyodat, a célodat és a heti tempót, majd kövesd nyomon a Haladás appban.',
    },
    name: 'Célsúly-kalkulátor',
    card: 'Melyik napon éred el a célsúlyodat',
    h1: 'Mikor érem el a célsúlyomat?',
    intro: 'Add meg a jelenlegi testsúlyodat, a célodat és egy heti tempót. Látod, melyik napon érsz célba, és beállíthatsz egy trackert a haladásod követéséhez.',
    templateCta: 'Számold ki a céldátumodat a célsúly-kalkulátorral',
    trackBody: 'Adj hozzá egy trackert ezekkel az értékekkel, és hetente egyszer rögzítsd a testsúlyodat. A Haladás app megmutatja, mennyit haladtál, és jó úton jársz-e a céldátum felé.',
    howTitle: 'Így működik a kalkulátor',
    how: [
      'Elosztja a leadni kívánt súlyt a heti tempóddal, így megkapja a hetek számát, majd ezeket a kezdőnaptól számolja. Heti {weight:1|0.5} tempóval {weight:20|10} leadása 20 hétig tart, ami kb. négy és fél hónap.',
      'A valódi haladás nem egyenes vonal. A testsúly napról napra ingadozik, ezért hetente egyszer, ugyanabban a napszakban mérd meg magad, és a trendet figyeld.',
      'Az egészségügyi szervezetek, például a brit NHS és az amerikai CDC heti kb. 0,5–1 kg leadását javasolják. Ez a kalkulátor nem orvosi tanács; beszélj az orvosoddal arról, milyen cél és tempó a megfelelő számodra.',
    ],
    faq: [
      { q: 'Mennyi ideig tart {weight:20|10} leadása?', a: 'Heti {weight:1|0.5} tempóval kb. 20 hét, vagyis négy és fél hónap. Heti {weight:2|1} tempóval kb. 10 hét.' },
      { q: 'Használhatom súlygyarapításhoz is?', a: 'Igen. Adj meg a jelenlegi testsúlyodnál magasabb célt, és a kalkulátor megmutatja, a heti tempóddal mikor éred el.' },
      { q: 'Miért nem csökken minden héten a testsúlyom?', a: 'A víz, a só és az étkezés napi ingadozásai egy-két hétig elfedhetik a haladásodat. Nézd a havi trendet; a Haladás app diagramja megmutatja, merre tartasz.' },
    ],
    fields: {
      current: 'Jelenlegi testsúly',
      goal: 'Célsúly',
      pace: 'Tempó',
      perWeek: 'Heti {amount}',
    },
    out: {
      label: 'Ekkor éred el a célodat',
      sentence: 'Heti {pace} tempóval ezen a napon éred el a célsúlyodat ({goal}): {date}',
      lose: 'Fogyás',
      gain: 'Gyarapodás',
      note: 'Az NHS és a CDC heti kb. 0,5–1 kg-ot javasol. Beszélj az orvosoddal arról, milyen cél a megfelelő számodra.',
      same: 'Már elérted a célsúlyodat.',
    },
  },

  labels: {
    kicker: 'Ingyenes kalkulátor',
    start: 'Kezdőnap',
    due: 'Céldátum',
    unit: 'Mértékegység',
    optional: '(nem kötelező)',
    resultTitle: 'A terved',
    trackTitle: 'Kövesd a Haladás appban',
    templateLink: 'Fogadalomsablon: {name}',
    moreTitle: 'További ingyenes kalkulátorok',
    faqTitle: 'Kérdések',
    noscript: 'Ehhez a kalkulátorhoz JavaScript szükséges. Kapcsold be a böngésződben, hogy lásd a tervedet.',
    per: { month: 'Havonta', week: 'Hetente', day: 'Naponta' },
    timeLeft: 'Hátralévő idő',
    dateOrder: 'Olyan céldátumot válassz, amely a kezdőnap után van.',
    number: 'Adj meg nullánál nagyobb számot.',
    counts: {
      pages: { one: '{n} oldal', other: '{n} oldal' },
      books: { one: '{n} könyv', other: '{n} könyv' },
      glasses: { one: '{n} pohár', other: '{n} pohár' },
    },
  },
};

export default content;
