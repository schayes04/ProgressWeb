// Filipino copy. Voice: informal "ka/mo" without "po", as Filipino apps (and
// Google and Facebook in Filipino) write, with the English tech and money words
// Filipinos use every day: tracker, goal, target, due date, quick action, widget,
// Help Center, i-log, i-sync, mag-reset, emergency fund. Apple doesn't localize
// iOS or macOS into Filipino, so devices here run in English: in-app buttons and
// iOS labels both keep their English names (Settings, Add Widget, Subscriptions,
// Saved to iCloud). Counts follow spoken Filipino: "24 na libro" but "20 pahina"
// (a "na" linker after numbers that end in 4, 6 or 9, as CLDR does).
// Search terms: habit tracker, goal tracker, ipon, 52-week ipon challenge,
// utang, New Year's resolution, ilang baso ng tubig, magpapayat.

import type { SiteContent } from './types';
import resolutions from './resolutions/fil';
import calculators from './calculators/fil';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progress: Goal at Habit Tracker para sa iPhone, iPad at Mac',
      description: 'I-track ang ipon, utang, libro, workout at habits. Lagyan ng due date ang goal mo, at ipapakita ng Progress ang kailangan bawat araw at kung kailan ka matatapos.',
    },
    heroBefore: 'Ang goal tracker na nagpapakita ng ',
    heroAccent: 'araw na matatapos ka',
    heroAfter: '',
    intro: 'Abutin ang mga goal na itinakda mo ngayong taon. Tina-track ng Progress ang kahit anong nabibilang, mula ipon at libro hanggang kilometro at workout, at ipinapakita nito sa isang tingin kung gaano ka na kalayo.',
    heroChips: { savings: 'Ipon', debt: 'Pagbabayad ng utang', reading: 'Pagbabasa', running: 'Pagtakbo', water: 'Tubig', weight: 'Timbang', habits: 'Mga habit' },
    forecastKicker: 'Mga forecast at due date',
    forecastTitle: 'Alamin araw-araw kung on track ka',
    forecastBody: 'Lagyan ng due date ang goal mo at kakalkulahin ng Progress kung gaano karami ang kailangan mo bawat araw. Mag-log habang umuusad ka, at makikita mo kung nauuna ka o nahuhuli, at kung kailan ka matatapos.',
    forecastPoints: [
      { title: 'Mga goal forecast', body: 'Tingnan ang pace mo, kung nauuna ka o nahuhuli, at ang araw na maaabot mo ang target mo.' },
      { title: 'Due date at daily pace', body: 'Alamin kung gaano karami ang eksaktong kailangan mong gawin ngayon para matapos sa oras.' },
    ],
    trackTitle: 'I-track ang kahit anong nabibilang',
    trackIntro: 'Pera, oras, distansya, timbang, libro, pahina, baso ng tubig, hakbang, o yunit na ikaw mismo ang nagpangalan. Kung kaya mong bilangin, kaya itong i-track ng Progress.',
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
    widgetsTitle: 'Mag-log ng progress sa isang tap',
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
      { title: 'Mga yunit na akma', body: 'Pera, oras, timbang, distansya, libro, pahina, baso, hakbang o sarili mong yunit.' },
      { title: 'Mga paalala', body: 'Paalala na mag-log ng progress sa mga araw na gusto mo.' },
      { title: 'I-personalize ito', body: 'Mga category, kulay, theme at app icon.' },
      { title: 'iPhone, iPad at Mac', body: 'Naka-sync ang mga tracker mo sa lahat ng device mo sa pamamagitan ng iCloud.' },
    ],
    faqTitle: 'Mga tanong',
    faq: [
      { q: 'Ano ang puwede kong i-track sa Progress?', a: 'Kahit anong nabibilang: perang naipon o naibayad sa utang, mga libro o pahinang nabasa, kilometrong natakbo, mga workout, baso ng tubig, timbang, oras ng pagpapraktis o yunit na ikaw mismo ang nagpangalan. Bawat tracker ay may kasalukuyang value at target, at puwede itong magkaroon ng due date o mag-reset araw-araw, linggo-linggo, buwan-buwan, quarterly o taun-taon.' },
      { q: 'Paano gumagana ang mga goal forecast?', a: 'Kinakalkula ng Progress ang pace mo kamakailan mula sa mga entry na nila-log mo. Mula roon, ipinapakita nito kung nauuna ka o nahuhuli, at ang araw na maaabot mo ang target mo kung magpapatuloy ka. Kapag may due date ang goal, ipinapakita rin nito kung gaano karami ang kailangan mo bawat araw para matapos sa oras.' },
      { q: 'Gumagana ba ang Progress sa iPad at Mac?', a: 'Oo. Tumatakbo ang Progress sa iPhone at iPad na may iOS 17 o mas bago at sa mga Mac na may macOS 14 Sonoma o mas bago, at nagsi-sync ang mga tracker mo sa pagitan ng mga ito sa pamamagitan ng iCloud.' },
      { q: 'Sa anong mga wika available ang Progress?', a: 'Ingles, Aleman, Pranses, Espanyol (Spain at Mexico), Portuges (Brazil), Ruso, Hapones, Koreano, at Simplified at Traditional Chinese. Wala pang Filipino ang app, kaya sa Ingles mo ito makikita.' },
    ],
    ctaTitle: 'Simulang i-track ang mga goal mo',
    ctaBody: 'Progress para sa iPhone, iPad at Mac.',
  },

  features: {
    meta: {
      title: 'Mga Feature: Goal Forecast, Widget at Iba Pa | Progress',
      description: 'Mga goal forecast, due date na may daily pace, trend chart, widget, quick action, paalala at iCloud sync. Narito ang lahat ng kayang gawin ng Progress.',
    },
    h1: 'Lahat ng kayang gawin ng Progress',
    intro: 'Tina-track ng Progress ang kahit anong nabibilang at ipinapakita kung gaano ka na kalayo. Narito ang bawat feature, mula sa mga goal forecast hanggang sa mga widget.',
    sections: [
      {
        title: 'Mga goal forecast',
        body: 'Kinakalkula ng Progress ang pace mo mula sa mga entry na nila-log mo, saka ipinapakita kung nauuna ka o nahuhuli at ang araw na maaabot mo ang target mo.',
        points: ['Ang pace mo kamakailan, bawat araw o bawat linggo', 'Ilang araw kang nauuna o nahuhuli', 'Petsa ng pagtatapos na nag-a-update tuwing magla-log ka'],
        screen: 'forecast',
      },
      {
        title: 'Due date at daily pace',
        body: 'Lagyan ng due date ang goal mo at ipapakita ng Progress kung gaano karami ang eksaktong kailangan mo bawat araw para matapos sa oras.',
        points: ['Start date at due date para sa kahit anong goal', 'Ang daily pace mismo sa listahan ng mga tracker mo', 'Ilipat ang petsa at mag-a-update ang pace'],
        screen: 'due-date',
      },
      {
        title: 'Mga trend at history',
        body: 'Nasa iisang lugar sa tracker page ang progress mo, ang mga trend mo at bawat entry.',
        points: ['Mga chart ayon sa araw, linggo, buwan, taon o buong panahon', 'Bawat entry, kasama ang note nito, handang i-edit', 'Nakamarka sa chart ang bawat reset'],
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
        body: 'Tingnan ang mga tracker mo sa Home Screen, Lock Screen at desktop ng Mac, at mag-log ng progress mismo sa widget.',
        points: ['Mga progress bar o chart, para sa isa o ilang tracker', 'Mga quick action mismo sa widget', 'Mga Lock Screen widget na nagpapakita ng progress sa isang tingin'],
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
      { title: 'Mga yunit na akma', body: 'Pera, oras, timbang, distansya, libro, pahina, baso, hakbang, o yunit na ikaw mismo ang nagpangalan.' },
      { title: 'Mga paalala', body: 'Paalala na mag-log ng progress araw-araw, linggo-linggo o sa mga araw na gusto mo.' },
      { title: 'Siri at Shortcuts', body: 'Dagdagan, bawasan o i-set ang tracker, o tingnan ang progress nito, nang hindi binubuksan ang app.' },
      { title: 'Mga category at archive', body: 'I-grupo ang mga tracker sa mga category, at i-archive ang mga natapos mo na.' },
      { title: 'I-personalize ito', body: 'Pumili ng kulay para sa bawat tracker, light o dark na theme, at app icon.' },
      { title: 'iPhone, iPad at Mac', body: 'Naka-sync ang mga tracker mo sa lahat ng device mo sa pamamagitan ng iCloud.' },
      { title: 'I-share ang progress mo', body: 'Mag-share ng card ng progress ng kahit anong tracker, may kasamang chart kung gusto mo.' },
      { title: 'Import at export', body: 'I-save ang mga tracker mo sa isang file at ibalik ang mga ito sa kahit anong device.' },
    ],
  },

  support: {
    meta: {
      title: 'Help Center ng Progress: Mga Goal, Widget at Sync',
      description: 'Mga sagot sa karaniwang tanong tungkol sa Progress: pagdagdag ng tracker, due date at forecast, mga widget, iCloud sync, mga pagbili at paano kami makokontak.',
    },
    h1: 'Help Center',
    intro: 'Mga sagot sa pinakakaraniwang tanong tungkol sa Progress. Kung wala rito ang tanong mo, sumulat sa amin at sasagot kami sa loob ng ilang araw.',
    jumpTo: 'Pumunta sa',
    sections: [
      {
        id: 'getting-started',
        title: 'Pagsisimula',
        faq: [
          { q: 'Paano ako magdadagdag ng tracker?', a: 'I-tap ang + sa Progress tab. Bigyan ang tracker ng pangalan, yunit, kasalukuyang value at Target Value. Puwede ka ring magdagdag ng due date, iskedyul ng reset, mga quick action, category at mga kulay.' },
          { q: 'Paano ako magla-log ng progress?', a: 'I-tap ang tracker para buksan ito at magdagdag ng entry na nagdadagdag, nagbabawas o nagse-set ng value nito. Para mas mabilis, pindutin nang matagal ang tracker (o i-right-click ito sa Mac) para gamitin ang mga quick action nito, o gumamit ng widget.' },
          { q: 'Puwede bang pababa ang bilang ng goal sa halip na pataas?', a: 'Oo. Itakda ang target na mas mababa sa initial value, gaya ng timbang na babawasan o natitirang utang na babayaran, at tina-track ng Progress ang pagbaba.' },
          { q: 'Paano ko isasaayos ang mga tracker sa mga category?', a: 'I-edit ang tracker at pumili ng category, o gumawa ng mga category sa Settings. Para maging maayos ang listahan mo, i-archive ang mga tracker na natapos mo na; mananatili sila sa archive kasama ang history nila.' },
          { q: 'Saang mga device tumatakbo ang Progress?', a: 'Sa iPhone at iPad na may iOS 17 o mas bago, at sa mga Mac na may macOS 14 Sonoma o mas bago.' },
        ],
      },
      {
        id: 'goals',
        title: 'Mga goal, due date at forecast',
        faq: [
          { q: 'Paano ako magse-set ng due date?', a: 'I-edit ang tracker at mag-set ng timeframe na may start date at due date. Ipapakita ng Progress kung gaano karami ang kailangan mo bawat araw para matapos sa oras.' },
          { q: 'Paano kinakalkula ang daily pace?', a: 'Hinahati ng Progress ang natitira para maabot ang target mo sa bilang ng araw bago ang due date. Para sa goal na nagre-reset, ginagamit nito ang mga araw na natitira bago ang susunod na reset.' },
          { q: 'Bakit wala pa akong nakikitang forecast?', a: 'Kailangan ng forecast ng target value at mga entry sa hindi bababa sa tatlong magkakaibang araw para makalkula ang pace mo. Ituloy lang ang pag-log at lalabas ito sa tracker page.' },
          { q: 'Ano ang nangyayari kapag nag-reset ang tracker?', a: 'Sa araw ng reset, babalik ang tracker sa initial value nito at magsisimula ng bagong period. Nananatili sa history nito ang mga naunang period, kaya makikita mo kung kumusta ang bawat isa.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Mga widget at Shortcuts',
        faq: [
          { q: 'Paano ako magdadagdag ng Progress widget?', a: 'Pindutin nang matagal ang bakanteng bahagi ng Home Screen mo, i-tap ang Edit, pagkatapos ang Add Widget, at piliin ang Progress. Para piliin ang mga tracker nito, pindutin nang matagal ang widget at piliin ang Edit Widget. Ipinapaliwanag ng Apple (sa Ingles) ang mga hakbang para sa [Home Screen at Lock Screen ng iPhone](https://support.apple.com/en-us/118610) at sa [desktop ng Mac](https://support.apple.com/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Wala ang Progress sa listahan ng mga widget', a: 'Buksan ang Progress kahit isang beses pagkatapos itong i-install, saka i-restart ang device mo.' },
          { q: 'Hindi nag-a-update ang widget ko', a: 'I-restart ang device mo, at siguraduhing pinakabagong bersyon ang Progress at ang iOS, iPadOS o macOS mo.' },
          { q: 'Puwede ko bang i-update ang tracker gamit ang Siri?', a: 'Oo. Nagdadagdag ang Progress ng mga action sa Shortcuts app na nagdadagdag, nagbabawas o nagse-set ng value ng tracker at tumitingin sa progress nito. Patakbuhin ang mga ito gamit ang Siri, mula sa Home Screen o sa sarili mong mga shortcut.' },
        ],
      },
      {
        id: 'sync',
        title: 'Sync at ang data mo',
        faq: [
          { q: 'Hindi nagsi-sync ang mga tracker ko sa pagitan ng mga device', a: 'Sa bawat device, tingnan kung naka-sign in ka gamit ang iisang Apple Account at kung naka-on ang Progress sa Settings > [pangalan mo] > iCloud > Saved to iCloud (sa Mac, System Settings > [pangalan mo] > iCloud). Siguraduhing may sapat kang iCloud storage, i-update ang Progress at ang software mo, at i-restart ang mga device mo.' },
          { q: 'Puwede ko bang i-back up ang mga tracker ko?', a: 'Oo. Sa Settings, piliin ang Export Trackers para i-save ang mga ito sa isang file, at Import Trackers para ibalik ang mga ito sa kahit anong device.' },
          { q: 'Paano ko buburahin ang lahat ng data ko?', a: 'Sa Settings, piliin ang Delete All Data. Binubura nito ang bawat tracker at entry at hindi na ito maibabalik, kaya mag-export muna ng backup kung baka kailanganin mo pa ang mga ito.' },
          { q: 'Kinokolekta ba ng Progress ang data ko?', a: 'Hindi kumokolekta ang Progress ng anumang impormasyong makapagpapakilala sa iyo. Nagsi-sync ang mga tracker mo sa sarili mong iCloud account. Basahin ang [privacy policy](/policies/) (sa Ingles) para sa mga detalye.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Mga pagbili',
        faq: [
          { q: 'Paano ko ire-restore ang isang pagbili?', a: 'Sa Settings, buksan ang Progress Premium at i-tap ang Restore. Siguraduhing naka-sign in ka sa App Store gamit ang Apple Account na ginamit mo sa pagbili.' },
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
    debt: 'Bayaran ang Credit Card',
    books: 'Mga Librong Nabasa',
    distance: 'Kilometrong Natakbo',
    water: 'Tubig',
    weight: 'Timbang',
    practice: 'Pagpapraktis ng Espanyol',
    booksProgress: '{value} / {target} books',
    glassesProgress: '{value} / {target} glasses',
    minutesProgress: '{value} / {target} minutes',
    perDay: '{amount}/day',
    onTrack: 'On track',
    daysAhead: '14 days ahead',
    due: 'Due {date}',
    paceByDue: '{pace} to finish by {date}.',
    finishAtPace: 'At your pace of {pace} you’ll finish {date}.',
    recentPace: 'Recent pace',
    scopes: ['Day', 'Week', 'Month', 'Year', 'All-Time'],
    listLabel: 'Mga sample na tracker sa Progress',
  },

  screenAlt: {
    list: 'Ang listahan ng tracker sa Progress na may mga goal sa ipon, pagbabasa, pagtakbo at timbang',
    forecast: 'Isang goal sa ipon sa Progress, kasama ang forecast at petsa ng pagtatapos',
    'due-date': 'Isang reading goal na may due date at ang pace na kailangan para matapos sa oras',
    debt: 'Isang tracker sa pagbabayad ng utang, kasama ang trend chart at history nito',
    'quick-actions': 'Mga quick action sa isang tracker sa Progress',
    widgets: 'Mga Progress widget sa Home Screen ng iPhone',
    habits: 'Isang tracker ng tubig na nagsisimula ulit araw-araw',
  },

  labels: {
    readMore: 'Lahat ng feature',
    lastUpdated: 'Huling na-update',
    version: 'Bersyon',
  },
};

export default content;
