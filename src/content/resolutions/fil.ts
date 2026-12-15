// New Year's resolution pages, Filipino. Voice ("ka/mo", no "po"), terms and the
// app's name ("app na Pag-unlad" in sentences) match src/content/fil.ts. The drawn
// Add Tracker card uses the app's own Filipino labels and tracker names, and copy
// quotes the app's units as it shows them (“Libro”, “Pahina”, “Baso”, “Workout”).
// "52-week ipon challenge" is the name Filipinos know the savings challenge by.
// Weight guidance cites the NHS (UK) and the CDC (US).
// Search terms: New Year's resolution, paano tuparin, ipon challenge, mag-ipon,
// bayaran ang utang, reading goal, ilang baso ng tubig, magpapayat, habit tracker.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'New Year’s Resolution {year}: I-track at Tuparin | Pag-unlad',
      description: 'Gawing goal na nakikita ang mga resolution mo para sa {year}: may target, deadline at bilis para maabot ito. May template para sa ipon, pagbabasa, pagtakbo at iba pa.',
    },
    name: 'New Year’s resolution',
    h1: 'I-track ang New Year’s resolution mo at ituloy ito buong taon',
    intro: 'Bigyan ng numero at petsa ang bawat resolution. Ipinapakita ng app na Pag-unlad kung gaano ka na kalayo, gaano karami ang kailangan bawat araw, at kung nasa iskedyul ka para matapos pagsapit ng {date:12-31}.',
    whyTitle: 'Bakit nawawala ang mga resolution, at paano nakakatulong ang pag-track',
    whyBody: 'Karamihan sa mga resolution ay hindi natatapos sa isang desisyong sumuko. Unti-unti silang nawawala sa bawat araw na nalalaktawan, dahil walang nagpapakitang nahuhuli ka na hanggang sa pakiramdam mo ay huli na para humabol. Sa pag-track, nasa harap mo ang progreso mo araw-araw.',
    benefits: [
      { title: 'Numero, hindi hiling', body: 'Ang “magbasa nang mas madalas” ay nagiging 24 na libro pagsapit ng {date:12-31}. Sa malinaw na target, alam mo kung kailan masasabing tapos ka na.' },
      { title: 'Ang bilis mo ngayong araw', body: 'Kinakalkula ng app na Pag-unlad kung gaano karami ang kailangan mo bawat araw para matapos sa oras, at ina-update ito tuwing magla-log ka.' },
      { title: 'Laging nakikita', body: 'Dahil sa mga widget sa Home Screen at Lock Screen, nakikita mo ang mga resolution mo araw-araw.' },
    ],
    templatesTitle: 'Mga template ng resolution',
    templatesIntro: 'Magsimula sa isang handang goal, kasama ang mga halagang ilalagay sa app na Pag-unlad at ang kailangan bawat buwan, linggo at araw.',
    stepsTitle: 'I-set up ang mga resolution mo sa tatlong hakbang',
    steps: [
      { title: 'Pumili ng isa hanggang tatlong resolution', body: 'Mas natututukan mo ang mas kaunting goal. Magsimula sa mga pinakamahalaga ngayong taon.' },
      { title: 'Magdagdag ng tracker para sa bawat isa', body: 'Bigyan ito ng target at deadline na {date:12-31}, o target bawat araw o bawat linggo na kusang nagsisimula ulit.' },
      { title: 'Mag-log habang umuusad', body: 'Mag-tap ng quick action o widget tuwing may progreso ka, at silipin ang bilis mo minsan sa isang linggo.' },
    ],
    guideKicker: 'Gabay',
    guideTitle: 'Paano tuparin ang mga New Year’s resolution mo',
    guideBody: 'Walong habit na suportado ng pananaliksik para tumagal ang mga resolution lampas Enero.',
    guideLink: 'Basahin ang gabay',
    faqTitle: 'Mga tanong',
    faq: [
      { q: 'Paano ko ita-track ang mga New Year’s resolution ko?', a: 'Magdagdag ng tracker sa app na Pag-unlad para sa bawat resolution. Bigyan ito ng target, gaya ng 24 na libro o {money:5000}, at deadline sa katapusan ng taon. I-log ang progreso mo habang umuusad ka, at ipapakita ng app kung gaano ka na kalayo at gaano pa karami ang kailangan bawat araw.' },
      { q: 'Ano ang magandang New Year’s resolution?', a: 'Isang resolution na nasusukat. Sa halip na “mag-ipon nang mas marami”, pumili ng halaga at petsa. Natuklasan din ng isang malaking pag-aaral tungkol sa mga resolution na mas epektibo ang goal na magsimula ng isang bagay kaysa sa goal na itigil ang isang bagay, kaya mas mabuti ang “maglakad araw-araw” kaysa sa “huwag masyadong umupo”.' },
      { q: 'Paano kung mahuli ako?', a: 'Ituloy mo lang. Nag-a-update ang bilis mo bawat araw habang nagla-log ka, kaya lagi mong alam kung ano ang kailangan para makahabol. Kung hindi na akma ang target sa taon mo, baguhin ito o ilipat ang deadline. Mas mabuti ang maliit na goal na natapos mo kaysa sa malaking goal na binitawan mo.' },
      { q: 'Puwede ba akong mag-track ng resolution na umuulit araw-araw o linggo-linggo?', a: 'Oo. I-set ang tracker na mag-reset araw-araw, linggo-linggo o buwan-buwan, gaya ng 8 baso ng tubig bawat araw o 3 workout bawat linggo. Kusa itong nagsisimula ulit at nananatili sa history nito ang bawat nakaraang period.' },
      { q: 'Kailangan ko bang magsimula sa {date:01-01}?', a: 'Hindi. Puwedeng magsimula ang tracker sa kahit anong araw, at kinakalkula ang bilis nito mula sa mga araw na natitira sa iyo. Ayos lang kung magsisimula ka sa kalagitnaan ng Enero, o kahit sa Marso.' },
    ],
    ctaTitle: 'Simulan ang mga resolution mo para sa {year}',
    ctaBody: 'Available ang app na Pag-unlad sa iPhone, iPad at Mac.',
  },

  guide: {
    meta: {
      title: 'Paano Tuparin ang New Year’s Resolution sa {year} | Pag-unlad',
      description: 'Walong paraang suportado ng pananaliksik para tuparin ang New Year’s resolution lampas Enero: gawin itong nasusukat, planuhin ang bilis, i-track ito at bumawi.',
    },
    name: 'Paano tuparin',
    h1: 'Paano tuparin ang mga New Year’s resolution mo',
    intro: 'Sa isang malaking pag-aaral, 55% ng mga taong gumawa ng New Year’s resolution ang nagsabing natupad nila ito makalipas ang isang taon. Tutulungan ka ng walong habit na ito na mapabilang sa kanila.',
    sections: [
      {
        title: 'Gumawa ng mas kaunting resolution',
        body: ['Nag-aagawan ang bawat resolution sa iisang oras at lakas ng loob. Pumili ng isa hanggang tatlong pinakamahalaga ngayong taon at ibuhos ang buong atensyon mo sa mga ito. Puwede kang magdagdag kapag naging habit na ang mga nauna.'],
      },
      {
        title: 'Magsimula ng bagay sa halip na itigil ang isang bagay',
        body: ['Sa isang pag-aaral ng mahigit 1,000 tao, mas malamang na nagtagumpay makalipas ang isang taon ang mga may resolution na magsimula ng isang bagay kaysa sa mga sumusubok na itigil ang isang bagay: 59% laban sa 47% ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). Mas epektibo ang “maglakad araw-araw” kaysa sa “huwag masyadong umupo”.'],
      },
      {
        title: 'Gawin itong numero at petsa',
        body: ['Hiling lang ang “maging fit”. Ang “150 workout pagsapit ng {date:12-31}” ay goal na puwede mong suriin. Sinasabi ng target kung ano ang itsura ng tapos, at sinasabi ng petsa kung gaano ka kabilis dapat kumilos.'],
      },
      {
        title: 'Kalkulahin ang bilis',
        body: ['Hatiin ang target sa bilang ng linggo o araw na mayroon ka. Ang pag-iipon ng {money:5000} sa isang taon ay mga {money:96} bawat linggo, at ang pagbabasa ng 24 na libro ay mga 20 pahina bawat araw. Mas madaling kumilos sa numerong pang-araw-araw o pang-linggo kaysa sa pang-isang taon. Ginagawa ng app na Pag-unlad ang kalkulasyong ito para sa iyo at ina-update ito tuwing magla-log ka.'],
      },
      {
        title: 'I-track ang progreso mo',
        body: ['Natuklasan ng isang review ng 138 pag-aaral na mas malamang na maabot ng mga taong nagmo-monitor ng progreso nila ang kanilang mga goal, at mas malaki ang epekto kapag isinusulat nila o ibinabahagi ang progreso nila ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). I-log ang progreso mo sa sandaling magawa mo ito, habang sariwa pa.'],
      },
      {
        title: 'Planuhin kung kailan at saan',
        body: ['Pagpasyahan kung kailan ka eksaktong kikilos: “Pagkatapos ng hapunan, magbabasa ako nang 20 minuto.” Natuklasan ng isang review ng 94 na pag-aaral na may katamtaman hanggang malaking epekto sa pag-abot ng mga goal ang ganitong mga planong “kapag… gagawin ko…” ([Gollwitzer at Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Nakakatulong din ang paalala sa oras na iyon.'],
      },
      {
        title: 'Ilagay ito kung saan mo nakikita',
        body: ['Ang hindi nakikita ay nakakalimutan. Ilagay ang mga tracker mo sa widget sa Home Screen o Lock Screen, para makita mo kung kumusta ka tuwing hahawakan mo ang phone mo.'],
      },
      {
        title: 'Asahan ang pagsablay, at planuhin ang pagbawi',
        body: ['Lahat ay may araw na nakakalaktaw. Ang mahalaga ay ang gagawin mo pagkatapos: subukang huwag lumaktaw nang dalawang beses nang sunod. Kung mahuli ka, ipapakita ng bilis mo kung ano mismo ang kailangan para makahabol. At kung hindi na akma ang goal sa buhay mo, baguhin ang target o ang petsa sa halip na sumuko.'],
      },
    ],
    templatesTitle: 'Magsimula sa isang template',
  },

  templates: {
    savings: {
      meta: {
        title: 'Savings Goal: Mag-ipon ng {money:5000} sa {year} | Pag-unlad',
        description: 'Template ng resolution sa ipon: mag-ipon ng {money:5000} sa {year}, mga {money:96} bawat linggo. I-set up ito sa app na Pag-unlad at panoorin ang paglaki ng ipon mo.',
      },
      name: 'Mag-ipon ng pera',
      card: 'Mag-ipon ng {money:5000} bago matapos ang taon',
      h1: 'Mag-ipon ng {money:5000} sa {year}',
      intro: 'Isa ang savings goal sa pinakamadaling resolution na i-track, dahil numero ang bawat hulog. Narito kung paano ito i-set up, at ang kailangan bawat buwan, linggo at araw.',
      setup: 'Magdagdag ng tracker sa currency mo na may target na {money:5000} at deadline na {date:12-31}. Ipapakita ng app na Pag-unlad kung magkano ang kailangan mong itabi bawat araw para maabot ito, at nagla-log ng hulog sa isang tap ang dalawang quick action.',
      pace: [
        { label: 'Bawat buwan', value: '{money:417}' },
        { label: 'Bawat linggo', value: '{money:96}' },
        { label: 'Bawat araw', value: '{money:14}' },
      ],
      paceNote: 'Magsisimula ka ba pagkatapos ng {date:01-01}? Kinakalkula ng app na Pag-unlad ang bilis mula sa mga araw na natitira sa iyo.',
      tips: [
        { title: 'Bayaran muna ang sarili mo', body: 'Mag-set up ng automatic transfer sa araw ng sweldo, saka i-log ito sa app na Pag-unlad sa araw ding iyon.' },
        { title: 'I-log ang maliliit na panalo', body: 'Kasama ang perang natipid mo dahil hindi ka bumili nang padalos-dalos. Ilipat ito sa ipon mo at i-log.' },
        { title: 'Pangalanan ayon sa dahilan', body: 'Pangalanan ang tracker ayon sa layunin nito, gaya ng Emergency Fund o Bakasyon. Mas madaling panindigan ang goal na may dahilan.' },
      ],
      variant: { title: 'Subukan ang 52-week ipon challenge', body: 'Mag-ipon ng {money:1} sa unang linggo, {money:2} sa ikalawang linggo, at tuloy-tuloy hanggang {money:52} sa ika-52 linggo. Itakda ang target sa {money:1378}, ang kabuuan, at i-log ang halaga ng bawat linggo habang nag-iipon ka.' },
    },
    debt: {
      meta: {
        title: 'Debt Tracker: Bayaran ang Utang na {money:6000} sa {year} | Pag-unlad',
        description: 'Template ng resolution sa utang: bayaran ang {money:6000} sa {year} sa halagang {money:500} bawat buwan. I-track ang bawat bayad at alamin kung kailan ka magiging debt-free.',
      },
      name: 'Magbayad ng utang',
      card: 'Bayaran ang utang na {money:6000} sa loob ng isang taon',
      h1: 'Bayaran ang utang na {money:6000} sa {year}',
      intro: 'Isa sa pinakamagandang motibasyon ang makitang lumiliit ang balanse. I-track ang naibayad mo na, at bawat bayad ay nagpapausad sa progreso mo.',
      setup: 'Magdagdag ng tracker na nagbibilang pataas mula {money:0} hanggang sa halagang gusto mong bayaran, na may deadline na {date:12-31}, at i-log ang bawat bayad habang nagbabayad ka. Mas gusto mo bang makitang bumababa ang balanse? Itakda ang panimulang halaga sa utang mo ngayon at ang target sa {money:0}.',
      pace: [
        { label: 'Bawat buwan', value: '{money:500}' },
        { label: 'Bawat linggo', value: '{money:115}' },
        { label: 'Bawat araw', value: '{money:16}' },
      ],
      paceNote: 'Nagbabayad ka ba nang higit sa minimum? I-log din ang sobra, at panoorin ang paglapit ng petsa ng pagtatapos mo.',
      tips: [
        { title: 'Pumili ng paraan', body: 'Bayaran muna ang pinakamaliit na balanse para sa mabibilis na panalo (ang snowball method), o ang may pinakamataas na interes para mas kaunti ang kabuuang babayaran (ang avalanche method).' },
        { title: 'Isang tracker bawat utang', body: 'I-track nang hiwalay ang bawat card o loan, at i-grupo ang mga ito sa isang kategorya para makita silang lahat nang sabay.' },
        { title: 'Mag-log ng bayad sa araw ng sweldo', body: 'Napapanatili ang habit ng buwanang paalala sa araw ng sweldo.' },
      ],
      variant: { title: 'Debt-free pagsapit ng isang petsa', body: 'May petsa ka bang nasa isip, gaya ng bago lumipat ng bahay o bago ang kasal? Gawin itong deadline, at ipapakita ng app na Pag-unlad kung magkano ang kailangan mong bayaran bawat araw para umabot.' },
    },
    reading: {
      meta: {
        title: 'Reading Goal: Magbasa ng 24 na Libro sa {year} | Pag-unlad',
        description: 'Template ng resolution sa pagbabasa: magbasa ng 24 na libro sa {year}, dalawa bawat buwan. I-track ang bawat libro, tingnan ang bilis mo at kung nasa iskedyul ka.',
      },
      name: 'Magbasa ng mas maraming libro',
      card: 'Magbasa ng 24 na libro ngayong taon',
      h1: 'Magbasa ng 24 na libro sa {year}',
      intro: 'Ang dalawang libro bawat buwan ay aabot sa 24 pagsapit ng katapusan ng taon. I-track ang bawat librong natapos mo, at tingnan kung nauuna ka sa reading goal mo o kailangan mong bilisan.',
      setup: 'Magdagdag ng tracker na “Libro” ang unit, 24 ang target at {date:12-31} ang deadline. I-tap ang quick action tuwing may natatapos kang libro. Mas gusto mong bilangin ang mga pahina? Piliin ang “Pahina” bilang unit.',
      pace: [
        { label: 'Bawat buwan', value: '2 libro' },
        { label: 'Bawat linggo', value: 'Mga 140 pahina' },
        { label: 'Bawat araw', value: 'Mga 20 pahina' },
      ],
      paceNote: 'Batay ang bilang ng pahina sa librong may humigit-kumulang 300 pahina.',
      tips: [
        { title: 'Magbasa sa parehong oras araw-araw', body: 'Ang sampung pahina habang nagkakape sa umaga o bago matulog ay aabot sa isang libro bawat buwan.' },
        { title: 'Ihanda na ang susunod na libro', body: 'Piliin ang susunod mong babasahin bago mo matapos ang kasalukuyan, para walang puwang sa pagitan ng mga libro.' },
        { title: 'Bilangin ang mga audiobook', body: 'Kasama ang pakikinig. Pati na rin ang maikling libro na makakatulong na ibalik ka sa habit.' },
      ],
      variant: { title: 'Gawin itong pang-araw-araw na habit', body: 'Piliin ang “Pahina” bilang unit, itakda ang target sa 20 at i-set ang tracker na mag-reset araw-araw. Nagsisimula ito ulit tuwing umaga.' },
    },
    running: {
      meta: {
        title: 'Tumakbo ng {distance:1000} sa {year}: Running Goal | Pag-unlad',
        description: 'Tumakbo ng {distance:1000} sa {year}, mga {distance:19.2} bawat linggo. I-log ang bawat takbo, tingnan ang bilis mo at alamin kung kailan ka matatapos.',
      },
      name: 'Tumakbo nang mas madalas',
      card: 'Tumakbo ng {distance:1000} sa loob ng isang taon',
      h1: 'Tumakbo ng {distance:1000} sa {year}',
      intro: 'Parang ang dami ng {distance:1000} sa isang taon. Pero kapag hinati-hati, mga {distance:19.2} lang ito bawat linggo, o tatlo o apat na magaan na takbo. Narito kung paano ito i-track.',
      setup: 'Magdagdag ng tracker para sa distansya mo na may target na {distance:1000} at deadline na {date:12-31}. I-log ang bawat takbo gamit ang quick action para sa karaniwan mong distansya, o i-type ang eksaktong numero.',
      pace: [
        { label: 'Bawat buwan', value: '{distance:83.3}' },
        { label: 'Bawat linggo', value: '{distance:19.2}' },
        { label: 'Bawat araw', value: '{distance:2.7}' },
      ],
      paceNote: 'Karamihan ay hindi tumatakbo araw-araw, kaya bantayan ang lingguhang numero, at hayaang sabihin ng forecast mo kung nasa iskedyul ka.',
      tips: [
        { title: 'Dahan-dahang dagdagan', body: 'Maraming coach ang nagsasabing huwag magdagdag ng higit sa mga 10% sa lingguhang distansya mo sa bawat pagkakataon.' },
        { title: 'Pagpasyahan kung ano ang bibilangin', body: 'Puwedeng ibilang sa distance goal ang paglalakad, pag-hike at pagtakbo sa treadmill. Pagpasyahan agad kung ano ang isasama mo.' },
        { title: 'Maghanda para sa mga linggong pahinga', body: 'Dumarating ang bakasyon at sipon. Sa kaunting dagdag sa magagandang linggo, nauuna ka pa rin kapag kailangan mong magpahinga.' },
      ],
      variant: { title: 'Bilangin na lang ang mga takbo', body: 'Nagsisimula ka pa lang? Bilangin ang mga takbo, hindi ang distansya: piliin ang “Workout” bilang unit na may target na 150, mga tatlo bawat linggo.' },
    },
    water: {
      meta: {
        title: 'Water Tracker: Uminom ng 8 Baso ng Tubig Bawat Araw | Pag-unlad',
        description: 'Template ng resolution sa tubig: uminom ng 8 baso bawat araw gamit ang tracker na nagre-reset tuwing umaga. Mag-log ng baso sa isang tap mula sa widget o app.',
      },
      name: 'Uminom ng mas maraming tubig',
      card: '8 baso bawat araw, araw-araw',
      h1: 'Uminom ng 8 baso ng tubig bawat araw',
      intro: 'Ang pag-inom ng mas maraming tubig ay resolution na kaya mong mapagtagumpayan araw-araw. Bagong goal ang hatid ng tracker na nagre-reset tuwing umaga, at isang tap lang ang pag-log ng bawat baso.',
      setup: 'Magdagdag ng tracker na “Baso” ang unit at 8 ang target, at i-set itong mag-reset araw-araw. Dahil sa mga quick action para sa isa at dalawang baso, at sa widget sa Home Screen mo, isang tap lang ang pag-log.',
      pace: [
        { label: 'Bawat araw', value: '8 baso' },
        { label: 'Bawat linggo', value: '56 na baso' },
        { label: 'Sa isang taon', value: '{n:2920} baso' },
      ],
      paceNote: 'Karaniwang target ang walong baso, hindi patakaran. Nakadepende sa iyo kung gaano karami ang kailangan mo, kaya pumili ng numerong babagay sa iyo.',
      tips: [
        { title: 'Panatilihing nakikita ang bote', body: 'Ang punong bote sa mesa mo ang pinakamadaling paalala.' },
        { title: 'Iugnay sa mga bagay na ginagawa mo na', body: 'Isang baso paggising, isa sa bawat kain at isa pagdating sa bahay, at malapit mo nang maabot ang goal.' },
        { title: 'Mag-set ng paalala', body: 'Nasasalo ng paalala sa hapon ang mga araw na nakakalimot ka.' },
      ],
      variant: { title: 'Bilangin na lang ang mga bote', body: 'Sa bote ka ba umiinom? Gumawa ng sarili mong unit, gaya ng Bote, at itakda ang target sa dami ng boteng gusto mo bawat araw.' },
    },
    weight: {
      meta: {
        title: 'Weight Loss: Magbawas ng {weight:15|7} sa Anim na Buwan | Pag-unlad',
        description: 'Template ng resolution sa pagpapapayat: magbawas ng {weight:15|7} pagsapit ng {date:06-30} sa tuloy-tuloy na bilis. I-log ang timbang mo at tingnan kung nasa iskedyul ka.',
      },
      name: 'Magpapayat',
      card: 'Magbawas ng {weight:15|7} sa loob ng anim na buwan',
      h1: 'Magbawas ng {weight:15|7} sa loob ng anim na buwan',
      intro: 'Pinakamabisa ang weight goal kapag tuloy-tuloy ang bilis. I-log ang timbang mo minsan sa isang linggo, at ipapakita ng app na Pag-unlad kung gaano ka na kalayo at kung nasa iskedyul ka para sa petsa ng goal mo.',
      setup: 'Itakda ang panimulang halaga sa timbang mo ngayon at ang target sa timbang na gusto mong maabot. Mas mababa ang target, kaya pababa ang bilang ng tracker. Bigyan ito ng deadline na {date:06-30}, at i-log ang bawat pagtimbang gamit ang “I-update ang Halaga”.',
      pace: [
        { label: 'Sa anim na buwan', value: '{weight:15|7}' },
        { label: 'Bawat buwan', value: '{weight:2.5|1.2}' },
        { label: 'Bawat linggo', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Inirerekomenda ng mga health service gaya ng NHS (UK) at CDC (US) ang dahan-dahang bilis na mga 0.5 hanggang 1 kg bawat linggo. Kausapin ang doktor mo tungkol sa goal na tama para sa iyo.',
      tips: [
        { title: 'Magtimbang sa parehong araw bawat linggo', body: 'Tumataas at bumababa ang timbang araw-araw. Ang isang pagtimbang bawat linggo, sa parehong oras ng araw, ang nagpapakita ng totoong trend.' },
        { title: 'Tingnan ang trend, hindi ang isang araw', body: 'Ipinapakita ng chart sa tracker page ang direksyong tinatahak mo, na mas mahalaga kaysa sa anumang iisang entry.' },
        { title: 'I-track din ang mga habit', body: 'Magdagdag ng mga tracker para sa mga bagay na magdadala sa iyo roon, gaya ng workout bawat linggo o hakbang bawat araw.' },
      ],
      variant: { title: 'I-track na lang ang ginagawa mo', body: 'Kung hindi ka nagaganahan sa timbangan, i-track ang mga habit mo: workout bawat linggo, hakbang bawat araw o lutong-bahay na pagkain bawat linggo, bawat isa may sariling reset.' },
    },
    habits: {
      meta: {
        title: 'Habit Tracker: 3 Workout Bawat Linggo sa {year} | Pag-unlad',
        description: 'Template ng habit: mag-workout nang tatlong beses bawat linggo gamit ang tracker na nagre-reset linggo-linggo. Puwede rin sa meditation, piano o kahit anong habit.',
      },
      name: 'Bumuo ng habit',
      card: 'Mag-workout nang tatlong beses bawat linggo',
      h1: 'Mag-workout nang tatlong beses bawat linggo',
      intro: 'Nabubuo ang habit linggo-linggo. Maliit at malinaw na target ang hatid ng tracker na nagre-reset bawat linggo, at ipinapakita ng history nito ang bawat linggong naabot mo ito.',
      setup: 'Magdagdag ng tracker na “Workout” ang unit at 3 ang target, at i-set itong mag-reset linggo-linggo. Sa quick action na nagdadagdag ng isa, isang tap lang ang pag-log ng workout.',
      pace: [
        { label: 'Bawat linggo', value: '3 workout' },
        { label: 'Bawat buwan', value: 'Mga 13 workout' },
        { label: 'Sa isang taon', value: '156 na workout' },
      ],
      paceNote: 'Nananatili sa history ng tracker ang kabuuan ng bawat linggo, kaya puwede mong balikan ang bawat linggo ng isang buong taon.',
      tips: [
        { title: 'Magsimula nang mas maliit kaysa sa inaakala mo', body: 'Mas mabuti ang dalawang workout bawat linggo na hindi mo nilalaktawan kaysa sa lima na hindi mo kayang panindigan. Taasan ang target kapag madali na.' },
        { title: 'Ilagay ito sa calendar mo', body: 'Piliin ang mga araw at oras, at mag-set ng paalala para sa mga iyon.' },
        { title: 'Huwag lumaktaw nang dalawang beses', body: 'Maliit na sablay lang ang isang nalaktawang workout. Gawin ang susunod, at mananatiling nasa iskedyul ang habit.' },
      ],
      variant: { title: 'Ganito rin sa kahit anong habit', body: 'Mag-practice ng instrumento nang 150 minuto bawat linggo, mag-meditate nang 10 minuto bawat araw o mag-aral ng wika nang 5 araw bawat linggo. Piliin ang unit, ang target at kung gaano kadalas ito magre-reset.' },
    },
  },

  labels: {
    kicker: 'Template ng resolution',
    setupTitle: 'I-set up sa app na Pag-unlad',
    paceTitle: 'Ang kailangan',
    tipsTitle: 'Mga tip para manindigan',
    moreTitle: 'Iba pang template ng resolution',
    guideLink: 'Paano tuparin ang mga resolution mo',
  },

  // The app's own Filipino strings (Localizable.xcstrings): the Add Tracker screen,
  // the unit picker and the onboarding tracker names.
  app: {
    addTracker: 'Magdagdag ng Tracker',
    name: 'Pangalan',
    unit: 'Unit',
    initialValue: 'Panimulang Halaga',
    targetValue: 'Target na Halaga',
    dueDate: 'Deadline',
    start: 'Simula',
    resets: 'Reset',
    daily: 'Araw-araw',
    weekly: 'Linggo-linggo',
    quickActions: 'Mga Quick Action',
    addAmount: 'Magdagdag ng {amount}',
    units: { books: 'Libro', glasses: 'Baso', workouts: 'Workout', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Ipon', debt: 'Nabayarang Utang', books: 'Mga Nabasang Libro', water: 'Tubig', workouts: 'Mga Workout' },
  },
};

export default content;
