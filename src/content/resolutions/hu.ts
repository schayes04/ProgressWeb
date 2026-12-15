// Újévi fogadalmak, Hungarian. Voice: informal "te". The app's name (Haladás,
// in running text „a Haladás app”), its terms (tracker, célérték, határidő,
// újraindul) and the Add Tracker card follow the app's Hungarian strings; units
// named in the copy („Könyvek”, „Oldalak”, „Poharak”, „Edzések”) and „Érték
// frissítése” are written as the app shows them.
// Grammar around tokens: {year} never takes a case ending (its vowel harmony
// changes from year to year), so it stands before "végéig" or "során". Dates
// come out as "december 31." with the ordinal dot, so they stand before
// postpositions ("előtt", "határidővel") or at the end of a sentence. Money is
// always in forints here, so it may take a hyphenated ending ("Ft-ot").
// Search terms: újévi fogadalmak, újévi fogadalom betartása, spórolás,
// 52 hetes kihívás, olvasási cél, fogyás, szokáskövető.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Újévi fogadalmak {year}: kövesd és tartsd be őket | Haladás',
      description: 'Újévi fogadalmak {year}: legyenek belőlük látható célok célértékkel, határidővel és tempóval. Sablonok spóroláshoz, olvasáshoz, futáshoz és még sok máshoz.',
    },
    name: 'Újévi fogadalmak',
    h1: 'Kövesd az újévi fogadalmaidat, és tartsd be őket egész évben',
    intro: 'Adj minden fogadalomnak egy számot és egy dátumot. A Haladás app megmutatja, mennyit haladtál, mennyit kell naponta elvégezned, és hogy célba érsz-e az év végéig ({date:12-31}).',
    whyTitle: 'Miért halványulnak el a fogadalmak, és hogyan segít a követés',
    whyBody: 'A legtöbb fogadalom nem egyetlen döntéssel ér véget. Lassan halványul el, egy-egy kihagyott nappal, mert semmi sem mutatja, hogy lemaradtál, amíg már túl későnek nem tűnik behozni. A követés minden nap a szemed előtt tartja a haladásodat.',
    benefits: [
      { title: 'Szám, nem vágyálom', body: 'A „többet olvasok” helyett a cél: 24 könyv {date:12-31} előtt. Egy világos célérték pontosan megmutatja, mikor vagy kész.' },
      { title: 'A mai tempó', body: 'A Haladás app kiszámolja, mennyit kell naponta haladnod, hogy időben végezz, és minden rögzítéskor frissíti.' },
      { title: 'Mindig szem előtt', body: 'A főképernyőn és a zárolási képernyőn lévő widgetek ott tartják a fogadalmaidat, ahol minden nap látod őket.' },
    ],
    templatesTitle: 'Fogadalomsablonok',
    templatesIntro: 'Kezdj egy kész céllal: megkapod a Haladás appba beírandó értékeket, és azt is, mit kíván a cél havonta, hetente és naponta.',
    stepsTitle: 'Állítsd be a fogadalmaidat három lépésben',
    steps: [
      { title: 'Válassz egy–három fogadalmat', body: 'Kevesebb cél több figyelmet kap. Kezdd azokkal, amelyek idén a legfontosabbak neked.' },
      { title: 'Adj hozzá mindegyikhez egy trackert', body: 'Adj neki célértéket és határidőt (például {date:12-31}), vagy állíts be napi vagy heti célt, amely magától újraindul.' },
      { title: 'Rögzíts menet közben', body: 'Koppints egy gyorsműveletre vagy egy widgetre, valahányszor haladsz, és hetente egyszer nézd meg a tempódat.' },
    ],
    guideKicker: 'Útmutató',
    guideTitle: 'Így tartsd be az újévi fogadalmaidat',
    guideBody: 'Nyolc kutatásokkal alátámasztott szokás, amely segít, hogy a fogadalmak január után is kitartsanak.',
    guideLink: 'Olvasd el az útmutatót',
    faqTitle: 'Kérdések',
    faq: [
      { q: 'Hogyan követhetem az újévi fogadalmaimat?', a: 'Adj hozzá a Haladás appban egy trackert minden fogadalomhoz. Adj neki célértéket – például 24 könyv vagy {money:5000} –, és egy határidőt az év végén. Rögzítsd, amit elvégeztél, és a Haladás app megmutatja, hol tartasz, és mennyit kell még naponta elvégezned.' },
      { q: 'Milyen a jó újévi fogadalom?', a: 'Olyan, amit mérni lehet. A „többet spórolok” helyett válassz egy összeget és egy dátumot. Egy nagy, fogadalmakról szóló kutatás azt is kimutatta, hogy azok a célok, amelyekkel valamit elkezdünk, jobban működnek, mint azok, amelyekkel valamit abbahagynánk, így a „minden nap sétálok egyet” jobb, mint a „nem ülök annyit”.' },
      { q: 'Mi van, ha lemaradok?', a: 'Folytasd. A napi tempód minden rögzítéskor frissül, így mindig tudod, mi kell a felzárkózáshoz. Ha a cél már nem illik az évedhez, módosítsd, vagy tedd későbbre a határidőt. Egy kisebb, teljesített cél többet ér egy nagynál, amelyet feladsz.' },
      { q: 'Követhetek olyan fogadalmat, amely naponta vagy hetente ismétlődik?', a: 'Igen. Állítsd be, hogy a tracker naponta, hetente vagy havonta újrainduljon, például napi 8 pohár vízhez vagy heti 3 edzéshez. Magától kezd elölről, és minden korábbi időszakot megőriz az előzményeiben.' },
      { q: 'Csak {date:01-01} lehet a kezdőnap?', a: 'Nem. Egy tracker bármelyik napon indulhat, és a tempóját a hátralévő napokból számolja. Január közepén vagy akár márciusban kezdeni ugyanúgy működik.' },
    ],
    ctaTitle: 'Újévi fogadalmak {year}: vágj bele most',
    ctaBody: 'A Haladás app iPhone-ra, iPadre és Macre.',
  },

  guide: {
    meta: {
      title: 'Újévi fogadalmak betartása {year}: 8 tipp | Haladás',
      description: 'Nyolc kutatásokkal igazolt módszer, hogy az újévi fogadalmaid január után is kitartsanak: mérhető célok, megtervezett tempó, követés és újrakezdés botlás után.',
    },
    name: 'Így tartsd be',
    h1: 'Így tartsd be az újévi fogadalmaidat',
    intro: 'Egy nagy kutatásban az újévi fogadalmat tevők 55%-a mondta, hogy egy évvel később is tartotta magát hozzá. Ez a nyolc szokás segít, hogy te is közéjük tartozz.',
    sections: [
      {
        title: 'Tegyél kevesebb fogadalmat',
        body: ['Minden fogadalom ugyanazért az időért és akaraterőért verseng. Válaszd ki azt az egy–hármat, amelyik idén a legfontosabb, és szenteld nekik a teljes figyelmedet. Később újakat is felvehetsz, ha az elsők már szokássá váltak.'],
      },
      {
        title: 'Kezdj el valamit ahelyett, hogy abbahagynál valamit',
        body: ['Egy több mint 1000 fős kutatásban azok, akiknek a fogadalma valaminek az elkezdéséről szólt, egy év után nagyobb arányban jártak sikerrel, mint azok, akik valamivel fel akartak hagyni: 59% a 47%-kal szemben ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). A „minden nap sétálok egyet” jobban működik, mint a „nem ülök annyit”.'],
      },
      {
        title: 'Legyen belőle szám és dátum',
        body: ['A „formába hozom magam” csak vágy. A „150 edzés {date:12-31} előtt” olyan cél, amelyet ellenőrizni tudsz. A célérték megmutatja, mikor vagy kész, a dátum pedig azt, milyen gyorsan kell haladnod.'],
      },
      {
        title: 'Számold ki a tempót',
        body: ['Oszd el a célt a rendelkezésedre álló hetek vagy napok számával. Ha egy év alatt {money:5000} a cél, az nagyjából heti {money:96}, a 24 könyv pedig napi kb. 20 oldal. Egy napi vagy heti célt sokkal könnyebb követni, mint egy éveset. A Haladás app elvégzi helyetted a számolást, és minden rögzítéskor frissíti.'],
      },
      {
        title: 'Kövesd a haladásodat',
        body: ['Egy 138 kutatást áttekintő elemzés szerint azok, akik figyelték a haladásukat, nagyobb eséllyel érték el a céljaikat, és a hatás erősebb volt, ha le is írták vagy megosztották másokkal ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Rögzítsd a haladást rögtön, amikor elérted, amíg friss.'],
      },
      {
        title: 'Tervezd meg, mikor és hol',
        body: ['Döntsd el pontosan, mikor cselekszel: „Vacsora után 20 percet olvasok.” Egy 94 kutatást áttekintő elemzés szerint az ilyen „ha–akkor” tervek közepes vagy erős hatással vannak a célok elérésére ([Gollwitzer és Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Egy emlékeztető ugyanarra az időpontra szintén segít.'],
      },
      {
        title: 'Tartsd szem előtt',
        body: ['Távol a szemtől, távol a szívtől. Tedd a trackereidet egy widgetbe a főképernyőn vagy a zárolási képernyőn, hogy minden alkalommal lásd, hol tartasz, amikor kézbe veszed a telefonodat.'],
      },
      {
        title: 'Számíts a botlásokra, és tervezd meg a visszatérést',
        body: ['Mindenki kihagy néha egy napot. Az számít, mit teszel utána: próbálj soha nem kihagyni kétszer egymás után. Ha lemaradsz, a tempód pontosan megmutatja, mi kell a felzárkózáshoz. Ha pedig a cél már nem illik az életedhez, inkább módosítsd a célértéket vagy a dátumot, mint hogy feladd.'],
      },
    ],
    templatesTitle: 'Kezdj egy sablonnal',
  },

  templates: {
    savings: {
      meta: {
        title: 'Megtakarítási cél: {money:5000} {year} végéig | Haladás',
        description: 'Spórolási sablon: {money:5000} megtakarítás {year} végéig, ez kb. heti {money:96}. Nézd meg a tervet, állítsd be a Haladás appban, és figyeld, ahogy gyarapszik.',
      },
      name: 'Spórolás',
      card: '{money:5000} megtakarítás az év végéig',
      h1: 'Spórolj össze {money:5000}-ot {year} végéig',
      intro: 'A megtakarítási cél az egyik legkönnyebben követhető fogadalom, hiszen minden befizetés egy szám. Így állíthatod be, és ennyit kíván havonta, hetente és naponta.',
      setup: 'Adj hozzá egy trackert a saját pénznemedben, {money:5000} célértékkel és {date:12-31} határidővel. A Haladás app ezután megmutatja, mennyit kell naponta félretenned, két gyorsművelet pedig egyetlen koppintással rögzít egy befizetést.',
      pace: [
        { label: 'Havonta', value: '{money:417}' },
        { label: 'Hetente', value: '{money:96}' },
        { label: 'Naponta', value: '{money:14}' },
      ],
      paceNote: 'Nem {date:01-01} a kezdőnapod? A Haladás app a hátralévő napokból számolja ki a tempót.',
      tips: [
        { title: 'Először magadnak fizess', body: 'Állíts be fizetésnapra automatikus átutalást a megtakarítási számládra, és még aznap rögzítsd a Haladás appban.' },
        { title: 'Rögzítsd a kis győzelmeket is', body: 'Az a pénz is számít, amit egy elmaradt impulzusvásárláson spóroltál. Tedd át a megtakarításba, és rögzítsd.' },
        { title: 'Nevezd el a célja szerint', body: 'Nevezd el a trackert arról, amire gyűjtesz, például Vésztartalék vagy Nyári utazás. Egy célt, amelynek értelme van, könnyebb kitartóan követni.' },
      ],
      variant: { title: 'Próbáld ki az 52 hetes kihívást', body: 'Az első héten tegyél félre {money:1}-ot, a másodikon {money:2}-ot, és így tovább, egészen az 52. heti {money:52}-ig. A célérték legyen a végösszeg, {money:1378}, és minden héten rögzítsd az aktuális heti összeget, amikor félreteszed.' },
    },
    debt: {
      meta: {
        title: 'Adósságtörlesztés: {money:6000} {year} végéig | Haladás',
        description: 'Törlesztési sablon: {money:6000} adósság visszafizetése {year} végéig, havi {money:500} részletekben. Rögzíts minden befizetést, és lásd, mikor leszel adósságmentes.',
      },
      name: 'Adósság törlesztése',
      card: '{money:6000} adósság visszafizetése egy év alatt',
      h1: 'Fizess vissza {money:6000} adósságot {year} végéig',
      intro: 'Kevés dolog motivál jobban, mint látni, ahogy egy tartozás zsugorodik. Kövesd, mennyit fizettél már vissza, és minden befizetés előrébb visz.',
      setup: 'Adj hozzá egy trackert, amely {money:0} kezdőértékről számol felfelé a visszafizetendő összegig, {date:12-31} határidővel, és rögzíts minden befizetést, amikor teljesíted. Inkább azt néznéd, ahogy a tartozás csökken? Állítsd a kezdőértéket a tartozásod összegére, a célértéket pedig {money:0}-ra.',
      pace: [
        { label: 'Havonta', value: '{money:500}' },
        { label: 'Hetente', value: '{money:115}' },
        { label: 'Naponta', value: '{money:16}' },
      ],
      paceNote: 'Többet fizetsz a minimumnál? Rögzítsd a többletet is, és nézd, ahogy közelebb kerül a befejezés napja.',
      tips: [
        { title: 'Válassz módszert', body: 'Fizesd ki először a legkisebb tartozást a gyors sikerélményért (hógolyó-módszer), vagy először a legmagasabb kamatút, hogy összességében kevesebbet fizess (lavina-módszer).' },
        { title: 'Minden tartozáshoz külön tracker', body: 'Kövesd külön minden kártyádat és hiteledet, és csoportosítsd őket egy kategóriába, hogy együtt is lásd őket.' },
        { title: 'Rögzítsd a befizetéseket fizetésnapon', body: 'Egy havi emlékeztető fizetésnapon fenntartja a szokást.' },
      ],
      variant: { title: 'Adósságmentesen egy adott dátumig', body: 'Van egy dátum a fejedben, például egy költözés vagy egy esküvő előtt? Legyen ez a határidő, és a Haladás app megmutatja, mennyit kell naponta törlesztened, hogy addigra végezz.' },
    },
    reading: {
      meta: {
        title: 'Olvasási cél: olvass el 24 könyvet {year} végéig | Haladás',
        description: 'Olvasási sablon: 24 könyv {year} végéig, havonta kettő. Rögzíts minden könyvet, nézd a tempódat, és tudd, jó úton jársz-e az olvasási célod felé.',
      },
      name: 'Olvass többet',
      card: 'Olvass el 24 könyvet idén',
      h1: 'Olvass el 24 könyvet {year} végéig',
      intro: 'Havi két könyv az év végére 24-et tesz ki. Rögzíts minden befejezett könyvet, és lásd, előrébb jársz-e az olvasási célodban, vagy rá kell kapcsolnod.',
      setup: 'Adj hozzá egy trackert „Könyvek” mértékegységgel, 24-es célértékkel és {date:12-31} határidővel. Koppints a gyorsműveletre, valahányszor befejezel egy könyvet. Inkább oldalakat számolnál? Válaszd az „Oldalak” mértékegységet.',
      pace: [
        { label: 'Havonta', value: '2 könyv' },
        { label: 'Hetente', value: 'Nagyjából 140 oldal' },
        { label: 'Naponta', value: 'Nagyjából 20 oldal' },
      ],
      paceNote: 'Az oldalszámok kb. 300 oldalas könyvekre vonatkoznak.',
      tips: [
        { title: 'Olvass minden nap ugyanakkor', body: 'Napi tíz oldal a reggeli kávé mellett vagy lefekvés előtt havonta egy könyvet jelent.' },
        { title: 'Legyen kéznél a következő könyv', body: 'Válaszd ki a következőt, mielőtt befejeznéd az aktuálisat, hogy ne legyen szünet két könyv között.' },
        { title: 'Számítsanak a hangoskönyvek is', body: 'A hallgatás is számít. Ahogy egy rövid könyv is, amely visszahoz az olvasás ritmusába.' },
      ],
      variant: { title: 'Legyen belőle napi szokás', body: 'Válaszd az „Oldalak” mértékegységet, állíts be 20-as célértéket, és állítsd be, hogy a tracker naponta újrainduljon. Így minden reggel elölről kezdheted.' },
    },
    running: {
      meta: {
        title: 'Futócél: {distance:1000} futás {year} végéig | Haladás',
        description: 'Futósablon: {distance:1000} futás {year} végéig, ez kb. heti {distance:19.2}. Rögzíts minden futást, nézd a tempódat, és tudd, mikor érsz célba.',
      },
      name: 'Fuss többet',
      card: '{distance:1000} futás egy év alatt',
      h1: '{distance:1000} futás {year} végéig',
      intro: 'Egy év alatt {distance:1000} soknak hangzik. Felosztva nagyjából heti {distance:19.2}, vagyis három-négy könnyed futás. Így követheted.',
      setup: 'Adj hozzá egy trackert a távhoz {distance:1000} célértékkel és {date:12-31} határidővel. Rögzíts minden futást a szokásos távodra beállított gyorsművelettel, vagy írd be a pontos számot.',
      pace: [
        { label: 'Havonta', value: '{distance:83.3}' },
        { label: 'Hetente', value: '{distance:19.2}' },
        { label: 'Naponta', value: '{distance:2.7}' },
      ],
      paceNote: 'A legtöbben nem futnak minden nap, ezért a heti számot figyeld, és az előrejelzés megmutatja, jó úton jársz-e.',
      tips: [
        { title: 'Fokozatosan növeld', body: 'Sok edző azt javasolja, hogy egyszerre legfeljebb kb. 10%-kal növeld a heti távot.' },
        { title: 'Döntsd el, mi számít bele', body: 'A séták, túrák és futópados futások mind beleszámíthatnak egy távolsági célba. Előre döntsd el, mit veszel bele.' },
        { title: 'Tervezz a gyengébb hetekre', body: 'Szabadság és megfázás bárkivel előfordul. Ha a jó heteken egy kicsit többet futsz, előnyben leszel, amikor pihenőre van szükséged.' },
      ],
      variant: { title: 'Számold inkább a futásokat', body: 'Most kezded? Futásokat számolj, ne távolságot: válaszd az „Edzések” mértékegységet 150-es célértékkel, ez nagyjából heti három.' },
    },
    water: {
      meta: {
        title: 'Vízfogyasztás követése: napi 8 pohár víz | Haladás',
        description: 'Vízivási sablon: napi 8 pohár víz egy trackerrel, amely minden reggel újraindul. Egy koppintással rögzíthetsz egy poharat a widgetből vagy az appból.',
      },
      name: 'Igyál több vizet',
      card: 'Napi 8 pohár, minden nap',
      h1: 'Igyál napi 8 pohár vizet',
      intro: 'A több víz olyan fogadalom, amelyet minden egyes nap megnyerhetsz. Egy reggelente újrainduló tracker friss célt ad, és egyetlen koppintás rögzít minden poharat.',
      setup: 'Adj hozzá egy trackert „Poharak” mértékegységgel és 8-as célértékkel, és állítsd be, hogy naponta újrainduljon. Az egy- és a kétpoharas gyorsművelettel, valamint egy widgettel a főképernyőn a rögzítés egyetlen koppintás.',
      pace: [
        { label: 'Naponta', value: '8 pohár' },
        { label: 'Hetente', value: '56 pohár' },
        { label: 'Egy évben', value: '{n:2920} pohár' },
      ],
      paceNote: 'A nyolc pohár gyakori cél, nem szabály. Hogy mennyire van szükséged, az rajtad múlik, ezért válassz olyan számot, amely hozzád illik.',
      tips: [
        { title: 'Legyen szem előtt egy palack', body: 'Egy teli palack az asztalodon a lehető legegyszerűbb emlékeztető.' },
        { title: 'Kösd olyasmihez, amit amúgy is csinálsz', body: 'Egy pohár ébredéskor, egy minden étkezéshez és egy, amikor hazaérsz, és már meg is van a nagyja.' },
        { title: 'Állíts be emlékeztetőt', body: 'Egy délutáni emlékeztető megmenti azokat a napokat, amikor elfelejtenéd.' },
      ],
      variant: { title: 'Számolj inkább palackokat', body: 'Palackból iszol? Adj meg saját mértékegységet, például Palack, és állítsd a célértéket arra, ahány palackot naponta meg szeretnél inni.' },
    },
    weight: {
      meta: {
        title: 'Fogyáskövető: mínusz {weight:15|7} fél év alatt | Haladás',
        description: 'Fogyási sablon: {weight:15|7} leadása {date:06-30} előtt, egyenletes tempóban. Rögzítsd a testsúlyodat, és lásd, jó úton jársz-e a célod felé.',
      },
      name: 'Fogyás',
      card: 'Mínusz {weight:15|7} fél év alatt',
      h1: 'Adj le {weight:15|7}-ot fél év alatt',
      intro: 'A testsúlycél egyenletes tempóban működik a legjobban. Mérd meg magad hetente egyszer, és a Haladás app megmutatja, mennyit haladtál, és jó úton jársz-e a céldátum felé.',
      setup: 'A kezdőérték legyen a mai testsúlyod, a célérték pedig a célsúlyod. A célérték alacsonyabb, ezért a tracker visszafelé számol. A határidő legyen {date:06-30}, és minden mérést az „Érték frissítése” gombbal rögzíts.',
      pace: [
        { label: 'Fél év alatt', value: '{weight:15|7}' },
        { label: 'Havonta', value: '{weight:2.5|1.2}' },
        { label: 'Hetente', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Az egészségügyi szervezetek, például a brit NHS és az amerikai CDC fokozatos, heti kb. 0,5–1 kg-os tempót javasolnak. Beszélj az orvosoddal arról, milyen cél a megfelelő számodra.',
      tips: [
        { title: 'Mindig ugyanazon a napon mérj', body: 'A testsúly napról napra ingadozik. A heti egy mérés ugyanabban a napszakban megmutatja a valódi trendet.' },
        { title: 'A trendet figyeld, ne az adott napot', body: 'A tracker oldalán lévő diagram megmutatja, merre tartasz, és ez többet számít bármelyik egyes bejegyzésnél.' },
        { title: 'Kövesd a szokásokat is', body: 'Adj hozzá trackereket azokhoz a dolgokhoz, amelyek a célhoz visznek, például a heti edzésekhez vagy a napi lépésekhez.' },
      ],
      variant: { title: 'Kövesd inkább azt, amit teszel', body: 'Ha a mérleg nem motivál, kövesd a szokásaidat: a heti edzéseket, a napi lépéseket vagy a hetente otthon főzött ételeket, mindegyiket a saját újraindulásával.' },
    },
    habits: {
      meta: {
        title: 'Szokáskövető: heti 3 edzés {year} során | Haladás',
        description: 'Szokássablon: heti három edzés egy trackerrel, amely minden héten újraindul. Bármilyen szokáshoz működik, a meditációtól a zongorázásig.',
      },
      name: 'Alakíts ki egy szokást',
      card: 'Heti három edzés',
      h1: 'Heti három edzés',
      intro: 'A szokások hétről hétre épülnek. Egy hetente újrainduló tracker kicsi, világos célt ad, az előzményei pedig megmutatnak minden hetet, amikor teljesítetted.',
      setup: 'Adj hozzá egy trackert „Edzések” mértékegységgel és 3-as célértékkel, és állítsd be, hogy hetente újrainduljon. Egy olyan gyorsművelettel, amely egyet ad hozzá, egy edzés rögzítése egyetlen koppintás.',
      pace: [
        { label: 'Hetente', value: '3 edzés' },
        { label: 'Havonta', value: 'Nagyjából 13 edzés' },
        { label: 'Egy évben', value: '156 edzés' },
      ],
      paceNote: 'Minden hét összesítése megmarad a tracker előzményeiben, így egy egész évnyi hétre visszatekinthetsz.',
      tips: [
        { title: 'Kezdd kisebben, mint gondolnád', body: 'Heti két edzés, amit sosem hagysz ki, többet ér ötnél, amit nem bírsz tartani. Emeld a célértéket, ha már könnyen megy.' },
        { title: 'Írd be a naptáradba', body: 'Válaszd ki a napokat és az időpontot, és állíts be rájuk emlékeztetőt.' },
        { title: 'Soha ne hagyd ki kétszer', body: 'Egy kihagyott edzés csak egy kis zökkenő. Csináld meg a következőt, és a szokás a helyén marad.' },
      ],
      variant: { title: 'Minden szokás ugyanígy működik', body: 'Gyakorolj egy hangszeren heti 150 percet, meditálj napi 10 percet, vagy tanulj nyelvet heti 5 napon. Válaszd ki a mértékegységet, a célértéket és azt, milyen gyakran induljon újra a tracker.' },
    },
  },

  labels: {
    kicker: 'Fogadalomsablon',
    setupTitle: 'Beállítás a Haladás appban',
    paceTitle: 'Mit kíván',
    tipsTitle: 'Tippek a kitartáshoz',
    moreTitle: 'További fogadalomsablonok',
    guideLink: 'Így tartsd be a fogadalmaidat',
  },

  // The app's own Hungarian strings: Add Tracker, its rows, the reset and unit pickers and onboarding's tracker names.
  app: {
    addTracker: 'Tracker hozzáadása',
    name: 'Név',
    unit: 'Mértékegység',
    initialValue: 'Kezdőérték',
    targetValue: 'Célérték',
    dueDate: 'Határidő',
    start: 'Kezdés',
    resets: 'Újraindul',
    daily: 'Naponta',
    weekly: 'Hetente',
    quickActions: 'Gyorsműveletek',
    addAmount: '{amount} hozzáadása',
    units: { books: 'Könyvek', glasses: 'Poharak', workouts: 'Edzések', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Megtakarítás', debt: 'Törlesztett tartozás', books: 'Elolvasott könyvek', water: 'Víz', workouts: 'Edzések' },
  },
};

export default content;
