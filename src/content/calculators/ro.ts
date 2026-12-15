// Calculatoare gratuite, Romanian. Informal "tu", as on the rest of the
// Romanian site; the app's name and tracker words („aplicația Progres”,
// tracker, ținta) follow its Romanian glossary, as in the other Romanian files.
// The debt methods use their usual Romanian names, metoda bulgărelui de zăpadă
// and metoda avalanșei. Search terms: calculator economii, cât să economisești
// pe lună, plata datoriilor, câte pagini pe zi, câtă apă să bei pe zi,
// calculator slăbit.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Calculatoare gratuite: economii, datorii, lectură | Progres',
      description: 'Calculatoare gratuite pentru obiectivele tale: cât să economisești, când scapi de datorii, pagini pe zi, kilometri pe săptămână, apă pe zi și greutatea dorită.',
    },
    name: 'Calculatoare',
    h1: 'Calculatoare gratuite pentru obiectivele tale',
    intro: 'Transformă un obiectiv într-un plan. Fiecare calculator îți arată ce presupune în fiecare lună, săptămână sau zi și cum îl urmărești în aplicația Progres.',
    resolutionsTitle: 'Îți plănuiești rezoluțiile de Anul Nou?',
    resolutionsBody: 'Fiecare calculator are un model de rezoluție pereche, cu valorile de introdus în aplicația Progres și sfaturi ca să nu renunți.',
    resolutionsLink: 'Vezi modelele de rezoluții',
    ctaTitle: 'Atinge-ți obiectivele cu aplicația Progres',
    ctaBody: 'Aplicația Progres pentru iPhone, iPad și Mac.',
  },

  fromResolutions: {
    title: 'Fă-ți propriile calcule',
    body: 'Calculatoare gratuite pentru economii, plata datoriilor, lectură, alergare, consumul de apă și greutatea dorită.',
  },

  savings: {
    meta: {
      title: 'Calculator economii: cât să pui deoparte lunar | Progres',
      description: 'Află cât să economisești pe lună, pe săptămână și pe zi ca să-ți atingi obiectivul de economii la timp, cu sau fără dobândă. Apoi urmărește-l în aplicația Progres.',
    },
    name: 'Calculator de economii',
    card: 'Cât să economisești pe lună ca să atingi un obiectiv la timp',
    h1: 'Calculator de economii',
    intro: 'Introdu cât vrei să economisești și când ai nevoie de bani. Vezi ce presupune în fiecare lună, săptămână și zi și creează un tracker ca să ajungi acolo.',
    templateCta: 'Calculează-ți propriul plan de economii cu calculatorul',
    trackBody: 'Adaugă un tracker cu aceste valori. Aplicația Progres îți arată cât să pui deoparte în fiecare zi, actualizează cifra de fiecare dată când înregistrezi o depunere și îți spune dacă ești pe drumul cel bun.',
    howTitle: 'Cum funcționează calculatorul',
    how: [
      'Calculatorul ia suma care a mai rămas de economisit, adică obiectivul minus ce ai strâns deja, și o împarte la timpul rămas până la data-țintă. Ca să economisești {money:5000} între {date:01-01} și {date:12-31}, ai nevoie de aproximativ {money:417} pe lună, {money:96} pe săptămână sau {money:14} pe zi.',
      'Dacă adaugi o dobândă, calculatorul presupune că dobânda se plătește lunar și rămâne în cont, așa că trebuie să depui ceva mai puțin. Sumele sunt rotunjite în sus, ca să termini la timp.',
    ],
    faq: [
      { q: 'Cât ar trebui să economisesc pe lună?', a: 'Pornește de la obiectiv, scade ce ai economisit deja și împarte la lunile rămase. Calculatorul face asta pentru tine și îți arată și sumele pe săptămână și pe zi, care pot părea mai ușor de gestionat.' },
      { q: 'Cum economisesc {money:5000} într-un an?', a: 'Pune deoparte cam {money:417} pe lună, {money:96} pe săptămână sau {money:14} pe zi. Un transfer automat în ziua de salariu face din economisire o regulă, iar un tracker în aplicația Progres îți arată dacă ești înainte sau în urmă.' },
      { q: 'Ce fac dacă încep mai târziu sau sar peste o lună?', a: 'Schimbă data de început, iar calculatorul recalculează suma din timpul rămas. În aplicația Progres, ritmul zilnic se actualizează de fiecare dată când înregistrezi, așa că știi mereu ce-ți trebuie ca să recuperezi.' },
    ],
    fields: {
      goal: 'Obiectiv de economii',
      saved: 'Economisit până acum',
      rate: 'Dobândă',
      rateHint: 'Dobânda anuală a contului de economii sau a depozitului.',
    },
    out: {
      label: 'Economisește pe lună',
      sentence: 'Economisește {month} pe lună, începând cu {start}, ca să ajungi la {goal} până la {due}.',
      interest: 'Dobândă câștigată',
      done: 'Ai economisit deja {goal}. E timpul pentru un obiectiv mai mare?',
    },
  },

  debt: {
    meta: {
      title: 'Calculator datorii: bulgăre de zăpadă sau avalanșă | Progres',
      description: 'Compară metoda bulgărelui de zăpadă cu metoda avalanșei: află când scapi de datorii, câtă dobândă plătești și ce datorie să achiți mai întâi.',
    },
    name: 'Calculator pentru plata datoriilor',
    card: 'Bulgăre de zăpadă sau avalanșă: când scapi de datorii',
    h1: 'Calculator pentru plata datoriilor: bulgăre de zăpadă sau avalanșă',
    intro: 'Notează-ți datoriile și cât poți plăti în fiecare lună. Vezi când scapi de datorii cu fiecare metodă, câtă dobândă plătești și ce datorie să ataci mai întâi.',
    templateCta: 'Compară cele două metode cu calculatorul pentru plata datoriilor',
    trackBody: 'Adaugă un tracker cu aceste valori și înregistrează fiecare plată pe care o faci. Aplicația Progres îți arată cât ai avansat și dacă ești pe drumul cel bun pentru data la care scapi de datorii. Preferi să urmărești separat fiecare datorie? Adaugă câte un tracker pentru fiecare și grupează-le într-o categorie.',
    howTitle: 'Bulgăre de zăpadă sau avalanșă?',
    how: [
      'Ambele metode plătesc minimul la fiecare datorie și pun restul bugetului lunar, pe rând, într-o singură datorie. Când aceasta e achitată, plata ei trece la următoarea, așa că plătești aceeași sumă în fiecare lună până scapi de datorii.',
      'Metoda bulgărelui de zăpadă achită mai întâi soldul cel mai mic. Scapi mai repede de prima datorie, iar aceste victorii rapide îi ajută pe mulți să meargă mai departe. Metoda avalanșei achită mai întâi datoria cu dobânda cea mai mare, așa că plătești mai puțină dobândă în total.',
      'Calculatorul adaugă lunar dobânda fiecărei datorii și presupune că nu te mai împrumuți. Cifrele exacte ale creditorului tău pot diferi puțin.',
    ],
    faq: [
      { q: 'Ce este metoda bulgărelui de zăpadă?', a: 'Plătești minimul la fiecare datorie și pui toți banii în plus în soldul cel mai mic. După ce l-ai achitat, plata lui trece la următorul sold ca mărime, iar plățile tale cresc ca un bulgăre de zăpadă.' },
      { q: 'Ce este metoda avalanșei?', a: 'Plătești minimul la fiecare datorie și pui toți banii în plus în datoria cu dobânda cea mai mare. Te costă cea mai puțină dobândă, pentru că datoria cea mai scumpă dispare prima.' },
      { q: 'Care metodă e mai bună?', a: 'Metoda avalanșei costă la fel sau mai puțin în dobânzi. Metoda bulgărelui de zăpadă îți aduce victorii mai rapide. Cea mai bună metodă e cea de care te ții, așa că, dacă diferența de dobândă e mică, primele victorii pot merita.' },
    ],
    fields: {
      debts: 'Datoriile tale',
      name: 'Nume',
      balance: 'Sold',
      rate: 'Dobândă',
      minimum: 'Plata minimă',
      samples: ['Card de credit', 'Credit auto', 'Credit de nevoi personale'],
      newName: 'Datoria {n}',
      add: 'Adaugă o datorie',
      remove: 'Elimină {name}',
      extra: 'Plată suplimentară pe lună',
      extraHint: 'Pe lângă plățile minime.',
    },
    out: {
      budget: 'Plătești în total {amount} pe lună.',
      snowball: 'Bulgăre de zăpadă',
      snowballHint: 'Soldul cel mai mic întâi',
      avalanche: 'Avalanșă',
      avalancheHint: 'Dobânda cea mai mare întâi',
      debtFree: 'Fără datorii',
      time: 'Timp',
      interest: 'Dobândă totală',
      first: 'Prima datorie achitată',
      order: 'Ordine',
      saves: 'Cu metoda avalanșei economisești {amount} la dobândă.',
      sooner: 'Metoda bulgărelui de zăpadă achită prima datorie cu {time} mai devreme.',
      same: 'Ambele metode achită aceste datorii în aceeași ordine, deci rezultatul e același.',
      never: 'Aceste plăți nu acoperă dobânda, așa că soldul continuă să crească. Mărește plata suplimentară sau plățile minime.',
      tooLong: 'Cu aceste plăți ar dura peste 50 de ani. Încearcă o plată suplimentară mai mare.',
      incomplete: 'Introdu un sold, o dobândă și o plată minimă pentru fiecare datorie.',
    },
  },

  reading: {
    meta: {
      title: 'Calculator lectură: câte pagini să citești pe zi? | Progres',
      description: 'Află câte pagini pe zi trebuie să citești ca să-ți atingi obiectivul de lectură, fie că e vorba de 12, 24 sau 52 de cărți anul acesta, și cât timp îți ia zilnic.',
    },
    name: 'Calculator pentru obiectivul de lectură',
    card: 'Pagini pe zi pentru obiectivul tău de cărți',
    h1: 'Calculator pentru obiectivul de lectură',
    intro: 'Introdu câte cărți vrei să citești și până când. Vezi câte pagini pe zi îți trebuie, cât durează asta și cât de des termini o carte.',
    templateCta: 'Află câte pagini pe zi îți trebuie cu calculatorul de lectură',
    trackBody: 'Adaugă un tracker cu aceste valori și atinge acțiunea rapidă de fiecare dată când termini o carte. Aplicația Progres îți arată dacă ești înaintea obiectivului de lectură sau trebuie să accelerezi.',
    howTitle: 'Cum funcționează calculatorul',
    how: [
      'Calculatorul înmulțește cărțile rămase cu lungimea lor medie, apoi împarte paginile la zilele rămase până la data-țintă. 24 de cărți de câte 300 de pagini într-un an înseamnă {n:7200} de pagini, adică aproximativ 20 de pagini pe zi.',
      'Timpul de lectură depinde de viteza ta de citire. 40 de pagini pe oră e un ritm relaxat pentru un roman obișnuit; cronometrează-te zece minute ca să-l afli pe al tău.',
    ],
    faq: [
      { q: 'Câte pagini pe zi ca să citești 52 de cărți pe an?', a: 'Cam 43 de pagini pe zi, dacă au în medie 300 de pagini. La 40 de pagini pe oră, înseamnă puțin peste o oră pe zi.' },
      { q: 'Câte cărți pot citi într-un an?', a: '20 de pagini pe zi înseamnă cam 24 de cărți de 300 de pagini pe an. Zece pagini pe zi înseamnă cam 12 cărți.' },
      { q: 'Contează cărțile audio?', a: 'E obiectivul tău, deci tu decizi. Mulți cititori le pun la socoteală. Înregistrează-le în același tracker sau adaugă unul separat pentru ce asculți.' },
    ],
    fields: {
      books: 'Cărți de citit',
      pages: 'Pagini pe carte',
      read: 'Cărți citite până acum',
      speed: 'Viteza de citire',
      speedHint: 'Pagini pe oră.',
    },
    out: {
      label: 'Citește pe zi',
      sentence: 'Citește {pages} pe zi ca să termini {books} până la {due}.',
      minutes: 'Timp de citit pe zi',
      month: 'Cărți pe lună',
      everyBook: 'O carte la fiecare',
      done: 'Ai citit deja {books}. E timpul pentru un obiectiv mai mare?',
    },
  },

  running: {
    meta: {
      title: 'Calculator alergare: câți kilometri pe săptămână | Progres',
      description: 'Transformă un obiectiv anual de alergare, de exemplu {distance:1000}, în distanța pe săptămână și pe alergare, cu un plan ca să crești în siguranță.',
    },
    name: 'Calculator pentru obiectivul de alergare',
    card: 'Distanța pe săptămână pentru un obiectiv anual de alergare',
    h1: 'Calculator pentru obiectivul de alergare',
    intro: 'Introdu distanța pe care ți-o propui și cât de des alergi. Vezi cât să alergi pe săptămână și la fiecare ieșire și cum să ajungi treptat acolo.',
    templateCta: 'Planifică-ți distanța săptămânală cu calculatorul de alergare',
    trackBody: 'Adaugă un tracker cu aceste valori și înregistrează fiecare alergare cu o acțiune rapidă. Aplicația Progres îți arată ritmul și dacă ești pe drumul cel bun ca să termini la timp.',
    howTitle: 'Cum funcționează calculatorul',
    how: [
      'Calculatorul împarte distanța rămasă la săptămânile rămase până la data-țintă, apoi la numărul de alergări pe săptămână. Ca să alergi {distance:1000} într-un an, ai nevoie de cam {distance:19.2} pe săptămână sau {distance:6.4} pe alergare, la trei alergări pe săptămână.',
      'Alergi mai puțin acum? Introdu distanța săptămânală actuală ca să primești un plan de creștere. Mulți antrenori recomandă să nu adaugi mai mult de aproximativ 10% pe săptămână, așa că planul crește în acest ritm, apoi păstrează o distanță săptămânală constantă care te duce totuși la obiectiv la timp.',
    ],
    faq: [
      { q: 'Cât trebuie să alergi pe săptămână pentru {distance:1000} pe an?', a: 'Cam {distance:19.2} pe săptămână sau {distance:2.7} pe zi. Trei alergări pe săptămână de câte {distance:6.4} te duc acolo.' },
      { q: 'Cât de repede să-mi cresc distanța săptămânală?', a: 'O regulă des folosită e să nu crești cu mai mult de aproximativ 10% pe săptămână, cu o săptămână mai ușoară din când în când. Crește treptat și ascultă-ți corpul.' },
      { q: 'Contează plimbările la un obiectiv de alergare?', a: 'E obiectivul tău, deci tu decizi. Plimbările, drumețiile și alergările pe bandă pot conta toate. Hotărăște de la început ce incluzi și înregistrează totul în același tracker.' },
    ],
    fields: {
      goal: 'Distanța propusă',
      done: 'Deja alergat',
      runs: 'Alergări pe săptămână',
      now: 'Cât alergi acum pe săptămână',
      nowHint: 'Pentru un plan care te duce treptat la obiectiv.',
    },
    out: {
      label: 'Aleargă pe săptămână',
      sentence: 'Aleargă {week} pe săptămână ca să strângi {goal} până la {due}.',
      perRun: 'La fiecare alergare',
      ramp: 'Alergi acum {now} pe săptămână? Adaugă cam 10% pe săptămână și ajungi la {target} pe săptămână pe {date}. Păstrează apoi acest ritm și termini la timp.',
      rampTooShort: 'Dacă adaugi 10% pe săptămână pornind de la {now}, nu ajungi acolo până la {due}. Încearcă o dată mai târzie sau o distanță mai mică.',
      already: 'Cu {now} pe săptămână, alergi deja destul ca să termini la timp.',
      done: 'Ai alergat deja {goal}. E timpul pentru un obiectiv mai mare?',
    },
    tracker: { mile: 'Mile alergate', kilometer: 'Kilometri alergați' },
  },

  water: {
    meta: {
      title: 'Calculator apă: câtă apă să bei pe zi | Progres',
      description: 'Estimează câtă apă să bei pe zi în funcție de greutate și de cât sport faci și află câte pahare înseamnă asta. Apoi urmărește totul în aplicația Progres.',
    },
    name: 'Calculator pentru consumul de apă',
    card: 'Câtă apă să bei pe zi',
    h1: 'Calculator pentru consumul de apă',
    intro: 'Introdu-ți greutatea și cât sport faci. Vezi cam câtă apă să bei în fiecare zi și câte pahare înseamnă asta.',
    templateCta: 'Află-ți ținta zilnică cu calculatorul pentru consumul de apă',
    trackBody: 'Adaugă un tracker cu aceste valori. O ia de la zero în fiecare dimineață, iar o acțiune rapidă sau un widget înregistrează fiecare pahar dintr-o atingere.',
    howTitle: 'Cum funcționează calculatorul',
    how: [
      'Calculatorul pornește de la o regulă empirică des folosită: aproximativ 33 ml de apă pentru fiecare kilogram de greutate corporală. Adaugă {volume:12|350} pentru fiecare 30 de minute de sport și {volume:17|500} dacă e cald sau transpiri mult.',
      'Pentru comparație, [Academiile Naționale ale SUA](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) estimează necesarul total de apă la aproximativ {volume:91|2700} pe zi pentru femei și {volume:125|3700} pentru bărbați, din care cam 80% provine din băuturi, iar restul din alimente.',
      'Este o estimare pentru adulții sănătoși, nu un sfat medical. Pentru cei mai mulți oameni, setea e un ghid bun. Dacă ai o afecțiune cardiacă sau renală ori ești însărcinată sau alăptezi, întreabă-ți medicul cât e potrivit pentru tine.',
    ],
    faq: [
      { q: 'Câtă apă ar trebui să beau pe zi?', a: 'Depinde de corpul tău, de nivelul tău de activitate și de vreme. O estimare des folosită e de aproximativ 33 ml pe kilogram de greutate: cam {volume:80|2300} pentru o persoană de {weight:160|70}, plus mai mult când faci sport.' },
      { q: 'Contează cafeaua și ceaiul?', a: 'Da. Apa, laptele, ceaiul și cafeaua contează toate la lichidele de care ai nevoie, la fel și apa din alimente precum fructele, legumele și supa.' },
      { q: 'Cum să beau mai multă apă?', a: 'Ține o sticlă la vedere, bea un pahar la fiecare masă și înregistrează-l pe fiecare în aplicația Progres. Când vezi câte pahare mai ai de băut în ziua respectivă, ți-e mai ușor să-l bei pe următorul.' },
    ],
    fields: {
      weight: 'Greutatea ta',
      exercise: 'Sport pe zi',
      exerciseHint: 'În minute.',
      hot: 'Locuiesc într-un loc călduros sau transpir mult',
      glass: 'Mărimea paharului',
    },
    out: {
      label: 'Bea pe zi',
      sentence: 'Încearcă să bei cam {total} pe zi: {glasses} de {size}.',
      base: 'Pentru greutatea ta',
      exercise: 'Pentru sport',
      hot: 'Pentru căldură',
      glasses: 'Pahare pe zi',
      note: 'O estimare pentru adulții sănătoși. Și alimentele îți aduc apă, iar setea e un ghid bun.',
    },
  },

  weight: {
    meta: {
      title: 'Calculator slăbit: când ajungi la greutatea dorită | Progres',
      description: 'Află când ajungi la greutatea dorită într-un ritm constant. Introdu greutatea actuală, ținta și un ritm săptămânal, apoi urmărește totul în aplicația Progres.',
    },
    name: 'Calculator pentru greutatea dorită',
    card: 'Data la care ajungi la greutatea dorită',
    h1: 'Când ajung la greutatea dorită?',
    intro: 'Introdu greutatea actuală, ținta și un ritm săptămânal. Vezi data la care ajungi acolo și creează un tracker ca să-ți urmărești progresul.',
    templateCta: 'Află-ți data cu calculatorul pentru greutatea dorită',
    trackBody: 'Adaugă un tracker cu aceste valori și înregistrează-ți greutatea o dată pe săptămână. Aplicația Progres îți arată cât ai avansat și dacă ești pe drumul cel bun pentru data propusă.',
    howTitle: 'Cum funcționează calculatorul',
    how: [
      'Calculatorul împarte greutatea pe care vrei s-o pierzi la ritmul săptămânal ca să afle numărul de săptămâni, apoi le numără începând cu data de început. Ca să slăbești {weight:20|10} cu {weight:1|0.5} pe săptămână, îți trebuie 20 de săptămâni, adică aproximativ patru luni și jumătate.',
      'Progresul real nu e o linie dreaptă. Greutatea urcă și coboară de la o zi la alta, așa că cântărește-te o dată pe săptămână, la aceeași oră, și urmărește tendința.',
      'Servicii de sănătate precum NHS din Marea Britanie și CDC din SUA recomandă să slăbești aproximativ 0,5–1 kg pe săptămână. Calculatorul nu oferă sfaturi medicale; discută cu medicul tău despre un obiectiv și un ritm potrivite pentru tine.',
    ],
    faq: [
      { q: 'Cât durează să slăbești {weight:20|10}?', a: 'Cu {weight:1|0.5} pe săptămână, cam 20 de săptămâni, adică patru luni și jumătate. Cu {weight:2|1} pe săptămână, cam 10 săptămâni.' },
      { q: 'Îl pot folosi și ca să iau în greutate?', a: 'Da. Introdu o țintă peste greutatea actuală, iar calculatorul îți arată când ajungi acolo în ritmul tău săptămânal.' },
      { q: 'De ce nu scade greutatea în fiecare săptămână?', a: 'Variațiile zilnice de apă, sare și mâncare îți pot ascunde progresul o săptămână sau două. Urmărește tendința pe o lună; graficul din aplicația Progres îți arată direcția în care mergi.' },
    ],
    fields: {
      current: 'Greutatea actuală',
      goal: 'Greutatea dorită',
      pace: 'Ritm',
      perWeek: '{amount} pe săptămână',
    },
    out: {
      label: 'Îți atingi ținta pe',
      sentence: 'Cu {pace} pe săptămână, ajungi la {goal} pe {date}.',
      lose: 'De pierdut',
      gain: 'De câștigat',
      note: 'NHS și CDC recomandă aproximativ 0,5–1 kg pe săptămână. Discută cu medicul tău despre un obiectiv potrivit pentru tine.',
      same: 'Ai ajuns deja la greutatea dorită.',
    },
  },

  labels: {
    kicker: 'Calculator gratuit',
    start: 'Data de început',
    due: 'Data-țintă',
    unit: 'Unitate',
    optional: '(opțional)',
    resultTitle: 'Planul tău',
    trackTitle: 'Urmărește totul în aplicația Progres',
    templateLink: 'Model de rezoluție: {name}',
    moreTitle: 'Alte calculatoare gratuite',
    faqTitle: 'Întrebări',
    noscript: 'Acest calculator are nevoie de JavaScript. Activează-l în browser ca să-ți vezi planul.',
    per: { month: 'Pe lună', week: 'Pe săptămână', day: 'Pe zi' },
    timeLeft: 'Timp rămas',
    dateOrder: 'Alege o dată-țintă după data de început.',
    number: 'Introdu un număr mai mare decât zero.',
    counts: {
      pages: { one: '{n} pagină', few: '{n} pagini', other: '{n} de pagini' },
      books: { one: '{n} carte', few: '{n} cărți', other: '{n} de cărți' },
      glasses: { one: '{n} pahar', few: '{n} pahare', other: '{n} de pahare' },
    },
  },
};

export default content;
