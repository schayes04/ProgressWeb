// Hungarian copy. Voice: informal "te", as in Apple's Hungarian marketing
// (apple.com/hu). The app's name, terms and labels follow its Hungarian
// translation and glossary: Haladás, in running text „a Haladás app” (a Haladás
// appban, a Haladás appot, a Haladás appal), since "haladás" is also the plain
// word; tracker (trackert, trackerek, trackereid), célérték, határidő, újraindul
// (reset; never nullázás), gyorsműveletek, Súgóközpont. Its own buttons and
// screens are quoted as the app shows them (a „Haladás” lap, „Beállítások”,
// „Trackerek exportálása”, „Visszaállítás”), while iOS and macOS labels follow
// Apple's Hungarian support articles (főképernyő, zárolási képernyő, Szerkesztés,
// Widget hozzáadása, Beállítások, Mentve az iCloudba, Előfizetések, Parancsok,
// Családi megosztás). Search terms: célkövető, szokáskövető, megtakarítás,
// adósságtörlesztés, olvasási cél, újévi fogadalmak.

import type { SiteContent } from './types';
import resolutions from './resolutions/hu';
import calculators from './calculators/hu';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Haladás: cél- és szokáskövető app iPhone-ra és Macre',
      description: 'Kövesd a megtakarítást, a törlesztést, az olvasást, az edzéseket és a szokásaidat. Adj határidőt a célnak, és a Haladás app megmutatja, mennyit haladj naponta.',
    },
    heroBefore: 'A célkövető, amely megmutatja, ',
    heroAccent: 'melyik napon érsz célba',
    heroAfter: '',
    intro: 'Érd el az idei céljaidat. A Haladás app mindent követ, ami megszámolható, a megtakarításoktól és a könyvektől a kilométereken át az edzésekig, és egy pillantással megmutatja, mennyit haladtál.',
    heroChips: { savings: 'Megtakarítás', debt: 'Adósságtörlesztés', reading: 'Olvasás', running: 'Futás', water: 'Víz', weight: 'Testsúly', habits: 'Szokások' },
    forecastKicker: 'Előrejelzések és határidők',
    forecastTitle: 'Minden nap tudod, jó úton jársz-e',
    forecastBody: 'Adj határidőt egy célnak, és a Haladás app kiszámolja, mennyit kell naponta haladnod. Rögzítsd menet közben, amit elvégeztél, és látod, hogy előrébb jársz-e vagy le vagy maradva, és mikor érsz célba.',
    forecastPoints: [
      { title: 'Előrejelzések a céljaidhoz', body: 'Látod a tempódat, azt, hogy előrébb jársz-e vagy le vagy maradva, és hogy melyik napon éred el a célértéket.' },
      { title: 'Határidők és napi tempó', body: 'Pontosan tudod, mennyit kell ma elvégezned, hogy időben végezz.' },
    ],
    trackTitle: 'Kövess bármit, ami megszámolható',
    trackIntro: 'Pénz, idő, távolság, testsúly, könyvek, oldalak, pohár víz, lépések vagy egy saját mértékegység. Ha meg tudod számolni, a Haladás app követni tudja.',
    trackItems: [
      { title: 'Megtakarítás', body: 'Gyűjts vésztartalékot, vagy spórolj egy utazásra' },
      { title: 'Adósságtörlesztés', body: 'Fizesd ki a hitelkártyádat egy általad választott napig' },
      { title: 'Olvasás', body: 'Olvass el 24 könyvet idén, vagy napi 20 oldalt' },
      { title: 'Futás és edzés', body: 'Fuss le 800 kilométert, vagy menj el hetente háromszor edzeni' },
      { title: 'Víz', body: 'Igyál napi 8 pohár vizet, minden reggel tiszta lappal' },
      { title: 'Testsúly', body: 'Adj le 7 kilót egyenletes tempóban' },
      { title: 'Szokások és gyakorlás', body: 'Gitározz, vagy gyakorolj egy nyelvet heti néhány órában' },
      { title: 'Bármi más', body: 'Strigulázz, vagy számold az eladásokat, a feliratkozókat vagy a tanulással töltött órákat' },
    ],
    widgetsKicker: 'Widgetek és gyorsműveletek',
    widgetsTitle: 'Rögzítsd a haladást egyetlen koppintással',
    widgetsBody: 'Tedd ki a trackereidet a főképernyőre vagy a zárolási képernyőre, és frissítsd őket közvetlenül a widgetből. Az appban a gyorsműveletek egyetlen koppintással hozzáadnak, levonnak vagy teljesítettnek jelölnek.',
    widgetsPoints: [
      'Widgetek a főképernyőre, a zárolási képernyőre és a Mac asztalára',
      'Minden trackeren két gyorsművelet, például +1 könyv vagy +10 000 Ft',
      'A Sirivel és a Parancsokkal az app megnyitása nélkül frissítheted a trackereket',
    ],
    moreTitle: 'Minden más, amire szükséged van',
    more: [
      { title: 'Ismétlődő célok', body: 'Napi, heti, havi, negyedéves vagy éves célok, amelyek maguktól újraindulnak.' },
      { title: 'Trendek és előzmények', body: 'Diagramok minden bejegyzésről nap, hét, hónap, év vagy a teljes időszak szerint.' },
      { title: 'Megfelelő mértékegységek', body: 'Pénznemek, idő, testsúly, távolság, könyvek, oldalak, poharak, lépések vagy saját egységek.' },
      { title: 'Emlékeztetők', body: 'Egy kis noszogatás, hogy rögzítsd a haladásodat azokon a napokon, amelyek neked megfelelnek.' },
      { title: 'Tedd a sajátoddá', body: 'Kategóriák, színek, témák és appikonok.' },
      { title: 'iPhone, iPad és Mac', body: 'A trackereid az iCloudnak köszönhetően minden eszközödön szinkronban maradnak.' },
    ],
    faqTitle: 'Kérdések',
    faq: [
      { q: 'Mit követhetek a Haladás appban?', a: 'Bármit, ami megszámolható: megtakarított vagy visszafizetett pénzt, elolvasott könyveket vagy oldalakat, lefutott kilométereket, edzéseket, pohár vizet, testsúlyt, gyakorlással töltött órákat vagy egy saját elnevezésű mértékegységet. Minden trackernek van aktuális értéke és célértéke, és kaphat határidőt, vagy újraindulhat naponta, hetente, havonta, negyedévente vagy évente.' },
      { q: 'Hogyan működnek az előrejelzések?', a: 'A Haladás app a rögzített bejegyzéseidből kiszámolja, milyen tempóban haladtál az utóbbi időben. Ebből megmutatja, hogy előrébb jársz-e vagy le vagy maradva, és melyik napon éred el a célértéket, ha így folytatod. Ha határidőt adsz a célnak, azt is látod, mennyit kell naponta haladnod, hogy időben végezz.' },
      { q: 'Működik a Haladás app iPaden és Macen?', a: 'Igen. A Haladás app iOS 17 vagy újabb rendszerű iPhone-on és iPaden, valamint macOS 14 Sonoma vagy újabb rendszerű Macen fut, és a trackereid az iCloudon keresztül szinkronizálódnak az eszközeid között.' },
      { q: 'Milyen nyelveken érhető el a Haladás app?', a: '33 nyelven: magyar, angol, arab, cseh, dán, filippínó, finn, francia, görög, héber, hindi, holland, indonéz, japán, katalán, kínai (egyszerűsített és hagyományos), koreai, lengyel, maláj, német, norvég, olasz, orosz, portugál, román, spanyol, svéd, szlovák, thai, török, ukrán és vietnami.' },
    ],
    ctaTitle: 'Kezdd el követni a céljaidat',
    ctaBody: 'A Haladás app iPhone-ra, iPadre és Macre.',
  },

  features: {
    meta: {
      title: 'Funkciók: előrejelzések, widgetek és még több | Haladás',
      description: 'Előrejelzések, határidők napi tempóval, trenddiagramok, widgetek, gyorsműveletek, emlékeztetők és iCloud-szinkronizálás: minden, amit a Haladás app tud.',
    },
    h1: 'Minden, amit a Haladás app tud',
    intro: 'A Haladás app bármit követ, ami megszámolható, és megmutatja, mennyit haladtál. Itt minden funkciót megtalálsz, az előrejelzésektől a widgetekig.',
    sections: [
      {
        title: 'Előrejelzések a céljaidhoz',
        body: 'A Haladás app a rögzített bejegyzéseidből kiszámolja a tempódat, majd megmutatja, hogy előrébb jársz-e vagy le vagy maradva, és melyik napon éred el a célértéket.',
        points: ['Az utóbbi idők tempója naponta vagy hetente', 'Hány nap az előnyöd vagy a lemaradásod', 'Várható befejezési nap, amely minden rögzítéssel frissül'],
        screen: 'forecast',
      },
      {
        title: 'Határidők és napi tempó',
        body: 'Adj határidőt egy célnak, és a Haladás app pontosan megmutatja, mennyit kell naponta haladnod, hogy időben végezz.',
        points: ['Kezdőnap és határidő bármelyik célhoz', 'A napi tempó közvetlenül a trackerek listáján', 'Ha módosítod a határidőt, a tempó is frissül'],
        screen: 'due-date',
      },
      {
        title: 'Trendek és előzmények',
        body: 'A tracker oldalán egy helyen látod a haladásodat, a trendjeidet és minden bejegyzést.',
        points: ['Diagramok nap, hét, hónap, év vagy a teljes időszak szerint', 'Minden bejegyzés a jegyzetével együtt, szerkeszthetően', 'Az újraindulások jelölve a diagramon'],
        screen: 'debt',
      },
      {
        title: 'Gyorsműveletek',
        body: 'Minden trackeren két gyorsművelet van, amelyek egyetlen koppintással hozzáadnak, levonnak vagy teljesítettnek jelölnek, így a rögzítés csak pár másodperc.',
        points: ['Adj hozzá vagy vonj le egy beállított mennyiséget, vagy írj be egyedit', 'Jelölj teljesítettnek egy célt egyetlen koppintással', 'iPhone-on és iPaden tartsd megérintve a trackert, Macen kattints rá a jobb gombbal'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgetek',
        body: 'Lásd a trackereidet a főképernyőn, a zárolási képernyőn és a Mac asztalán, és rögzítsd a haladást közvetlenül a widgetből.',
        points: ['Folyamatjelző sávok vagy diagramok egy vagy több trackerhez', 'Gyorsműveletek közvetlenül a widgetben', 'Zárolási képernyős widgetek, amelyek egy pillantással megmutatják, hol tartasz'],
        screen: 'widgets',
      },
      {
        title: 'Ismétlődő célok',
        body: 'Ismétlődő céloknál a tracker magától újraindul, és minden korábbi időszakot megőriz az előzményekben.',
        points: ['Újraindulás naponta, hetente, havonta, negyedévente vagy évente', 'Te választod ki, melyik nappal kezdődik a heted vagy a hónapod', 'A korábbi időszakok megmaradnak az előzményekben'],
        screen: 'habits',
      },
    ],
    moreTitle: 'És ez még nem minden',
    more: [
      { title: 'Megfelelő mértékegységek', body: 'Pénznemek, idő, testsúly, távolság, könyvek, oldalak, poharak, lépések vagy egy saját elnevezésű mértékegység.' },
      { title: 'Emlékeztetők', body: 'Egy kis noszogatás, hogy rögzítsd a haladásodat minden nap, minden héten vagy azokon a napokon, amelyek neked megfelelnek.' },
      { title: 'Siri és Parancsok', body: 'Növeld, csökkentsd vagy állítsd be egy tracker értékét, vagy nézd meg, hol tart, az app megnyitása nélkül.' },
      { title: 'Kategóriák és archívum', body: 'Rendezd kategóriákba a trackereidet, és archiváld azokat, amelyeket már teljesítettél.' },
      { title: 'Tedd a sajátoddá', body: 'Válassz színeket minden trackerhez, világos vagy sötét témát és appikont.' },
      { title: 'iPhone, iPad és Mac', body: 'A trackereid az iCloudnak köszönhetően minden eszközödön szinkronban maradnak.' },
      { title: 'Oszd meg a haladásodat', body: 'Bármelyik tracker állását megoszthatod kártyaként, ha szeretnéd, diagrammal együtt.' },
      { title: 'Importálás és exportálás', body: 'Mentsd fájlba a trackereidet, és töltsd vissza őket bármelyik eszközön.' },
    ],
  },

  support: {
    meta: {
      title: 'A Haladás app súgóközpontja: célok, widgetek, szinkronizálás',
      description: 'Válaszok a Haladás app gyakori kérdéseire: trackerek hozzáadása, határidők és előrejelzések, widgetek, iCloud-szinkronizálás, vásárlások és kapcsolatfelvétel.',
    },
    h1: 'Súgóközpont',
    intro: 'Válaszok a Haladás appról leggyakrabban feltett kérdésekre. Ha a tiéd nincs köztük, írj nekünk, és néhány napon belül válaszolunk.',
    jumpTo: 'Ugrás a témához',
    sections: [
      {
        id: 'getting-started',
        title: 'Első lépések',
        faq: [
          { q: 'Hogyan adhatok hozzá trackert?', a: 'Koppints a + gombra a „Haladás” lapon. Adj a trackernek nevet, mértékegységet, aktuális értéket és célértéket. Hozzáadhatsz határidőt, újraindulási ütemezést, gyorsműveleteket, kategóriát és színeket is.' },
          { q: 'Hogyan rögzíthetem a haladásomat?', a: 'Koppints egy trackerre a megnyitásához, és adj hozzá egy bejegyzést, amely növeli, csökkenti vagy beállítja az értékét. Gyorsabban megy, ha megérinted és megérintve tartod a trackert (Macen a jobb gombbal kattintasz rá), és a gyorsműveleteit használod, vagy ha widgetet használsz.' },
          { q: 'Számolhat egy cél visszafelé is?', a: 'Igen. Állítsd a célértéket a kezdőérték alá, ahogy például a leadandó testsúlynál vagy a még visszafizetendő adósságnál tennéd, és a Haladás app a csökkenést követi.' },
          { q: 'Hogyan rendezhetem kategóriákba a trackereket?', a: 'Szerkessz egy trackert, és válassz kategóriát, vagy hozz létre kategóriákat az app „Beállítások” részében. Hogy rendben maradjon a lista, archiváld a teljesített trackereket; az archívumban az előzményeikkel együtt megmaradnak.' },
          { q: 'Milyen eszközökön fut a Haladás app?', a: 'iOS 17 vagy újabb rendszerű iPhone-on és iPaden, valamint macOS 14 Sonoma vagy újabb rendszerű Macen.' },
        ],
      },
      {
        id: 'goals',
        title: 'Célok, határidők és előrejelzések',
        faq: [
          { q: 'Hogyan állíthatok be határidőt?', a: 'Szerkeszd a trackert, és az „Időkeret” sorban adj meg kezdőnapot („Kezdés”) és határidőt („Határidő”). A Haladás app ezután megmutatja, mennyit kell naponta haladnod, hogy időben végezz.' },
          { q: 'Hogyan számolja ki a Haladás app a napi tempót?', a: 'A Haladás app elosztja a célértékig hátralévő mennyiséget a határidőig hátralévő napok számával. Ismétlődő célnál a következő újraindulásig hátralévő napokkal számol.' },
          { q: 'Miért nem látok még előrejelzést?', a: 'Az előrejelzéshez célérték és legalább három különböző napon rögzített bejegyzés kell, hogy a Haladás app ki tudja számolni a tempódat. Rögzíts tovább, és az előrejelzés megjelenik a tracker oldalán.' },
          { q: 'Mi történik, amikor egy tracker újraindul?', a: 'Az újraindulás napján a tracker visszaáll a kezdőértékére, és új időszakot kezd. A korábbi időszakok megmaradnak az előzményekben, így láthatod, hogyan alakultak.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgetek és Parancsok',
        faq: [
          { q: 'Hogyan adhatok hozzá Haladás-widgetet?', a: 'Tartsd megérintve a főképernyő egy üres területét, koppints a Szerkesztés, majd a Widget hozzáadása elemre, és válaszd a Haladás appot. A trackerek kiválasztásához tartsd megérintve a widgetet, és válaszd a Widget szerkesztése lehetőséget. Az Apple leírja a lépéseket az [iPhone főképernyőjéhez és zárolási képernyőjéhez](https://support.apple.com/hu-hu/118610), valamint a [Mac asztalához](https://support.apple.com/hu-hu/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'A Haladás app nem szerepel a widgetek listájában', a: 'Telepítés után nyisd meg legalább egyszer a Haladás appot, majd indítsd újra az eszközt.' },
          { q: 'Nem frissül a widgetem', a: 'Indítsd újra az eszközt, és győződj meg róla, hogy a Haladás app és az iOS, iPadOS vagy macOS legújabb verziója van telepítve.' },
          { q: 'Frissíthetek trackert a Sirivel?', a: 'Igen. A Haladás app műveleteket ad a Parancsok apphoz, amelyekkel növelheted, csökkentheted vagy beállíthatod egy tracker értékét, és megnézheted, hol tart. Futtasd őket a Sirivel, a főképernyőről vagy a saját parancsaidban.' },
        ],
      },
      {
        id: 'sync',
        title: 'Szinkronizálás és adataid',
        faq: [
          { q: 'Nem szinkronizálódnak a trackereim az eszközeim között', a: 'Minden eszközön ellenőrizd, hogy ugyanazzal az Apple-fiókkal vagy-e bejelentkezve, és hogy a Haladás app be van-e kapcsolva itt: Beállítások > [a neved] > iCloud > Mentve az iCloudba (Macen: Rendszerbeállítások > [a neved] > iCloud). Nézd meg, van-e elég iCloud-tárhelyed, frissítsd a Haladás appot és a rendszert, majd indítsd újra az eszközeidet.' },
          { q: 'Készíthetek biztonsági mentést a trackereimről?', a: 'Igen. Az app „Beállítások” részében válaszd a „Trackerek exportálása” lehetőséget, ha fájlba szeretnéd menteni őket, és a „Trackerek importálása” lehetőséget, ha bármelyik eszközön vissza szeretnéd tölteni őket.' },
          { q: 'Hogyan törölhetem az összes adatomat?', a: 'Az app „Beállítások” részében válaszd az „Összes adat törlése” lehetőséget. Ez minden trackert és bejegyzést töröl, és nem vonható vissza, ezért előbb exportálj biztonsági mentést, ha később még szükséged lehet rájuk.' },
          { q: 'Gyűjt adatokat rólam a Haladás app?', a: 'A Haladás app semmilyen személyazonosításra alkalmas adatot nem gyűjt. A trackereid a saját iCloud-fiókodon keresztül szinkronizálódnak. A részletekért olvasd el az [adatvédelmi irányelveket](/policies/) (angolul).' },
        ],
      },
      {
        id: 'purchases',
        title: 'Vásárlások',
        faq: [
          { q: 'Hogyan állíthatom vissza a vásárlásomat?', a: 'Az app „Beállítások” részében nyisd meg a „Haladás Premium” elemet, és koppints a „Visszaállítás” gombra. Ügyelj rá, hogy ugyanazzal az Apple-fiókkal legyél bejelentkezve az App Store-ba, amellyel a vásárlás történt.' },
          { q: 'Hogyan mondhatom le az előfizetésemet?', a: 'Az előfizetéseket az Apple kezeli. iPhone-on vagy iPaden nyisd meg a Beállításokat, koppints a nevedre, majd az Előfizetések elemre. Legalább 24 órával a megújulás előtt mondd le, hogy elkerüld a következő terhelést.' },
          { q: 'Működik a Családi megosztás?', a: 'Igen. A Családi megosztás minden vásárlásra és előfizetésre érvényes.' },
          { q: 'Hogyan kaphatok visszatérítést?', a: 'Visszatérítést csak az Apple adhat, a [reportaproblem.apple.com](https://reportaproblem.apple.com/) oldalon. Ha valami nem működik, előbb írj nekünk, és mindent megteszünk, hogy rendbe hozzuk.' },
        ],
      },
    ],
    contactTitle: 'Még mindig segítség kell?',
    contactBody: 'Kérdéseidet, hibajelentéseidet és ötleteidet a support@shayesapps.com címre küldheted. Minden üzenetet elolvasunk, és néhány napon belül válaszolunk.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Vésztartalék',
    debt: 'Hitelkártya-törlesztés',
    books: 'Elolvasott könyvek',
    distance: 'Lefutott kilométerek',
    water: 'Víz',
    weight: 'Testsúly',
    practice: 'Angolgyakorlás',
    booksProgress: '{value} / {target} könyv',
    glassesProgress: '{value} / {target} pohár',
    minutesProgress: '{value} / {target} perc',
    perDay: '{amount}/nap',
    onTrack: 'Jó úton halad',
    daysAhead: '14 napos előny',
    due: 'Határidő: {date}',
    paceByDue: 'A határidőig ({date}) {pace} kell a cél eléréséhez.',
    finishAtPace: 'Ha tartja ezt a tempót ({pace}), {date} napján ér célba.',
    recentPace: 'Legutóbbi tempó',
    scopes: ['Nap', 'Hét', 'Hónap', 'Év', 'Összes'],
    listLabel: 'Mintatrackerek a Haladás appban',
  },

  screenAlt: {
    list: 'A Haladás app trackerlistája megtakarítási, olvasási, futási és testsúlycélokkal',
    forecast: 'Megtakarítási cél a Haladás appban az előrejelzéssel és a várható befejezési nappal',
    'due-date': 'Olvasási cél határidővel és az időben befejezéshez szükséges tempóval',
    debt: 'Adósságtörlesztési tracker trenddiagrammal és előzményekkel',
    'quick-actions': 'Egy tracker gyorsműveletei a Haladás appban',
    widgets: 'Haladás-widgetek az iPhone főképernyőjén',
    habits: 'Napi vízivási tracker, amely minden nap újraindul',
  },

  labels: {
    readMore: 'Összes funkció',
    lastUpdated: 'Utolsó frissítés',
    version: 'Verzió',
  },
};

export default content;
