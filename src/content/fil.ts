// Filipino copy. Voice: informal "ka/mo" without "po", as the app (and Google and
// Facebook in Filipino) write, with the English tech and money words Filipinos use
// every day: tracker, goal, target, deadline, quick action, widget, Help Center,
// i-log, i-sync, mag-reset, emergency fund. Terms and the app's name follow the
// app's TRANSLATION_GLOSSARY.md: the app is "Pag-unlad", which is also the everyday
// word for progress or development, so sentences say "app na Pag-unlad" (titles
// that are only the name keep it bare) and the ordinary noun is "progreso". The
// app's buttons and screens are quoted as it shows them (“Mga Setting”,
// “I-export ang mga Tracker”); bilis is its word for pace, kategorya for category.
// Apple doesn't localize iOS or macOS into Filipino, so iOS labels keep their
// English names (Settings, Add Widget, Subscriptions, Saved to iCloud). Counts
// follow spoken Filipino: "24 na libro" but "20 pahina"
// (a "na" linker after numbers that end in 4, 6 or 9, as CLDR does).
// Search terms: habit tracker, goal tracker, ipon, 52-week ipon challenge,
// utang, New Year's resolution, ilang baso ng tubig, magpapayat.

import type { SiteContent } from './types';
import resolutions from './resolutions/fil';
import calculators from './calculators/fil';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Pag-unlad: Goal at Habit Tracker para sa iPhone, iPad at Mac',
      description: 'I-track ang ipon, utang, libro, workout at habits. Lagyan ng deadline ang goal mo, at ipapakita ng app na Pag-unlad ang kailangan bawat araw at kung kailan ka tapos.',
    },
    heroBefore: 'Ang goal tracker na nagpapakita ng ',
    heroAccent: 'araw na matatapos ka',
    heroAfter: '',
    intro: 'Abutin ang mga goal na itinakda mo ngayong taon. Tina-track ng app na Pag-unlad ang kahit anong nabibilang, mula ipon at libro hanggang kilometro at workout, at ipinapakita nito sa isang tingin kung gaano ka na kalayo.',
    heroChips: { savings: 'Ipon', debt: 'Pagbabayad ng utang', reading: 'Pagbabasa', running: 'Pagtakbo', water: 'Tubig', weight: 'Timbang', habits: 'Mga habit' },
    forecastKicker: 'Mga forecast at deadline',
    forecastTitle: 'Alamin araw-araw kung nasa iskedyul ka',
    forecastBody: 'Lagyan ng deadline ang goal mo at kakalkulahin ng app na Pag-unlad kung gaano karami ang kailangan mo bawat araw. Mag-log habang umuusad ka, at makikita mo kung nauuna ka o nahuhuli, at kung kailan ka matatapos.',
    forecastPoints: [
      { title: 'Mga forecast sa layunin', body: 'Tingnan ang bilis mo, kung nauuna ka o nahuhuli, at ang araw na maaabot mo ang target mo.' },
      { title: 'Deadline at bilis bawat araw', body: 'Alamin kung gaano karami ang eksaktong kailangan mong gawin ngayon para matapos sa oras.' },
    ],
    trackTitle: 'I-track ang kahit anong nabibilang',
    trackIntro: 'Pera, oras, distansya, timbang, libro, pahina, baso ng tubig, hakbang, o unit na ikaw mismo ang nagpangalan. Kung kaya mong bilangin, kaya itong i-track ng app na Pag-unlad.',
    trackItems: [
      { title: 'Ipon', body: 'Bumuo ng emergency fund o mag-ipon para sa isang biyahe' },
      { title: 'Pagbabayad ng utang', body: 'Bayaran ang credit card bago ang petsang pipiliin mo' },
      { title: 'Pagbabasa', body: 'Magbasa ng 24 na libro ngayong taon, o 20 pahina bawat araw' },
      { title: 'Pagtakbo at workout', body: 'Tumakbo ng 800 km, o mag-workout nang tatlong beses bawat linggo' },
      { title: 'Tubig', body: 'Uminom ng 8 baso bawat araw, at magsimula ulit tuwing umaga' },
      { title: 'Timbang', body: 'Magbawas ng 7 kg nang dahan-dahan at tuloy-tuloy' },
      { title: 'Mga habit at pagpapraktis', body: 'Mag-practice ng gitara o ng isang wika nang ilang oras bawat linggo' },
      { title: 'Kahit ano pa', body: 'Magbilang ng tally, benta, subscriber o oras ng pag-aaral' },
    ],
    widgetsKicker: 'Mga widget at quick action',
    widgetsTitle: 'Mag-log ng progreso sa isang tap',
    widgetsBody: 'Ilagay ang mga tracker mo sa Home Screen o Lock Screen at i-update ang mga ito mismo sa widget. Sa app, nagdadagdag, nagbabawas o kumukumpleto ang mga quick action sa isang tap lang.',
    widgetsPoints: [
      'Mga widget para sa Home Screen, Lock Screen at desktop ng Mac',
      'Dalawang quick action sa bawat tracker, gaya ng +1 libro o +₱1,000',
      'Ina-update ng Siri at Shortcuts ang tracker nang hindi binubuksan ang app',
    ],
    moreTitle: 'Lahat ng iba pang kailangan mo',
    more: [
      { title: 'Mga goal na nagre-reset', body: 'Mga target na pang-araw-araw, lingguhan, buwanan, quarterly o taunan na kusang nagsisimula ulit.' },
      { title: 'Mga trend at history', body: 'Mga chart ng bawat entry ayon sa araw, linggo, buwan, taon o buong panahon.' },
      { title: 'Mga unit na akma', body: 'Pera, oras, timbang, distansya, libro, pahina, baso, hakbang o sarili mong unit.' },
      { title: 'Mga paalala', body: 'Paalala na mag-log ng progreso sa mga araw na gusto mo.' },
      { title: 'I-personalize ito', body: 'Mga kategorya, kulay, tema at icon ng app.' },
      { title: 'iPhone, iPad at Mac', body: 'Naka-sync ang mga tracker mo sa lahat ng device mo sa pamamagitan ng iCloud.' },
    ],
    faqTitle: 'Mga tanong',
    faq: [
      { q: 'Ano ang puwede kong i-track sa app na Pag-unlad?', a: 'Kahit anong nabibilang: perang naipon o naibayad sa utang, mga libro o pahinang nabasa, kilometrong natakbo, mga workout, baso ng tubig, timbang, oras ng pagpapraktis o unit na ikaw mismo ang nagpangalan. Bawat tracker ay may kasalukuyang halaga at target, at puwede itong magkaroon ng deadline o mag-reset araw-araw, linggo-linggo, buwan-buwan, quarterly o taun-taon.' },
      { q: 'Paano gumagana ang mga forecast sa layunin?', a: 'Kinakalkula ng app na Pag-unlad ang kamakailang bilis mo mula sa mga entry na nila-log mo. Mula roon, ipinapakita nito kung nauuna ka o nahuhuli, at ang araw na maaabot mo ang target mo kung magpapatuloy ka. Kapag may deadline ang goal, ipinapakita rin nito kung gaano karami ang kailangan mo bawat araw para matapos sa oras.' },
      { q: 'Gumagana ba ang app na Pag-unlad sa iPad at Mac?', a: 'Oo. Tumatakbo ito sa iPhone at iPad na may iOS 17 o mas bago at sa mga Mac na may macOS 14 Sonoma o mas bago, at nagsi-sync ang mga tracker mo sa pagitan ng mga ito sa pamamagitan ng iCloud.' },
      { q: 'Sa anong mga wika available ang app na Pag-unlad?', a: 'Sa 33 wika: Filipino, Ingles, Aleman, Arabe, Catalan, Chinese (Simplified at Traditional), Czech, Danish, Dutch, Espanyol, Finnish, Griyego, Hapones, Hebreo, Hindi, Hungarian, Indonesian, Italyano, Koreano, Malay, Norwegian, Polish, Portuges, Pranses, Romanian, Ruso, Slovak, Swedish, Thai, Turkish, Ukrainian at Vietnamese.' },
    ],
    ctaTitle: 'Simulang i-track ang mga goal mo',
    ctaBody: 'Available ang app na Pag-unlad sa iPhone, iPad at Mac.',
  },

  features: {
    meta: {
      title: 'Mga Feature: Forecast sa Layunin, Widget at Iba Pa | Pag-unlad',
      description: 'Mga forecast sa layunin, deadline na may bilis bawat araw, trend chart, widget, quick action, paalala at iCloud sync: lahat ng kaya ng app na Pag-unlad.',
    },
    h1: 'Lahat ng kayang gawin ng app na Pag-unlad',
    intro: 'Tina-track ng app na Pag-unlad ang kahit anong nabibilang at ipinapakita kung gaano ka na kalayo. Narito ang bawat feature, mula sa mga forecast sa layunin hanggang sa mga widget.',
    sections: [
      {
        title: 'Mga forecast sa layunin',
        body: 'Kinakalkula ng app na Pag-unlad ang bilis mo mula sa mga entry na nila-log mo, saka ipinapakita kung nauuna ka o nahuhuli at ang araw na maaabot mo ang target mo.',
        points: ['Ang kamakailang bilis mo, bawat araw o bawat linggo', 'Ilang araw kang nauuna o nahuhuli', 'Petsa ng pagtatapos na nag-a-update tuwing magla-log ka'],
        screen: 'forecast',
      },
      {
        title: 'Deadline at bilis bawat araw',
        body: 'Lagyan ng deadline ang goal mo at ipapakita ng app na Pag-unlad kung gaano karami ang eksaktong kailangan mo bawat araw para matapos sa oras.',
        points: ['Petsa ng simula at deadline para sa kahit anong goal', 'Ang bilis bawat araw mismo sa listahan ng mga tracker mo', 'Ilipat ang petsa at mag-a-update ang bilis'],
        screen: 'due-date',
      },
      {
        title: 'Mga trend at history',
        body: 'Nasa iisang lugar sa tracker page ang progreso mo, ang mga trend mo at bawat entry.',
        points: ['Mga chart ayon sa araw, linggo, buwan, taon o buong panahon', 'Bawat entry, kasama ang tala nito, handang i-edit', 'Nakamarka sa chart ang bawat reset'],
        screen: 'debt',
      },
      {
        title: 'Mga quick action',
        body: 'May dalawang quick action ang bawat tracker na nagdadagdag, nagbabawas o kumukumpleto sa isang tap, kaya ilang segundo lang ang pag-log.',
        points: ['Magdagdag o magbawas ng nakatakdang halaga, o mag-type ng sarili mong halaga', 'Kumpletuhin ang goal sa isang tap', 'Pindutin nang matagal ang tracker sa iPhone at iPad, o i-right-click ito sa Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Mga widget',
        body: 'Tingnan ang mga tracker mo sa Home Screen, Lock Screen at desktop ng Mac, at mag-log ng progreso mismo sa widget.',
        points: ['Mga bar o chart ng progreso, para sa isa o ilang tracker', 'Mga quick action mismo sa widget', 'Mga Lock Screen widget na nagpapakita ng progreso sa isang tingin'],
        screen: 'widgets',
      },
      {
        title: 'Mga goal na nagre-reset',
        body: 'Para sa mga target na umuulit, kusang nagsisimula ulit ang tracker at nananatili sa history nito ang bawat nakaraang period.',
        points: ['Reset araw-araw, linggo-linggo, buwan-buwan, quarterly o taun-taon', 'Piliin ang araw na nagsisimula ang linggo o buwan mo', 'Nananatili sa history mo ang mga nakaraang period'],
        screen: 'habits',
      },
    ],
    moreTitle: 'At marami pang iba',
    more: [
      { title: 'Mga unit na akma', body: 'Pera, oras, timbang, distansya, libro, pahina, baso, hakbang, o unit na ikaw mismo ang nagpangalan.' },
      { title: 'Mga paalala', body: 'Paalala na mag-log ng progreso araw-araw, linggo-linggo o sa mga araw na gusto mo.' },
      { title: 'Siri at Shortcuts', body: 'Dagdagan, bawasan o itakda ang halaga ng tracker, o tingnan ang progreso nito, nang hindi binubuksan ang app.' },
      { title: 'Mga kategorya at archive', body: 'I-grupo ang mga tracker sa mga kategorya, at i-archive ang mga natapos mo na.' },
      { title: 'I-personalize ito', body: 'Pumili ng kulay para sa bawat tracker, maliwanag o madilim na tema, at icon ng app.' },
      { title: 'iPhone, iPad at Mac', body: 'Naka-sync ang mga tracker mo sa lahat ng device mo sa pamamagitan ng iCloud.' },
      { title: 'I-share ang progreso mo', body: 'Mag-share ng card ng progreso ng kahit anong tracker, may kasamang chart kung gusto mo.' },
      { title: 'Import at export', body: 'I-save ang mga tracker mo sa isang file at ibalik ang mga ito sa kahit anong device.' },
    ],
  },

  support: {
    meta: {
      title: 'Help Center ng App na Pag-unlad: Mga Goal, Widget at Sync',
      description: 'Mga sagot sa karaniwang tanong tungkol sa app na Pag-unlad: pagdagdag ng tracker, deadline at forecast, widget, iCloud sync, mga pagbili at paano kami makokontak.',
    },
    h1: 'Help Center',
    intro: 'Mga sagot sa pinakakaraniwang tanong tungkol sa app na Pag-unlad. Kung wala rito ang tanong mo, sumulat sa amin at sasagot kami sa loob ng ilang araw.',
    jumpTo: 'Pumunta sa',
    sections: [
      {
        id: 'getting-started',
        title: 'Pagsisimula',
        faq: [
          { q: 'Paano ako magdadagdag ng tracker?', a: 'I-tap ang + sa tab na “Pag-unlad”. Bigyan ang tracker ng pangalan, unit, kasalukuyang halaga at target na halaga. Puwede ka ring magdagdag ng deadline, iskedyul ng reset, mga quick action, kategorya at mga kulay.' },
          { q: 'Paano ako magla-log ng progreso?', a: 'I-tap ang tracker para buksan ito at magdagdag ng entry na nagdadagdag, nagbabawas o nagtatakda ng halaga nito. Para mas mabilis, pindutin nang matagal ang tracker (o i-right-click ito sa Mac) para gamitin ang mga quick action nito, o gumamit ng widget.' },
          { q: 'Puwede bang pababa ang bilang ng goal sa halip na pataas?', a: 'Oo. Itakda ang target na mas mababa sa panimulang halaga, gaya ng timbang na babawasan o natitirang utang na babayaran, at tina-track ng app na Pag-unlad ang pagbaba.' },
          { q: 'Paano ko isasaayos ang mga tracker sa mga kategorya?', a: 'I-edit ang tracker at pumili ng kategorya, o gumawa ng mga kategorya sa “Mga Setting”. Para maging maayos ang listahan mo, i-archive ang mga tracker na natapos mo na; mananatili sila sa archive kasama ang history nila.' },
          { q: 'Saang mga device tumatakbo ang app na Pag-unlad?', a: 'Sa iPhone at iPad na may iOS 17 o mas bago, at sa mga Mac na may macOS 14 Sonoma o mas bago.' },
        ],
      },
      {
        id: 'goals',
        title: 'Mga goal, deadline at forecast',
        faq: [
          { q: 'Paano ako magse-set ng deadline?', a: 'I-edit ang tracker at sa “Timeframe”, magtakda ng petsa ng simula at deadline. Ipapakita ng app na Pag-unlad kung gaano karami ang kailangan mo bawat araw para matapos sa oras.' },
          { q: 'Paano kinakalkula ang bilis bawat araw?', a: 'Hinahati ng app na Pag-unlad ang natitira para maabot ang target mo sa bilang ng araw bago ang deadline. Para sa goal na nagre-reset, ginagamit nito ang mga araw na natitira bago ang susunod na reset.' },
          { q: 'Bakit wala pa akong nakikitang forecast?', a: 'Kailangan ng forecast ng target na halaga at mga entry sa hindi bababa sa tatlong magkakaibang araw para makalkula ang bilis mo. Ituloy lang ang pag-log at lalabas ito sa tracker page.' },
          { q: 'Ano ang nangyayari kapag nag-reset ang tracker?', a: 'Sa araw ng reset, babalik ang tracker sa panimulang halaga nito at magsisimula ng bagong period. Nananatili sa history nito ang mga naunang period, kaya makikita mo kung kumusta ang bawat isa.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Mga widget at Shortcuts',
        faq: [
          { q: 'Paano ako magdadagdag ng widget ng app na Pag-unlad?', a: 'Pindutin nang matagal ang bakanteng bahagi ng Home Screen mo, i-tap ang Edit, pagkatapos ang Add Widget, at piliin ang app na Pag-unlad. Para piliin ang mga tracker nito, pindutin nang matagal ang widget at piliin ang Edit Widget. Ipinapaliwanag ng Apple (sa Ingles) ang mga hakbang para sa [Home Screen at Lock Screen ng iPhone](https://support.apple.com/en-us/118610) at sa [desktop ng Mac](https://support.apple.com/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Wala ang app na Pag-unlad sa listahan ng mga widget', a: 'Buksan ang app na Pag-unlad kahit isang beses pagkatapos itong i-install, saka i-restart ang device mo.' },
          { q: 'Hindi nag-a-update ang widget ko', a: 'I-restart ang device mo, at siguraduhing pinakabagong bersyon ang app na Pag-unlad at ang iOS, iPadOS o macOS mo.' },
          { q: 'Puwede ko bang i-update ang tracker gamit ang Siri?', a: 'Oo. Nagdadagdag ang app na Pag-unlad ng mga action sa Shortcuts app na nagdadagdag, nagbabawas o nagtatakda ng halaga ng tracker at tumitingin sa progreso nito. Patakbuhin ang mga ito gamit ang Siri, mula sa Home Screen o sa sarili mong mga shortcut.' },
        ],
      },
      {
        id: 'sync',
        title: 'Sync at ang data mo',
        faq: [
          { q: 'Hindi nagsi-sync ang mga tracker ko sa pagitan ng mga device', a: 'Sa bawat device, tingnan kung naka-sign in ka gamit ang iisang Apple Account at kung naka-on ang app na Pag-unlad sa Settings > [pangalan mo] > iCloud > Saved to iCloud (sa Mac, System Settings > [pangalan mo] > iCloud). Siguraduhing may sapat kang iCloud storage, i-update ang app na Pag-unlad at ang software mo, at i-restart ang mga device mo.' },
          { q: 'Puwede ko bang i-back up ang mga tracker ko?', a: 'Oo. Sa “Mga Setting”, piliin ang “I-export ang mga Tracker” para i-save ang mga ito sa isang file, at ang “Mag-import ng mga Tracker” para ibalik ang mga ito sa kahit anong device.' },
          { q: 'Paano ko buburahin ang lahat ng data ko?', a: 'Sa “Mga Setting”, piliin ang “Burahin ang Lahat ng Data”. Binubura nito ang bawat tracker at entry at hindi na ito maibabalik, kaya mag-export muna ng backup kung baka kailanganin mo pa ang mga ito.' },
          { q: 'Kinokolekta ba ng app na Pag-unlad ang data ko?', a: 'Hindi kumokolekta ang app na Pag-unlad ng anumang impormasyong makapagpapakilala sa iyo. Nagsi-sync ang mga tracker mo sa sarili mong iCloud account. Basahin ang [privacy policy](/policies/) (sa Ingles) para sa mga detalye.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Mga pagbili',
        faq: [
          { q: 'Paano ko ire-restore ang isang pagbili?', a: 'Sa “Mga Setting”, buksan ang “Pag-unlad Premium” at i-tap ang “I-restore”. Siguraduhing naka-sign in ka sa App Store gamit ang Apple Account na ginamit mo sa pagbili.' },
          { q: 'Paano ko kakanselahin ang subscription?', a: 'Ang Apple ang namamahala sa mga subscription. Sa iPhone o iPad, buksan ang Settings, i-tap ang pangalan mo, pagkatapos ang Subscriptions. Magkansela nang hindi bababa sa 24 na oras bago ito mag-renew para hindi ka masingil sa susunod.' },
          { q: 'Gumagana ba ang Family Sharing?', a: 'Oo. Naka-on ang Family Sharing para sa bawat pagbili at subscription.' },
          { q: 'Paano ako makakakuha ng refund?', a: 'Ang Apple lang ang makakapagbigay ng refund, sa pamamagitan ng [reportaproblem.apple.com](https://reportaproblem.apple.com/). Kung may hindi gumagana, sumulat muna sa amin at gagawin namin ang lahat para maayos ito.' },
        ],
      },
    ],
    contactTitle: 'Kailangan mo pa ng tulong?',
    contactBody: 'Mag-email sa support@shayesapps.com para sa mga tanong, bug report o ideya. Binabasa namin ang bawat mensahe at sumasagot kami sa loob ng ilang araw.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Emergency Fund',
    debt: 'Utang sa Credit Card',
    books: 'Mga Nabasang Libro',
    distance: 'Kilometrong Tinakbo',
    water: 'Tubig',
    weight: 'Timbang',
    practice: 'Pag-aaral ng Korean',
    booksProgress: '{value} / {target} na libro',
    glassesProgress: '{value} / {target} baso',
    minutesProgress: '{value} / {target} minuto',
    perDay: '{amount}/araw',
    onTrack: 'Nasa iskedyul',
    daysAhead: 'Nauuna nang 14 na araw',
    due: 'Deadline: {date}',
    paceByDue: '{pace} para matapos sa {date}.',
    finishAtPace: 'Sa bilis mong {pace}, matatapos ka sa {date}.',
    recentPace: 'Kamakailang bilis',
    scopes: ['Araw', 'Linggo', 'Buwan', 'Taon', 'Lahat'],
    listLabel: 'Mga sample na tracker sa app na Pag-unlad',
  },

  screenAlt: {
    list: 'Ang listahan ng tracker sa app na Pag-unlad na may mga goal sa ipon, pagbabasa, pagtakbo at timbang',
    forecast: 'Isang goal sa ipon sa app na Pag-unlad, kasama ang forecast at petsa ng pagtatapos',
    'due-date': 'Isang reading goal na may deadline at ang bilis na kailangan para matapos sa oras',
    debt: 'Isang tracker sa pagbabayad ng utang, kasama ang trend chart at history nito',
    'quick-actions': 'Mga quick action sa isang tracker sa app na Pag-unlad',
    widgets: 'Mga widget ng app na Pag-unlad sa Home Screen ng iPhone',
    habits: 'Isang tracker ng tubig na nagsisimula ulit araw-araw',
  },

  labels: {
    readMore: 'Lahat ng feature',
    lastUpdated: 'Huling na-update',
    version: 'Bersyon',
  },
};

export default content;
