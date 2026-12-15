// Free calculators, Filipino. Voice ("ka/mo", no "po"), terms and the app's name
// ("app na Pag-unlad" in sentences) match src/content/fil.ts; the drawn Add Tracker
// card uses the app's own Filipino labels.
// Snowball and avalanche keep their English names, as Filipino personal finance
// writing does. Counts take the "na" linker after numbers that end in 4, 6 or 9
// (the "other" plural category): "24 na libro", "20 pahina".
// Water guidance cites the US National Academies (2004); weight guidance follows
// the NHS (UK) and the CDC (US).
// Search terms: savings calculator, magkano ang iipunin, debt snowball,
// reading goal, ilang baso ng tubig sa isang araw, target na timbang.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Libreng Calculator para sa Ipon, Utang at Iba Pa | Pag-unlad',
      description: 'Mga libreng calculator: magkano ang iipunin, kailan ka magiging debt-free, ilang pahina bawat araw, lingguhang takbo, tubig bawat araw at target na timbang.',
    },
    name: 'Mga calculator',
    h1: 'Mga libreng goal calculator',
    intro: 'Gawing plano ang goal mo. Kinakalkula ng bawat calculator ang kailangan bawat buwan, linggo o araw, at ipinapakita kung paano ito i-track sa app na Pag-unlad.',
    resolutionsTitle: 'Nagpaplano ka ba ng mga New Year’s resolution mo?',
    resolutionsBody: 'May katapat na template ng resolution ang bawat calculator, kasama ang mga halagang ilalagay sa app na Pag-unlad at mga tip para manindigan.',
    resolutionsLink: 'Tingnan ang mga template ng resolution',
    ctaTitle: 'Abutin ang mga goal mo gamit ang app na Pag-unlad',
    ctaBody: 'Available ang app na Pag-unlad sa iPhone, iPad at Mac.',
  },

  fromResolutions: {
    title: 'Kalkulahin ang sarili mong mga numero',
    body: 'Mga libreng calculator para sa pag-iipon, pagbabayad ng utang, pagbabasa, pagtakbo, pag-inom ng tubig at pag-abot sa target na timbang.',
  },

  savings: {
    meta: {
      title: 'Savings Calculator: Magkano ang Iipunin Bawat Buwan? | Pag-unlad',
      description: 'Alamin kung magkano ang iipunin bawat buwan, linggo at araw para sa savings goal mo sa takdang petsa, may interes man o wala. Saka i-track sa app na Pag-unlad.',
    },
    name: 'Calculator ng ipon',
    card: 'Magkano ang iipunin bawat buwan para maabot ang goal sa takdang petsa',
    h1: 'Calculator ng savings goal',
    intro: 'Ilagay kung magkano ang gusto mong ipunin at kung kailan mo ito kailangan. Tingnan ang kailangan bawat buwan, linggo at araw, at mag-set up ng tracker para maabot ito.',
    templateCta: 'Gumawa ng sarili mong plano sa pag-iipon gamit ang calculator',
    trackBody: 'Magdagdag ng tracker na may mga halagang ito. Ipinapakita ng app na Pag-unlad kung magkano ang itatabi bawat araw, ina-update ito tuwing magla-log ka ng hulog, at sinasabi kung nasa iskedyul ka.',
    howTitle: 'Paano gumagana ang calculator',
    how: [
      'Kinukuha nito ang natitira pang iipunin, ang goal mo bawas ang naipon mo na, at hinahati ito sa panahon hanggang sa petsa ng goal mo. Ang pag-iipon ng {money:5000} mula {date:01-01} hanggang {date:12-31} ay mga {money:417} bawat buwan, {money:96} bawat linggo o {money:14} bawat araw.',
      'Kapag naglagay ka ng interes, ipinapalagay ng calculator na buwan-buwan itong ibinibigay at nananatili sa account, kaya bahagyang mas kaunti ang kailangan mong ilagay. Ni-round up ang mga halaga para matapos ka sa oras.',
    ],
    faq: [
      { q: 'Magkano ang dapat kong ipunin bawat buwan?', a: 'Kunin ang goal mo, ibawas ang naipon mo na, at hatiin sa bilang ng buwang natitira. Ginagawa ito ng calculator para sa iyo, at ipinapakita rin ang lingguhan at araw-araw na halaga, na puwedeng mas madaling sundin.' },
      { q: 'Paano mag-ipon ng {money:5000} sa isang taon?', a: 'Magtabi ng mga {money:417} bawat buwan, {money:96} bawat linggo o {money:14} bawat araw. Sa automatic transfer tuwing sweldo, kusang nangyayari ang pag-iipon, at ipinapakita ng tracker sa app na Pag-unlad kung nauuna ka o nahuhuli.' },
      { q: 'Paano kung huli akong nagsimula o may nalaktawang buwan?', a: 'Baguhin ang petsa ng simula, at kakalkulahin ng calculator ang bagong halaga mula sa natitirang panahon. Sa app na Pag-unlad, nag-a-update ang bilis bawat araw tuwing magla-log ka, kaya lagi mong alam ang kailangan para makahabol.' },
    ],
    fields: {
      goal: 'Goal sa ipon',
      saved: 'Naipon na',
      rate: 'Interes',
      rateHint: 'Ang taunang interes (APY) ng savings account mo.',
    },
    out: {
      label: 'Ipunin bawat buwan',
      sentence: 'Mag-ipon ng {month} bawat buwan, simula {start}, para maabot ang {goal} pagsapit ng {due}.',
      interest: 'Kinitang interes',
      done: 'Naipon mo na ang {goal}. Panahon na ba para sa mas malaking goal?',
    },
  },

  debt: {
    meta: {
      title: 'Calculator ng Utang: Snowball o Avalanche? | Pag-unlad',
      description: 'Ikumpara ang snowball at avalanche method sa pagbabayad ng utang: alamin kung kailan ka magiging debt-free, magkano ang interes at aling utang ang uunahin.',
    },
    name: 'Calculator sa pagbabayad ng utang',
    card: 'Snowball o avalanche: kailan ka magiging debt-free',
    h1: 'Calculator sa pagbabayad ng utang: snowball o avalanche',
    intro: 'Ilista ang mga utang mo at kung magkano ang kaya mong ibayad bawat buwan. Tingnan kung kailan ka magiging debt-free sa bawat paraan, magkano ang babayaran mong interes, at aling utang ang uunahin.',
    templateCta: 'Ikumpara ang snowball at avalanche gamit ang calculator sa pagbabayad ng utang',
    trackBody: 'Magdagdag ng tracker na may mga halagang ito at i-log ang bawat bayad habang nagbabayad ka. Ipinapakita ng app na Pag-unlad kung gaano ka na kalayo at kung nasa iskedyul ka para sa petsa ng pagiging debt-free mo. Mas gusto mong sundan nang hiwalay ang bawat utang? Magdagdag ng isang tracker bawat utang at i-grupo ang mga ito sa isang kategorya.',
    howTitle: 'Snowball o avalanche?',
    how: [
      'Parehong binabayaran ng dalawang paraan ang minimum ng bawat utang at inilalaan ang natitira sa buwanang budget mo sa iisang utang sa bawat pagkakataon. Kapag bayad na ang utang na iyon, napupunta ang bayad nito sa susunod, kaya pareho ang halagang binabayaran mo bawat buwan hanggang maging debt-free ka.',
      'Inuuna ng snowball method ang pinakamaliit na balanse. Mas maaga mong natatapos ang una mong utang, at nakakatulong ang mabibilis na panalong iyon para magpatuloy ang maraming tao. Inuuna naman ng avalanche method ang pinakamataas na interes, kaya mas kaunti ang kabuuang interes na binabayaran mo.',
      'Idinadagdag ng calculator ang interes ng bawat utang buwan-buwan at ipinapalagay na hindi ka na mangungutang pa. Puwedeng bahagyang iba ang eksaktong numero ng nagpapautang sa iyo.',
    ],
    faq: [
      { q: 'Ano ang debt snowball method?', a: 'Binabayaran mo ang minimum ng bawat utang at inilalaan ang anumang sobrang pera sa pinakamaliit na balanse. Kapag bayad na ito, napupunta ang bayad nito sa susunod na pinakamaliit, kaya lumalaki ang mga bayad mo na parang snowball.' },
      { q: 'Ano ang debt avalanche method?', a: 'Binabayaran mo ang minimum ng bawat utang at inilalaan ang anumang sobrang pera sa utang na may pinakamataas na interes. Ito ang may pinakamababang kabuuang interes, dahil inuuna ang pinakamahal na utang.' },
      { q: 'Aling paraan ang mas mabuti?', a: 'Pareho o mas mababa ang interes sa avalanche method. Mas mabilis na panalo naman ang hatid ng snowball method. Ang pinakamagandang paraan ay ang kaya mong panindigan, kaya kung maliit lang ang diperensya sa interes, baka sulit ang maagang panalo.' },
    ],
    fields: {
      debts: 'Mga utang mo',
      name: 'Pangalan',
      balance: 'Balanse',
      rate: 'Interes',
      minimum: 'Minimum na bayad',
      samples: ['Utang sa credit card', 'Hulugang kotse', 'Salary loan'],
      newName: 'Utang {n}',
      add: 'Magdagdag ng utang',
      remove: 'Alisin ang {name}',
      extra: 'Dagdag na bayad bawat buwan',
      extraHint: 'Bukod pa sa mga minimum na bayad mo.',
    },
    out: {
      budget: 'Kabuuang {amount} ang binabayaran mo bawat buwan.',
      snowball: 'Snowball method',
      snowballHint: 'Pinakamaliit na balanse muna',
      avalanche: 'Avalanche method',
      avalancheHint: 'Pinakamataas na interes muna',
      debtFree: 'Bayad na lahat',
      time: 'Tagal',
      interest: 'Kabuuang interes',
      first: 'Unang utang na nabayaran',
      order: 'Pagkakasunod',
      saves: 'Makakatipid ka ng {amount} sa interes sa avalanche method.',
      sooner: 'Mas maaga nang {time} mababayaran ng snowball method ang una mong utang.',
      same: 'Sa parehong pagkakasunod binabayaran ng dalawang paraan ang mga utang na ito, kaya pareho ang resulta.',
      never: 'Hindi natatakpan ng mga bayad na ito ang interes, kaya patuloy na lumalaki ang balanse. Taasan ang dagdag na bayad o ang mga minimum na bayad.',
      tooLong: 'Sa ganitong mga bayad, aabutin ito nang mahigit 50 taon. Subukan ang mas malaking dagdag na bayad.',
      incomplete: 'Maglagay ng balanse, interes at minimum na bayad para sa bawat utang.',
    },
  },

  reading: {
    meta: {
      title: 'Reading Goal Calculator: Ilang Pahina Bawat Araw? | Pag-unlad',
      description: 'Alamin kung ilang pahina bawat araw ang kailangan para maabot ang reading goal mo, 12, 24 o 52 libro man ngayong taon, at gaano katagal iyon bawat araw.',
    },
    name: 'Calculator ng reading goal',
    card: 'Ilang pahina bawat araw para maabot ang goal mo sa libro',
    h1: 'Calculator ng reading goal',
    intro: 'Ilagay kung ilang libro ang gusto mong basahin at hanggang kailan. Tingnan kung ilang pahina bawat araw ang kailangan, gaano katagal iyon, at gaano kadalas kang makakatapos ng libro.',
    templateCta: 'Kalkulahin ang pahina mo bawat araw gamit ang calculator ng reading goal',
    trackBody: 'Magdagdag ng tracker na may mga halagang ito at i-tap ang quick action tuwing may natatapos kang libro. Ipinapakita ng app na Pag-unlad kung nauuna ka sa reading goal mo o kailangan mong bilisan.',
    howTitle: 'Paano gumagana ang calculator',
    how: [
      'Pinararami nito ang bilang ng librong natitira sa karaniwang dami ng pahina ng mga ito, saka hinahati ang kabuuang pahina sa bilang ng araw hanggang sa petsa ng goal mo. Ang pagbabasa ng 24 na libro na tig-300 pahina sa isang taon ay {n:7200} pahina, o mga 20 pahina bawat araw.',
      'Nagmumula ang oras ng pagbabasa sa bilis mong magbasa. Relaks na bilis ang 40 pahina bawat oras para sa karaniwang nobela; orasan ang sarili mo nang sampung minuto para malaman ang sa iyo.',
    ],
    faq: [
      { q: 'Ilang pahina bawat araw para makabasa ng 52 libro sa isang taon?', a: 'Mga 43 pahina bawat araw, kung 300 pahina ang karaniwang haba ng mga libro mo. Sa 40 pahina bawat oras, mahigit isang oras iyon bawat araw.' },
      { q: 'Ilang libro ang kaya kong basahin sa isang taon?', a: 'Ang pagbabasa ng 20 pahina bawat araw ay aabot sa mga 24 na librong tig-300 pahina sa isang taon. Ang sampung pahina bawat araw ay mga 12 libro.' },
      { q: 'Kasama ba ang mga audiobook?', a: 'Goal mo ito, kaya ikaw ang magpapasya. Maraming mambabasa ang nagbibilang nito. I-log ang mga ito sa parehong tracker, o magdagdag ng pangalawa para sa pakikinig.' },
    ],
    fields: {
      books: 'Mga librong babasahin',
      pages: 'Pahina bawat libro',
      read: 'Mga librong nabasa na',
      speed: 'Bilis ng pagbasa',
      speedHint: 'Pahina bawat oras.',
    },
    out: {
      label: 'Basahin bawat araw',
      sentence: 'Magbasa ng {pages} bawat araw para matapos ang {books} pagsapit ng {due}.',
      minutes: 'Oras ng pagbabasa bawat araw',
      month: 'Libro bawat buwan',
      everyBook: 'Isang libro bawat',
      done: 'Nabasa mo na ang {books}. Panahon na ba para sa mas malaking goal?',
    },
  },

  running: {
    meta: {
      title: 'Running Goal Calculator: Planuhin ang Distansya Mo | Pag-unlad',
      description: 'Gawing lingguhang distansya at distansya bawat takbo ang running goal mo sa isang taon, gaya ng {distance:1000}, kasama ang planong ligtas na pagdagdag.',
    },
    name: 'Calculator ng running goal',
    card: 'Lingguhang distansya para sa running goal mo sa isang taon',
    h1: 'Calculator ng running goal',
    intro: 'Ilagay ang distance goal mo at kung gaano ka kadalas tumakbo. Tingnan kung gaano kalayo ang kailangan bawat linggo at bawat takbo, at kung paano ka unti-unting aabot doon.',
    templateCta: 'Planuhin ang lingguhang distansya mo gamit ang calculator ng running goal',
    trackBody: 'Magdagdag ng tracker na may mga halagang ito at i-log ang bawat takbo gamit ang quick action. Ipinapakita ng app na Pag-unlad ang bilis mo at kung nasa iskedyul ka para matapos sa oras.',
    howTitle: 'Paano gumagana ang calculator',
    how: [
      'Hinahati nito ang natitirang distansya sa bilang ng linggo hanggang sa petsa ng goal mo, saka sa bilang ng takbo mo bawat linggo. Ang pagtakbo ng {distance:1000} sa isang taon ay mga {distance:19.2} bawat linggo, o {distance:6.4} bawat takbo kung tatlong beses kang tumatakbo bawat linggo.',
      'Mas kaunti pa ba ang tinatakbo mo ngayon? Ilagay ang kasalukuyan mong lingguhang distansya para sa planong unti-unting pagdagdag. Maraming coach ang nagsasabing huwag magdagdag ng higit sa mga 10% bawat linggo, kaya ganoon ang pagtaas ng plano, saka ito mananatili sa lingguhang distansyang magdadala pa rin sa iyo sa goal mo sa oras.',
    ],
    faq: [
      { q: 'Gaano kalayo bawat linggo ang {distance:1000} sa isang taon?', a: 'Mga {distance:19.2} bawat linggo, o {distance:2.7} bawat araw. Aabot ka roon sa tatlong takbo bawat linggo, mga {distance:6.4} bawat isa.' },
      { q: 'Gaano kabilis ko dapat dagdagan ang lingguhang distansya ko?', a: 'Karaniwang gabay ang hindi hihigit sa mga 10% bawat linggo, na may mas magaang linggo kada ilang linggo. Dahan-dahang dagdagan, at pakinggan ang katawan mo.' },
      { q: 'Kasama ba ang paglalakad sa running goal?', a: 'Goal mo ito, kaya ikaw ang magpapasya. Puwedeng ibilang ang paglalakad, pag-hike at pagtakbo sa treadmill. Pagpasyahan agad kung ano ang isasama mo, at i-log ito sa parehong tracker.' },
    ],
    fields: {
      goal: 'Goal na distansya',
      done: 'Natakbo na',
      runs: 'Takbo bawat linggo',
      now: 'Gaano kalayo ka tumatakbo bawat linggo ngayon',
      nowHint: 'Para sa planong unti-unting aabot sa goal mo.',
    },
    out: {
      label: 'Itakbo bawat linggo',
      sentence: 'Tumakbo ng {week} bawat linggo para matakbo ang {goal} pagsapit ng {due}.',
      perRun: 'Bawat takbo',
      ramp: 'Tumatakbo ka ba ng {now} bawat linggo ngayon? Magdagdag ng mga 10% bawat linggo, at aabot ka sa {target} bawat linggo pagsapit ng {date}. Panatilihin iyon, at matatapos ka sa oras.',
      rampTooShort: 'Hindi ka aabot pagsapit ng {due} kung magdadagdag ka ng 10% bawat linggo mula sa {now}. Subukan ang mas huling petsa o mas maikling distansya.',
      already: 'Sa {now} bawat linggo, sapat na ang tinatakbo mo para matapos sa oras.',
      done: 'Natakbo mo na ang {goal}. Panahon na ba para sa mas malaking goal?',
    },
    tracker: { mile: 'Milyang Tinakbo', kilometer: 'Kilometrong Tinakbo' },
  },

  water: {
    meta: {
      title: 'Ilang Baso ng Tubig sa Isang Araw? Water Calculator | Pag-unlad',
      description: 'Tantiyahin kung gaano karaming tubig ang iinumin bawat araw batay sa timbang mo at sa ehersisyo mo, at kung ilang baso iyon. Saka i-track ito sa app na Pag-unlad.',
    },
    name: 'Calculator ng tubig',
    card: 'Gaano karaming tubig ang iinumin bawat araw',
    h1: 'Calculator ng iinuming tubig',
    intro: 'Ilagay ang timbang mo at kung gaano katagal ka nag-eehersisyo. Tingnan ang tantiyang dami ng tubig na iinumin bawat araw, at kung ilang baso iyon.',
    templateCta: 'Alamin ang target mo bawat araw gamit ang calculator ng tubig',
    trackBody: 'Magdagdag ng tracker na may mga halagang ito. Nagsisimula ito ulit tuwing umaga, at isang tap lang ang pag-log ng bawat baso gamit ang quick action o widget.',
    howTitle: 'Paano gumagana ang calculator',
    how: [
      'Nagsisimula ito sa isang karaniwang tantiya: mga 33 mL ng tubig sa bawat kilo ng timbang mo. Nagdadagdag ito ng {volume:12|350} sa bawat 30 minutong ehersisyo, at {volume:17|500} kung mainit o madalas kang pagpawisan.',
      'Bilang paghahambing, tinatantiya ng [US National Academies](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) na mga {volume:91|2700} bawat araw ang kabuuang kailangang tubig ng mga babae at {volume:125|3700} ng mga lalaki, at mga 80% nito ay mula sa inumin at ang natitira ay mula sa pagkain.',
      'Tantiya ito para sa malulusog na adult, hindi payong medikal. Sa karamihan, magandang gabay ang uhaw. Kung may kondisyon ka sa puso o bato, o kung buntis ka o nagpapasuso, tanungin ang doktor mo kung gaano karami ang tama para sa iyo.',
    ],
    faq: [
      { q: 'Gaano karaming tubig ang dapat kong inumin bawat araw?', a: 'Depende ito sa laki ng katawan mo, kung gaano ka kaaktibo at sa panahon. Karaniwang tantiya ang mga 33 mL bawat kilo ng timbang: mga {volume:80|2300} para sa taong {weight:160|70} ang timbang, at dagdag pa kapag nag-eehersisyo.' },
      { q: 'Kasama ba ang kape at tsaa?', a: 'Oo. Ibinibilang ang tubig, gatas, tsaa at kape sa likidong kailangan mo, pati na ang tubig sa pagkain gaya ng prutas, gulay at sabaw.' },
      { q: 'Paano ako makakainom ng mas maraming tubig?', a: 'Panatilihing nakikita ang bote, uminom ng isang baso sa bawat kain, at i-log ang bawat isa sa app na Pag-unlad. Kapag nakita mo kung ilang baso pa ang natitira sa araw, mahihikayat kang inumin ang susunod.' },
    ],
    fields: {
      weight: 'Timbang mo',
      exercise: 'Ehersisyo bawat araw',
      exerciseHint: 'Sa minuto.',
      hot: 'Mainit kung saan ako nakatira, o madalas akong pagpawisan',
      glass: 'Laki ng baso',
    },
    out: {
      label: 'Inumin bawat araw',
      sentence: 'Sikaping uminom ng mga {total} bawat araw: {glasses} na {size} bawat isa.',
      base: 'Para sa timbang mo',
      exercise: 'Para sa ehersisyo',
      hot: 'Para sa init',
      glasses: 'Baso bawat araw',
      note: 'Tantiya para sa malulusog na adult. May tubig ka ring nakukuha sa pagkain, at magandang gabay ang uhaw.',
    },
  },

  weight: {
    meta: {
      title: 'Target na Timbang: Kailan Mo Ito Maaabot? | Pag-unlad',
      description: 'Alamin ang petsa na maaabot mo ang target na timbang mo sa tuloy-tuloy na bilis. Ilagay ang timbang, goal at lingguhang bilis mo, saka i-track sa app na Pag-unlad.',
    },
    name: 'Calculator ng target na timbang',
    card: 'Ang petsa na maaabot mo ang target na timbang mo',
    h1: 'Kailan ko maaabot ang target na timbang ko?',
    intro: 'Ilagay ang kasalukuyan mong timbang, ang goal mo at lingguhang bilis. Tingnan ang petsa na maaabot mo ito, at mag-set up ng tracker para masundan ang progreso mo.',
    templateCta: 'Alamin ang petsa ng goal mo gamit ang calculator ng target na timbang',
    trackBody: 'Magdagdag ng tracker na may mga halagang ito at i-log ang timbang mo minsan sa isang linggo. Ipinapakita ng app na Pag-unlad kung gaano ka na kalayo at kung nasa iskedyul ka para sa petsa ng goal mo.',
    howTitle: 'Paano gumagana ang calculator',
    how: [
      'Hinahati nito ang timbang na gusto mong ibawas sa lingguhang bilis mo para makuha ang bilang ng linggo, saka binibilang ang mga ito mula sa petsa ng simula mo. Ang pagbawas ng {weight:20|10} sa {weight:1|0.5} bawat linggo ay aabutin ng 20 linggo, mga apat at kalahating buwan.',
      'Hindi tuwid na linya ang totoong progreso. Tumataas at bumababa ang timbang araw-araw, kaya magtimbang minsan sa isang linggo, sa parehong oras ng araw, at bantayan ang trend.',
      'Inirerekomenda ng mga health service gaya ng NHS (UK) at CDC (US) ang pagbawas ng mga 0.5 hanggang 1 kg bawat linggo. Hindi payong medikal ang calculator na ito; kausapin ang doktor mo tungkol sa goal at bilis na tama para sa iyo.',
    ],
    faq: [
      { q: 'Gaano katagal bago ako makapagbawas ng {weight:20|10}?', a: 'Sa {weight:1|0.5} bawat linggo, mga 20 linggo, o apat at kalahating buwan. Sa {weight:2|1} bawat linggo, mga 10 linggo.' },
      { q: 'Puwede ko ba itong gamitin para magdagdag ng timbang?', a: 'Oo. Maglagay ng goal na mas mataas sa kasalukuyan mong timbang, at ipapakita ng calculator kung kailan mo ito maaabot sa lingguhang bilis mo.' },
      { q: 'Bakit hindi bumababa ang timbang ko linggo-linggo?', a: 'Puwedeng matakpan ng araw-araw na pagbabago sa tubig, asin at pagkain ang progreso mo nang isa o dalawang linggo. Tingnan ang trend sa loob ng isang buwan; ipinapakita ng chart sa app na Pag-unlad ang direksyong tinatahak mo.' },
    ],
    fields: {
      current: 'Kasalukuyang timbang',
      goal: 'Target na timbang',
      pace: 'Bilis',
      perWeek: '{amount} bawat linggo',
    },
    out: {
      label: 'Maaabot mo ang goal mo sa',
      sentence: 'Sa {pace} bawat linggo, maaabot mo ang {goal} sa {date}.',
      lose: 'Babawasan',
      gain: 'Idadagdag',
      note: 'Inirerekomenda ng NHS at CDC ang mga 0.5 hanggang 1 kg bawat linggo. Kausapin ang doktor mo tungkol sa goal na tama para sa iyo.',
      same: 'Nasa target na timbang ka na.',
    },
  },

  labels: {
    kicker: 'Libreng calculator',
    start: 'Petsa ng simula',
    due: 'Petsa ng goal',
    unit: 'Yunit',
    optional: '(opsyonal)',
    resultTitle: 'Ang plano mo',
    trackTitle: 'I-track ito sa app na Pag-unlad',
    templateLink: 'Template ng resolution: {name}',
    moreTitle: 'Iba pang libreng calculator',
    faqTitle: 'Mga tanong',
    noscript: 'Kailangan ng JavaScript ng calculator na ito. I-on ito sa browser mo para makita ang plano mo.',
    per: { month: 'Bawat buwan', week: 'Bawat linggo', day: 'Bawat araw' },
    timeLeft: 'Natitirang panahon',
    dateOrder: 'Pumili ng petsa ng goal na pagkatapos ng petsa ng simula.',
    number: 'Maglagay ng numerong higit sa zero.',
    counts: {
      pages: { one: '{n} pahina', other: '{n} na pahina' },
      books: { one: '{n} libro', other: '{n} na libro' },
      glasses: { one: '{n} baso', other: '{n} na baso' },
    },
  },
};

export default content;
