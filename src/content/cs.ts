// Czech copy. Formal "vy", as Apple and the app write Czech, kept across all four files.
// The app's name is Pokrok (its Czech glossary): in running text „aplikace Pokrok“,
// declining aplikace, so it can't read as the noun pokrok; titles that are only the
// name stay bare. Its buttons and screens are quoted as the app's Czech strings
// write them („Nastavení“, „Exportovat trackery“). iOS and macOS labels follow
// Apple's Czech wording (plocha, zamčená obrazovka, Nastavení, Apple účet,
// Zkratky). Terms as in the app: tracker, cílová hodnota, termín, rychlé akce,
// widget, předpovědi cílů, reset. Typography: „…“ quotes, and no-break spaces after
// one-letter prepositions and conjunctions and inside numbers with units.
// Search terms: habit tracker, sledování cílů, sledování návyků, spořicí cíl,
// splácení dluhů, čtenářský cíl, pitný režim, hubnutí.

import type { SiteContent } from './types';
import resolutions from './resolutions/cs';
import calculators from './calculators/cs';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Pokrok: habit tracker a sledování cílů pro iPhone a Mac',
      description: 'Sledujte úspory, dluhy, knihy, tréninky i návyky. Dejte cíli termín a aplikace Pokrok vám ukáže, kolik je potřeba udělat každý den a kdy budete v cíli.',
    },
    heroBefore: 'Tracker cílů, který vám ukáže, ',
    heroAccent: 'kdy budete v cíli',
    heroAfter: '',
    intro: 'Dosáhněte cílů, které jste si na letošek dali. Aplikace Pokrok sleduje cokoli, co se dá spočítat, od úspor a knih po kilometry a tréninky, a na první pohled ukáže, kam jste se už dostali.',
    heroChips: { savings: 'Úspory', debt: 'Splácení dluhů', reading: 'Čtení', running: 'Běh', water: 'Pitný režim', weight: 'Váha', habits: 'Návyky' },
    forecastKicker: 'Předpovědi a termíny',
    forecastTitle: 'Každý den víte, jestli to stíháte',
    forecastBody: 'Dejte cíli termín a aplikace Pokrok spočítá, kolik toho musíte každý den udělat. Průběžně zapisujte pokroky a uvidíte, jestli jste v předstihu, nebo ve skluzu, a kdy budete hotovi.',
    forecastPoints: [
      { title: 'Předpovědi cílů', body: 'Uvidíte své tempo, jestli jste v předstihu, nebo ve skluzu, a den, kdy dosáhnete cílové hodnoty.' },
      { title: 'Termíny a denní tempo', body: 'Přesně víte, kolik toho máte dnes udělat, abyste to stihli včas.' },
    ],
    trackTitle: 'Sledujte cokoli, co se dá spočítat',
    trackIntro: 'Peníze, čas, vzdálenost, váhu, knihy, stránky, sklenice vody, kroky nebo jednotku, kterou si sami pojmenujete. Co se dá spočítat, to aplikace Pokrok zvládne sledovat.',
    trackItems: [
      { title: 'Úspory', body: 'Vytvořit si finanční rezervu nebo našetřit na dovolenou' },
      { title: 'Splácení dluhů', body: 'Splatit kreditku do data, které si zvolíte' },
      { title: 'Čtení', body: 'Přečíst letos 24 knih nebo číst 20 stran denně' },
      { title: 'Běh a tréninky', body: 'Uběhnout 800 kilometrů nebo cvičit třikrát týdně' },
      { title: 'Pitný režim', body: 'Vypít 8 sklenic vody denně, každé ráno znovu od začátku' },
      { title: 'Váha', body: 'Zhubnout 7 kilo stálým tempem' },
      { title: 'Návyky a cvičení', body: 'Pár hodin týdně cvičit na kytaru nebo se učit jazyk' },
      { title: 'Cokoli dalšího', body: 'Počítat čárky, prodeje, odběratele nebo hodiny učení' },
    ],
    widgetsKicker: 'Widgety a rychlé akce',
    widgetsTitle: 'Zapište pokrok jedním klepnutím',
    widgetsBody: 'Dejte si trackery na plochu nebo na zamčenou obrazovku a aktualizujte je přímo ve widgetu. V aplikaci pak rychlé akce jedním klepnutím přičtou, odečtou nebo cíl rovnou splní.',
    widgetsPoints: [
      'Widgety na plochu, zamčenou obrazovku i plochu Macu',
      'Dvě rychlé akce u každého trackeru, třeba +1 kniha nebo +2 000 Kč',
      'Siri a Zkratky aktualizují tracker, aniž byste museli otevírat aplikaci',
    ],
    moreTitle: 'Všechno ostatní, co potřebujete',
    more: [
      { title: 'Opakující se cíle', body: 'Denní, týdenní, měsíční, čtvrtletní nebo roční cíle, které samy začnou nanovo.' },
      { title: 'Trendy a historie', body: 'Grafy všech záznamů po dnech, týdnech, měsících, letech nebo za celou dobu.' },
      { title: 'Jednotky na míru', body: 'Měny, čas, váha, vzdálenost, knihy, stránky, sklenice, kroky nebo vaše vlastní.' },
      { title: 'Připomínky', body: 'Postrčení k zápisu pokroku ve dny, které vám vyhovují.' },
      { title: 'Podle vašeho gusta', body: 'Kategorie, barvy, motivy a ikony aplikace.' },
      { title: 'iPhone, iPad a Mac', body: 'Trackery se přes iCloud synchronizují na všech vašich zařízeních.' },
    ],
    faqTitle: 'Otázky',
    faq: [
      { q: 'Co mohu v aplikaci Pokrok sledovat?', a: 'Cokoli, co se dá spočítat: našetřené nebo splacené peníze, přečtené knihy nebo stránky, naběhané kilometry, tréninky, sklenice vody, váhu, hodiny cvičení nebo jednotku, kterou si sami pojmenujete. Každý tracker má aktuální a cílovou hodnotu a může mít termín, nebo se může každý den, týden, měsíc, čtvrtletí či rok resetovat.' },
      { q: 'Jak fungují předpovědi cílů?', a: 'Aplikace Pokrok z vašich záznamů spočítá, jakým tempem v poslední době postupujete. Podle toho ukáže, jestli jste v předstihu, nebo ve skluzu, a kdy dosáhnete cílové hodnoty, když budete pokračovat stejně. Když cíli dáte termín, uvidíte také, kolik toho musíte každý den udělat, abyste to stihli včas.' },
      { q: 'Funguje aplikace Pokrok i na iPadu a Macu?', a: 'Ano. Aplikace Pokrok běží na iPhonu a iPadu se systémem iOS 17 nebo novějším a na Macu se systémem macOS 14 Sonoma nebo novějším. Trackery se mezi zařízeními synchronizují přes iCloud.' },
      { q: 'V jakých jazycích je aplikace Pokrok k dispozici?', a: 'Ve 33 jazycích: v češtině, angličtině, arabštině, čínštině (zjednodušené a tradiční), dánštině, filipínštině, finštině, francouzštině, hebrejštině, hindštině, indonéštině, italštině, japonštině, katalánštině, korejštině, maďarštině, malajštině, němčině, nizozemštině, norštině, polštině, portugalštině, rumunštině, ruštině, řečtině, slovenštině, španělštině, švédštině, thajštině, turečtině, ukrajinštině a vietnamštině.' },
    ],
    ctaTitle: 'Začněte sledovat své cíle',
    ctaBody: 'Aplikace Pokrok pro iPhone, iPad a Mac.',
  },

  features: {
    meta: {
      title: 'Funkce: předpovědi cílů, widgety a další | Pokrok',
      description: 'Předpovědi cílů, termíny s denním tempem, grafy trendů, widgety, rychlé akce, připomínky a synchronizace přes iCloud. To všechno aplikace Pokrok umí.',
    },
    h1: 'Všechno, co aplikace Pokrok umí',
    intro: 'Aplikace Pokrok sleduje cokoli, co se dá spočítat, a ukazuje, kam jste se už dostali. Tady najdete všechny funkce, od předpovědí cílů po widgety.',
    sections: [
      {
        title: 'Předpovědi cílů',
        body: 'Aplikace Pokrok z vašich záznamů spočítá tempo a ukáže, jestli jste v předstihu, nebo ve skluzu, a kdy dosáhnete cílové hodnoty.',
        points: ['Vaše aktuální tempo za den nebo za týden', 'O kolik dní jste v předstihu nebo ve skluzu', 'Datum dokončení, které se s každým záznamem aktualizuje'],
        screen: 'forecast',
      },
      {
        title: 'Termíny a denní tempo',
        body: 'Dejte cíli termín a aplikace Pokrok vám přesně ukáže, kolik toho musíte každý den udělat, abyste to stihli včas.',
        points: ['Datum začátku a termín pro jakýkoli cíl', 'Denní tempo přímo v seznamu trackerů', 'Posuňte termín a tempo se přepočítá'],
        screen: 'due-date',
      },
      {
        title: 'Trendy a historie',
        body: 'Na stránce trackeru najdete pokrok, trendy i všechny záznamy pohromadě.',
        points: ['Grafy po dnech, týdnech, měsících, letech nebo za celou dobu', 'Všechny záznamy i s poznámkami, připravené k úpravám', 'Resety vyznačené v grafu'],
        screen: 'debt',
      },
      {
        title: 'Rychlé akce',
        body: 'Každý tracker má dvě rychlé akce, které jedním klepnutím přičtou, odečtou nebo cíl splní, takže zápis zabere pár vteřin.',
        points: ['Přičtěte nebo odečtěte pevnou hodnotu, nebo zadejte vlastní', 'Splňte cíl jedním klepnutím', 'Na iPhonu a iPadu podržte na trackeru prst, na Macu na něj klikněte pravým tlačítkem'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgety',
        body: 'Mějte trackery na očích na ploše, zamčené obrazovce i ploše Macu a zapisujte pokrok přímo ve widgetu.',
        points: ['Ukazatele průběhu nebo grafy pro jeden tracker i pro několik', 'Rychlé akce přímo ve widgetu', 'Widgety na zamčené obrazovce, které ukážou pokrok na první pohled'],
        screen: 'widgets',
      },
      {
        title: 'Opakující se cíle',
        body: 'U cílů, které se opakují, může tracker sám začít nanovo a každé uplynulé období si ponechá v historii.',
        points: ['Reset denně, týdně, měsíčně, čtvrtletně nebo ročně', 'Vyberte si, kterým dnem začíná váš týden nebo měsíc', 'Uplynulá období zůstávají v historii'],
        screen: 'habits',
      },
    ],
    moreTitle: 'A to není všechno',
    more: [
      { title: 'Jednotky na míru', body: 'Měny, čas, váha, vzdálenost, knihy, stránky, sklenice, kroky nebo jednotka, kterou si sami pojmenujete.' },
      { title: 'Připomínky', body: 'Postrčení k zápisu pokroku každý den, každý týden nebo ve dny, které vám vyhovují.' },
      { title: 'Siri a Zkratky', body: 'Zvyšte, snižte nebo nastavte hodnotu trackeru nebo zjistěte jeho stav, aniž byste museli otevírat aplikaci.' },
      { title: 'Kategorie a archiv', body: 'Roztřiďte trackery do kategorií a ty splněné archivujte.' },
      { title: 'Podle vašeho gusta', body: 'Vyberte barvy pro každý tracker, světlý nebo tmavý motiv a ikonu aplikace.' },
      { title: 'iPhone, iPad a Mac', body: 'Trackery se přes iCloud synchronizují na všech vašich zařízeních.' },
      { title: 'Sdílejte svůj pokrok', body: 'Sdílejte kartu s pokrokem kteréhokoli trackeru, klidně i s grafem.' },
      { title: 'Import a export', body: 'Uložte trackery do souboru a obnovte je na kterémkoli zařízení.' },
    ],
  },

  support: {
    meta: {
      title: 'Centrum nápovědy aplikace Pokrok: cíle, widgety a synchronizace',
      description: 'Odpovědi na časté otázky k aplikaci Pokrok: přidávání trackerů, termíny a předpovědi, widgety, synchronizace přes iCloud, nákupy a jak nás kontaktovat.',
    },
    h1: 'Centrum nápovědy',
    intro: 'Odpovědi na nejčastější otázky k aplikaci Pokrok. Pokud mezi nimi tu svou nenajdete, napište nám a do několika dní se vám ozveme.',
    jumpTo: 'Přejít na',
    sections: [
      {
        id: 'getting-started',
        title: 'Začínáme',
        faq: [
          { q: 'Jak přidám tracker?', a: 'Na panelu „Pokrok“ klepněte na +. Zadejte název trackeru, jednotku, aktuální a cílovou hodnotu. Můžete přidat také termín, pravidelný reset, rychlé akce, kategorii a barvy.' },
          { q: 'Jak zapíšu pokrok?', a: 'Klepnutím otevřete tracker a přidejte záznam, který jeho hodnotu zvýší, sníží nebo nastaví. Rychleji to jde, když na trackeru podržíte prst (na Macu na něj kliknete pravým tlačítkem) a použijete jeho rychlé akce, nebo když použijete widget.' },
          { q: 'Může cíl počítat dolů místo nahoru?', a: 'Ano. Nastavte cílovou hodnotu nižší než počáteční, jako u váhy, kterou chcete shodit, nebo dluhu, který zbývá splatit, a aplikace Pokrok bude sledovat úbytek.' },
          { q: 'Jak roztřídím trackery do kategorií?', a: 'Upravte tracker a zvolte kategorii, nebo kategorie vytvořte v „Nastavení“ aplikace. Aby byl seznam přehledný, archivujte trackery, které jste splnili; v archivu zůstanou i s historií.' },
          { q: 'Na jakých zařízeních aplikace Pokrok funguje?', a: 'Na iPhonu a iPadu se systémem iOS 17 nebo novějším a na Macu se systémem macOS 14 Sonoma nebo novějším.' },
        ],
      },
      {
        id: 'goals',
        title: 'Cíle, termíny a předpovědi',
        faq: [
          { q: 'Jak nastavím termín?', a: 'Upravte tracker, v části „Časový rámec“ zvolte „Termín“ a nastavte „Začátek“ a „Splnit do“. Aplikace Pokrok pak ukáže, kolik toho musíte každý den udělat, abyste to stihli včas.' },
          { q: 'Jak se počítá denní tempo?', a: 'Aplikace Pokrok vydělí to, co vám zbývá do cílové hodnoty, počtem dní do termínu. U cíle, který se resetuje, se počítají dny do příštího resetu.' },
          { q: 'Proč ještě nevidím předpověď?', a: 'Předpověď potřebuje cílovou hodnotu a záznamy alespoň ze tří různých dnů, aby mohla spočítat vaše tempo. Zapisujte dál a předpověď se objeví na stránce trackeru.' },
          { q: 'Co se stane, když se tracker resetuje?', a: 'V den resetu se tracker vrátí na počáteční hodnotu a začne další období. Předchozí období zůstanou v historii, takže uvidíte, jak se vám v každém z nich dařilo.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgety a Zkratky',
        faq: [
          { q: 'Jak přidám widget aplikace Pokrok?', a: 'Podržte prst na prázdném místě na ploše, klepněte na „Upravit“, pak na „Přidat widget“ a vyberte aplikaci Pokrok. Chcete-li vybrat jeho trackery, podržte prst na widgetu a zvolte „Upravit widget“. Apple postup popisuje pro [plochu a zamčenou obrazovku iPhonu](https://support.apple.com/cs-cz/118610) a pro [plochu Macu](https://support.apple.com/cs-cz/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Aplikace Pokrok chybí v seznamu widgetů', a: 'Po instalaci aplikaci Pokrok alespoň jednou otevřete a pak zařízení restartujte.' },
          { q: 'Widget se neaktualizuje', a: 'Restartujte zařízení a zkontrolujte, že máte nejnovější verzi aplikace Pokrok i systému iOS, iPadOS nebo macOS.' },
          { q: 'Mohu tracker aktualizovat pomocí Siri?', a: 'Ano. Aplikace Pokrok přidává do Zkratek akce, které zvýší, sníží nebo nastaví hodnotu trackeru a zjistí jeho stav. Spouštějte je pomocí Siri, z plochy nebo ve vlastních zkratkách.' },
        ],
      },
      {
        id: 'sync',
        title: 'Synchronizace a vaše data',
        faq: [
          { q: 'Trackery se mezi zařízeními nesynchronizují', a: 'Na každém zařízení zkontrolujte, že jste přihlášeni ke stejnému Apple účtu a že je aplikace Pokrok zapnutá v Nastavení > [vaše jméno] > iCloud > Uloženo na iCloudu (na Macu v Nastavení systému > [vaše jméno] > iCloud). Ujistěte se, že máte na iCloudu dost místa, aktualizujte aplikaci Pokrok i systém a zařízení restartujte.' },
          { q: 'Mohu si trackery zálohovat?', a: 'Ano. V aplikaci otevřete „Nastavení“ a zvolte „Exportovat trackery“, tím je uložíte do souboru. Pomocí „Importovat trackery“ je pak obnovíte na kterémkoli zařízení.' },
          { q: 'Jak smažu všechna svá data?', a: 'V aplikaci otevřete „Nastavení“ a zvolte „Smazat všechna data“. Tím odstraníte všechny trackery a záznamy a nejde to vrátit zpět, takže pokud byste je mohli ještě potřebovat, nejdřív si exportujte zálohu.' },
          { q: 'Shromažďuje aplikace Pokrok moje data?', a: 'Aplikace Pokrok neshromažďuje žádné osobní údaje, podle kterých by vás šlo identifikovat. Trackery se synchronizují přes váš vlastní účet iCloud. Podrobnosti najdete v [zásadách ochrany osobních údajů](/policies/) (v angličtině).' },
        ],
      },
      {
        id: 'purchases',
        title: 'Nákupy',
        faq: [
          { q: 'Jak obnovím nákup?', a: 'V aplikaci otevřete „Nastavení“ > „Pokrok Premium“ a klepněte na „Obnovit nákupy“. Ujistěte se, že jste v App Storu přihlášeni Apple účtem, kterým jste nákup provedli.' },
          { q: 'Jak zruším předplatné?', a: 'Předplatné spravuje Apple. Na iPhonu nebo iPadu otevřete Nastavení, klepněte na své jméno a pak na Předplatné. Zrušte ho alespoň 24 hodin před obnovením, aby vám nebylo naúčtováno další období.' },
          { q: 'Funguje Rodinné sdílení?', a: 'Ano. Rodinné sdílení je zapnuté pro všechny nákupy i předplatné.' },
          { q: 'Jak získám peníze zpět?', a: 'Peníze může vrátit jen Apple, a to přes [reportaproblem.apple.com](https://reportaproblem.apple.com/). Pokud vám něco nefunguje, napište nejdřív nám a uděláme, co můžeme, abychom to napravili.' },
        ],
      },
    ],
    contactTitle: 'Potřebujete další pomoc?',
    contactBody: 'S otázkami, hlášením chyb nebo nápady pište na support@shayesapps.com. Čteme každou zprávu a odpovídáme do několika dní.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Finanční rezerva',
    debt: 'Splatit kreditku',
    books: 'Přečtené knihy',
    distance: 'Uběhnuté kilometry',
    water: 'Voda',
    weight: 'Váha',
    practice: 'Učení angličtiny',
    booksProgress: '{value} / {target} knih',
    glassesProgress: '{value} / {target} sklenic',
    minutesProgress: '{value} / {target} minut',
    perDay: '{amount}/den',
    onTrack: 'Podle plánu',
    daysAhead: '14 dní napřed',
    due: 'Termín: {date}',
    paceByDue: 'Potřebné tempo do {date} je {pace}.',
    finishAtPace: 'Současným tempem ({pace}) budete {date} u cíle.',
    recentPace: 'Současné tempo',
    scopes: ['Den', 'Týden', 'Měsíc', 'Rok', 'Vše'],
    listLabel: 'Ukázkové trackery v aplikaci Pokrok',
  },

  screenAlt: {
    list: 'Seznam trackerů v aplikaci Pokrok s cíli pro spoření, čtení, běh a váhu',
    forecast: 'Spořicí cíl v aplikaci Pokrok s předpovědí a datem dokončení',
    'due-date': 'Čtenářský cíl s termínem a tempem, které je potřeba, abyste ho splnili včas',
    debt: 'Tracker splácení dluhu s grafem trendu a historií',
    'quick-actions': 'Rychlé akce u trackeru v aplikaci Pokrok',
    widgets: 'Widgety aplikace Pokrok na ploše iPhonu',
    habits: 'Denní tracker pitného režimu, který každý den začíná znovu',
  },

  labels: {
    readMore: 'Všechny funkce',
    lastUpdated: 'Naposledy aktualizováno',
    version: 'Verze',
  },
};

export default content;
