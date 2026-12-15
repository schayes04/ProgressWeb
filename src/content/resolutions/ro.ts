// Rezoluții de Anul Nou, Romanian. Informal "tu", as on the rest of the
// Romanian site. The app's name and terms follow its Romanian glossary
// („aplicația Progres”, tracker, ținta, termen); the Add Tracker card is the
// app's own Romanian strings, and the setup text names its units and buttons in
// „” as the app shows them („Cărți”, „Pahare”, „Antrenamente”, „Actualizează
// valoarea”). Search terms: rezoluții de Anul Nou, obiective pentru {year}, cum
// să-ți respecți rezoluțiile, provocarea celor 52 de săptămâni, economii,
// obiectiv de lectură, slăbit, tracker de obiceiuri.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Rezoluții de Anul Nou {year}: tracker și modele | Progres',
      description: 'Transformă rezoluțiile pentru {year} în obiective vizibile: o țintă, un termen și ritmul potrivit. Modele pentru economii, lectură, alergare și altele.',
    },
    name: 'Rezoluții de Anul Nou',
    h1: 'Rezoluții de Anul Nou care rezistă tot anul',
    intro: 'Dă fiecărei rezoluții un număr și o dată. Aplicația Progres îți arată cât ai avansat, cât ai de făcut în fiecare zi și dacă ești pe drumul cel bun ca să termini până la {date:12-31}.',
    whyTitle: 'De ce se pierd rezoluțiile și cum te ajută să le urmărești',
    whyBody: 'Cele mai multe rezoluții nu se încheie cu o decizie de a renunța. Se pierd treptat, cu câte o zi ratată, pentru că nimic nu-ți arată că rămâi în urmă până când pare prea târziu să mai recuperezi. Când îți urmărești progresul, îl ai în fața ochilor în fiecare zi.',
    benefits: [
      { title: 'Un număr, nu o dorință', body: '„Să citesc mai mult” devine 24 de cărți până la {date:12-31}. O țintă clară îți spune exact când ai reușit.' },
      { title: 'Ritmul de azi', body: 'Aplicația Progres calculează cât ai de făcut în fiecare zi ca să termini la timp și actualizează cifra de fiecare dată când înregistrezi.' },
      { title: 'Mereu la vedere', body: 'Widgeturile de pe ecranul principal și de pe ecranul de blocare îți țin rezoluțiile acolo unde le vezi în fiecare zi.' },
    ],
    templatesTitle: 'Modele de rezoluții',
    templatesIntro: 'Pornește de la un obiectiv gata pregătit, cu valorile de introdus în aplicația Progres și ce presupune în fiecare lună, săptămână și zi.',
    stepsTitle: 'Pregătește-ți rezoluțiile în trei pași',
    steps: [
      { title: 'Alege între una și trei rezoluții', body: 'Cu cât ai mai puține obiective, cu atât le acorzi mai multă atenție. Începe cu cele mai importante pentru anul acesta.' },
      { title: 'Adaugă câte un tracker pentru fiecare', body: 'Dă-i o țintă și termenul {date:12-31} sau o țintă zilnică ori săptămânală care o ia singură de la capăt.' },
      { title: 'Înregistrează pe parcurs', body: 'Atinge o acțiune rapidă sau un widget de fiecare dată când avansezi și verifică-ți ritmul o dată pe săptămână.' },
    ],
    guideKicker: 'Ghid',
    guideTitle: 'Cum să-ți respecți rezoluțiile de Anul Nou',
    guideBody: 'Opt obiceiuri, susținute de cercetări, care te ajută să-ți păstrezi rezoluțiile și după ianuarie.',
    guideLink: 'Citește ghidul',
    faqTitle: 'Întrebări',
    faq: [
      { q: 'Cum îmi urmăresc rezoluțiile de Anul Nou?', a: 'Adaugă în aplicația Progres câte un tracker pentru fiecare rezoluție. Dă-i o țintă, de exemplu 24 de cărți sau {money:5000}, și un termen la sfârșitul anului. Înregistrează-ți progresul pe măsură ce avansezi, iar aplicația îți arată cât ai realizat și cât mai ai de făcut în fiecare zi.' },
      { q: 'Ce înseamnă o rezoluție bună de Anul Nou?', a: 'Una pe care o poți măsura. În loc de „să economisesc mai mult”, alege o sumă și o dată. Un studiu amplu despre rezoluții a mai arătat că obiectivele de a începe ceva funcționează mai bine decât cele de a renunța la ceva, așa că „să merg pe jos în fiecare zi” e mai bun decât „să stau mai puțin pe scaun”.' },
      { q: 'Ce fac dacă rămân în urmă?', a: 'Mergi mai departe. Ritmul zilnic se actualizează pe măsură ce înregistrezi, așa că știi mereu ce-ți trebuie ca să recuperezi. Dacă ținta nu se mai potrivește cu anul tău, schimb-o sau mută termenul. Un obiectiv mai mic pe care îl atingi e mai bun decât unul mare la care renunți.' },
      { q: 'Pot urmări o rezoluție care se repetă zilnic sau săptămânal?', a: 'Da. Setează trackerul să se reseteze zilnic, săptămânal sau lunar, de exemplu pentru 8 pahare de apă pe zi sau 3 antrenamente pe săptămână. O ia singur de la capăt și păstrează fiecare perioadă trecută în istoric.' },
      { q: 'Trebuie să încep pe {date:01-01}?', a: 'Nu. Un tracker poate începe în orice zi, iar ritmul se calculează din zilele care ți-au rămas. Dacă începi la jumătatea lui ianuarie sau în martie, funcționează la fel de bine.' },
    ],
    ctaTitle: 'Începe rezoluțiile pentru {year}',
    ctaBody: 'Aplicația Progres pentru iPhone, iPad și Mac.',
  },

  guide: {
    meta: {
      title: 'Cum să-ți respecți rezoluțiile de Anul Nou în {year} | Progres',
      description: 'Opt sfaturi susținute de cercetări ca să-ți respecți rezoluțiile de Anul Nou și după ianuarie: fă-le măsurabile, planifică ritmul și urmărește-ți progresul.',
    },
    name: 'Cum să le respecți',
    h1: 'Cum să-ți respecți rezoluțiile de Anul Nou',
    intro: 'Într-un studiu amplu, 55% dintre cei care și-au făcut rezoluții de Anul Nou au spus că le-au respectat și după un an. Aceste opt obiceiuri te ajută să te numeri printre ei.',
    sections: [
      {
        title: 'Fă mai puține rezoluții',
        body: ['Fiecare rezoluție concurează pentru același timp și aceeași voință. Alege între una și trei care contează cel mai mult anul acesta și acordă-le toată atenția. Poți adăuga altele după ce primele au devenit obiceiuri.'],
      },
      {
        title: 'Începe ceva în loc să renunți la ceva',
        body: ['Într-un studiu cu peste 1.000 de persoane, cei ale căror rezoluții presupuneau să înceapă ceva au avut mai multe șanse de reușită după un an decât cei care încercau să renunțe la ceva: 59% față de 47% ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). „Să merg pe jos în fiecare zi” funcționează mai bine decât „să stau mai puțin pe scaun”.'],
      },
      {
        title: 'Transform-o într-un număr și o dată',
        body: ['„Să mă pun în formă” e o dorință. „150 de antrenamente până la {date:12-31}” e un obiectiv pe care îl poți verifica. Ținta îți spune când ai reușit, iar data îți spune cât de repede să mergi.'],
      },
      {
        title: 'Calculează ritmul',
        body: ['Împarte ținta la săptămânile sau zilele pe care le ai. Ca să economisești {money:5000} într-un an, ai nevoie de aproximativ {money:96} pe săptămână, iar 24 de cărți înseamnă cam 20 de pagini pe zi. Un număr zilnic sau săptămânal e mult mai ușor de pus în practică decât unul anual. Aplicația Progres face calculul pentru tine și îl actualizează de fiecare dată când înregistrezi.'],
      },
      {
        title: 'Urmărește-ți progresul',
        body: ['O analiză a 138 de studii a arătat că oamenii care își monitorizau progresul aveau mai multe șanse să-și atingă obiectivele și că efectul era mai mare când își notau progresul sau îl împărtășeau altora ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Notează fiecare pas înainte imediat ce l-ai făcut, cât e încă proaspăt.'],
      },
      {
        title: 'Stabilește când și unde',
        body: ['Decide exact când vei acționa: „După cină, citesc 20 de minute.” O analiză a 94 de studii a arătat că aceste planuri de tipul „dacă… atunci” au un efect mediu spre mare asupra atingerii obiectivelor ([Gollwitzer și Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Un memento la ora respectivă ajută și el.'],
      },
      {
        title: 'Ține-le la vedere',
        body: ['Ce nu vezi, uiți. Pune trackerele într-un widget pe ecranul principal sau pe ecranul de blocare, ca să vezi cum stai de fiecare dată când iei telefonul în mână.'],
      },
      {
        title: 'Așteaptă-te la abateri și plănuiește revenirea',
        body: ['Oricui i se întâmplă să rateze o zi. Contează ce faci după: încearcă să nu ratezi niciodată de două ori la rând. Dacă rămâi în urmă, ritmul îți arată exact ce-ți trebuie ca să recuperezi. Iar dacă obiectivul nu se mai potrivește cu viața ta, schimbă ținta sau data în loc să renunți.'],
      },
    ],
    templatesTitle: 'Pornește de la un model',
  },

  templates: {
    savings: {
      meta: {
        title: 'Obiectiv de economii: strânge {money:5000} în {year} | Progres',
        description: 'Model de rezoluție: strânge {money:5000} în {year}, cam {money:96} pe săptămână. Vezi planul, configurează-l în aplicația Progres și urmărește cum cresc economiile.',
      },
      name: 'Economisește bani',
      card: 'Strânge {money:5000} până la sfârșitul anului',
      h1: 'Strânge {money:5000} în {year}',
      intro: 'Un obiectiv de economii e una dintre cele mai ușor de urmărit rezoluții, pentru că fiecare depunere e un număr. Iată cum îl configurezi și ce presupune în fiecare lună, săptămână și zi.',
      setup: 'Adaugă un tracker în moneda ta, cu ținta {money:5000} și termenul {date:12-31}. Aplicația Progres îți arată apoi cât trebuie să pui deoparte în fiecare zi ca să ajungi acolo, iar două acțiuni rapide înregistrează o depunere dintr-o atingere.',
      pace: [
        { label: 'Pe lună', value: '{money:417}' },
        { label: 'Pe săptămână', value: '{money:96}' },
        { label: 'Pe zi', value: '{money:14}' },
      ],
      paceNote: 'Începi mai târziu de {date:01-01}? Aplicația Progres calculează ritmul din zilele care ți-au rămas.',
      tips: [
        { title: 'Plătește-te întâi pe tine', body: 'Setează un transfer automat în ziua de salariu, apoi înregistrează-l în aplicația Progres în aceeași zi.' },
        { title: 'Înregistrează și micile victorii', body: 'Banii pe care i-ai păstrat renunțând la o cumpărătură din impuls contează. Mută-i în economii și înregistrează-i.' },
        { title: 'Dă-i numele scopului', body: 'Numește trackerul după scopul lui, de exemplu Fond de urgență sau Vacanța de vară. Un obiectiv cu un scop e mai ușor de respectat.' },
      ],
      variant: { title: 'Încearcă provocarea celor 52 de săptămâni', body: 'Pune deoparte {money:1} în prima săptămână, {money:2} în a doua și tot așa, până la {money:52} în săptămâna 52. Setează ținta la total, adică {money:1378}, și înregistrează suma fiecărei săptămâni pe măsură ce o economisești.' },
    },
    debt: {
      meta: {
        title: 'Plata datoriilor: achită {money:6000} în {year} | Progres',
        description: 'Model de rezoluție pentru plata datoriilor: achită {money:6000} în {year}, cu {money:500} pe lună. Înregistrează fiecare plată și vezi ziua în care scapi de datorii.',
      },
      name: 'Achită-ți datoriile',
      card: 'Achită datorii de {money:6000} într-un an',
      h1: 'Achită datorii de {money:6000} în {year}',
      intro: 'Să vezi cum scade un sold e una dintre cele mai bune motivații. Urmărește cât ai achitat, iar fiecare plată te duce mai departe.',
      setup: 'Adaugă un tracker care numără de la {money:0} până la suma pe care vrei s-o achiți, cu termenul {date:12-31}, și înregistrează fiecare plată pe care o faci. Preferi să vezi cum scade soldul? Setează valoarea inițială la cât datorezi și ținta la {money:0}.',
      pace: [
        { label: 'Pe lună', value: '{money:500}' },
        { label: 'Pe săptămână', value: '{money:115}' },
        { label: 'Pe zi', value: '{money:16}' },
      ],
      paceNote: 'Plătești mai mult decât minimul? Înregistrează și diferența și vezi cum se apropie data la care termini.',
      tips: [
        { title: 'Alege o metodă', body: 'Achită mai întâi soldul cel mai mic, pentru victorii rapide (metoda bulgărelui de zăpadă), sau datoria cu dobânda cea mai mare, ca să plătești mai puțin în total (metoda avalanșei).' },
        { title: 'Câte un tracker pentru fiecare datorie', body: 'Urmărește separat fiecare card sau credit și grupează-le într-o categorie ca să le vezi pe toate laolaltă.' },
        { title: 'Înregistrează plățile în ziua de salariu', body: 'Un memento lunar în ziua de salariu îți păstrează obiceiul.' },
      ],
      variant: { title: 'Fără datorii până la o anumită dată', body: 'Ai o dată în minte, de exemplu înainte de o mutare sau de o nuntă? Fă din ea termenul, iar aplicația Progres îți arată cât trebuie să plătești în fiecare zi ca să ajungi acolo.' },
    },
    reading: {
      meta: {
        title: 'Obiectiv de lectură: citește 24 de cărți în {year} | Progres',
        description: 'Model de rezoluție pentru lectură: 24 de cărți în {year}, două pe lună. Înregistrează fiecare carte, vezi-ți ritmul și află dacă ești pe drumul cel bun.',
      },
      name: 'Citește mai multe cărți',
      card: 'Citește 24 de cărți anul acesta',
      h1: 'Citește 24 de cărți în {year}',
      intro: 'Două cărți pe lună înseamnă 24 până la sfârșitul anului. Înregistrează fiecare carte terminată și vezi dacă ești înaintea obiectivului de lectură sau trebuie să accelerezi.',
      setup: 'Adaugă un tracker cu unitatea „Cărți”, ținta 24 și termenul {date:12-31}. Atinge acțiunea rapidă de fiecare dată când termini o carte. Preferi să numeri paginile? Alege în schimb unitatea „Pagini”.',
      pace: [
        { label: 'Pe lună', value: '2 cărți' },
        { label: 'Pe săptămână', value: 'Cam 140 de pagini' },
        { label: 'Pe zi', value: 'Cam 20 de pagini' },
      ],
      paceNote: 'Calculul pornește de la cărți de aproximativ 300 de pagini.',
      tips: [
        { title: 'Citește zilnic la aceeași oră', body: 'Zece pagini la cafeaua de dimineață sau înainte de culcare înseamnă o carte pe lună.' },
        { title: 'Ține pregătită următoarea carte', body: 'Alege-ți următoarea lectură înainte s-o termini pe cea curentă, ca să nu existe pauze între cărți.' },
        { title: 'Cărțile audio contează', body: 'Și ascultatul contează. La fel și o carte scurtă care te readuce la obicei.' },
      ],
      variant: { title: 'Fă din asta un obicei zilnic', body: 'Alege unitatea „Pagini”, setează ținta la 20 și resetarea zilnică. Trackerul o ia de la zero în fiecare dimineață.' },
    },
    running: {
      meta: {
        title: 'Obiectiv de alergare: {distance:1000} în {year} | Progres',
        description: 'Model de rezoluție pentru alergare: {distance:1000} în {year}, cam {distance:19.2} pe săptămână. Înregistrează fiecare alergare, vezi-ți ritmul și când termini.',
      },
      name: 'Aleargă mai mult',
      card: 'Aleargă {distance:1000} într-un an',
      h1: 'Aleargă {distance:1000} în {year}',
      intro: 'Să alergi {distance:1000} într-un an pare mult. Defalcat, înseamnă cam {distance:19.2} pe săptămână, adică trei sau patru alergări ușoare. Iată cum urmărești totul.',
      setup: 'Adaugă un tracker pentru distanță, cu ținta {distance:1000} și termenul {date:12-31}. Înregistrează fiecare alergare cu o acțiune rapidă pentru distanța ta obișnuită sau introdu numărul exact.',
      pace: [
        { label: 'Pe lună', value: '{distance:83.3}' },
        { label: 'Pe săptămână', value: '{distance:19.2}' },
        { label: 'Pe zi', value: '{distance:2.7}' },
      ],
      paceNote: 'Cei mai mulți oameni nu aleargă zilnic, așa că urmărește cifra săptămânală și lasă prognoza să-ți spună dacă ești pe drumul cel bun.',
      tips: [
        { title: 'Crește treptat', body: 'Mulți antrenori recomandă să nu-ți mărești distanța săptămânală cu mai mult de aproximativ 10% o dată.' },
        { title: 'Decide ce se pune la socoteală', body: 'Plimbările, drumețiile și alergările pe bandă pot conta toate pentru un obiectiv de distanță. Hotărăște de la început ce incluzi.' },
        { title: 'Plănuiește săptămânile slabe', body: 'Vacanțele și răcelile se întâmplă. Puțin în plus în săptămânile bune îți dă un avans pentru când ai nevoie de o pauză.' },
      ],
      variant: { title: 'Numără alergările', body: 'Abia începi? Numără alergările, nu distanța: alege unitatea „Antrenamente”, cu ținta 150, adică cam trei pe săptămână.' },
    },
    water: {
      meta: {
        title: 'Câtă apă să bei: 8 pahare pe zi, în fiecare zi | Progres',
        description: 'Model de rezoluție pentru hidratare: bea 8 pahare de apă pe zi, cu un tracker care o ia de la zero în fiecare dimineață. Bifează fiecare pahar dintr-o atingere.',
      },
      name: 'Bea mai multă apă',
      card: '8 pahare pe zi, în fiecare zi',
      h1: 'Bea 8 pahare de apă pe zi',
      intro: 'Să bei mai multă apă e o rezoluție pe care o poți respecta în fiecare zi. Un tracker care se resetează în fiecare dimineață îți dă un obiectiv nou, iar o atingere înregistrează fiecare pahar.',
      setup: 'Adaugă un tracker cu unitatea „Pahare” și ținta 8 și setează-l să se reseteze zilnic. Cu acțiuni rapide pentru unul și două pahare și un widget pe ecranul principal, o înregistrare înseamnă o singură atingere.',
      pace: [
        { label: 'Pe zi', value: '8 pahare' },
        { label: 'Pe săptămână', value: '56 de pahare' },
        { label: 'Într-un an', value: '{n:2920} de pahare' },
      ],
      paceNote: 'Opt pahare e o țintă obișnuită, nu o regulă. Cât îți trebuie depinde de tine, așa că alege un număr care ți se potrivește.',
      tips: [
        { title: 'Ține o sticlă la vedere', body: 'O sticlă plină pe birou e cel mai simplu memento care există.' },
        { title: 'Leag-o de lucruri pe care le faci deja', body: 'Un pahar când te trezești, câte unul la fiecare masă și unul când ajungi acasă te duc aproape până la capăt.' },
        { title: 'Setează un memento', body: 'Un memento după-amiaza salvează zilele în care uiți.' },
      ],
      variant: { title: 'Numără sticlele', body: 'Bei din sticlă? Creează-ți propria unitate, de exemplu Sticle, și setează ținta la câte vrei să bei pe zi.' },
    },
    weight: {
      meta: {
        title: 'Slăbește {weight:15|7} în șase luni: tracker de greutate | Progres',
        description: 'Model de rezoluție pentru slăbit: {weight:15|7} până la {date:06-30}, într-un ritm constant. Înregistrează-ți greutatea și vezi dacă ești pe drumul cel bun.',
      },
      name: 'Slăbește',
      card: 'Slăbește {weight:15|7} în șase luni',
      h1: 'Slăbește {weight:15|7} în șase luni',
      intro: 'Un obiectiv de greutate funcționează cel mai bine într-un ritm constant. Cântărește-te o dată pe săptămână, iar aplicația Progres îți arată cât ai avansat și dacă ești pe drumul cel bun pentru data propusă.',
      setup: 'Setează valoarea inițială la greutatea de azi și ținta la greutatea pe care vrei s-o atingi. Ținta e mai mică, așa că trackerul numără în jos. Dă-i termenul {date:06-30} și înregistrează fiecare cântărire cu „Actualizează valoarea”.',
      pace: [
        { label: 'În șase luni', value: '{weight:15|7}' },
        { label: 'Pe lună', value: '{weight:2.5|1.2}' },
        { label: 'Pe săptămână', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Servicii de sănătate precum NHS din Marea Britanie și CDC din SUA recomandă un ritm treptat, de aproximativ 0,5–1 kg pe săptămână. Discută cu medicul tău despre obiectivul potrivit pentru tine.',
      tips: [
        { title: 'Cântărește-te în aceeași zi a săptămânii', body: 'Greutatea urcă și coboară de la o zi la alta. O cântărire pe săptămână, la aceeași oră, arată tendința reală.' },
        { title: 'Urmărește tendința, nu ziua', body: 'Graficul de pe pagina trackerului arată direcția în care mergi, iar asta contează mai mult decât orice înregistrare luată separat.' },
        { title: 'Urmărește și obiceiurile', body: 'Adaugă trackere pentru lucrurile care te duc acolo, de exemplu antrenamente pe săptămână sau pași pe zi.' },
      ],
      variant: { title: 'Urmărește ce faci, nu cântarul', body: 'Dacă nu te motivează cântarul, urmărește-ți obiceiurile: antrenamente pe săptămână, pași pe zi sau mese gătite acasă pe săptămână, fiecare cu propria resetare.' },
    },
    habits: {
      meta: {
        title: 'Tracker de obiceiuri {year}: sport de 3 ori pe săptămână | Progres',
        description: 'Fă sport de trei ori pe săptămână, cu un tracker care o ia de la capăt în fiecare săptămână. Merge pentru orice obicei, de la meditație la pian.',
      },
      name: 'Formează un obicei',
      card: 'Fă sport de trei ori pe săptămână',
      h1: 'Fă sport de trei ori pe săptămână',
      intro: 'Obiceiurile se construiesc săptămână de săptămână. Un tracker care se resetează în fiecare săptămână îți dă o țintă mică și clară, iar istoricul îți arată fiecare săptămână în care ai atins-o.',
      setup: 'Adaugă un tracker cu unitatea „Antrenamente” și ținta 3 și setează-l să se reseteze săptămânal. Cu o acțiune rapidă care adaugă unu, înregistrezi un antrenament dintr-o singură atingere.',
      pace: [
        { label: 'Pe săptămână', value: '3 antrenamente' },
        { label: 'Pe lună', value: 'Cam 13 antrenamente' },
        { label: 'Într-un an', value: '156 de antrenamente' },
      ],
      paceNote: 'Totalul fiecărei săptămâni rămâne în istoricul trackerului, așa că poți privi în urmă la un an întreg de săptămâni.',
      tips: [
        { title: 'Începe mai mic decât crezi', body: 'Două antrenamente pe săptămână pe care nu le ratezi niciodată sunt mai bune decât cinci pe care nu le poți susține. Crește ținta când ți se pare ușor.' },
        { title: 'Trece-le în calendar', body: 'Alege zilele și ora și setează un memento pentru ele.' },
        { title: 'Nu rata niciodată de două ori', body: 'Un antrenament ratat e doar o mică abatere. Fă-l pe următorul, iar obiceiul rămâne pe drumul cel bun.' },
      ],
      variant: { title: 'Orice obicei funcționează la fel', body: 'Exersează la un instrument 150 de minute pe săptămână, meditează 10 minute pe zi sau învață o limbă străină 5 zile pe săptămână. Alege unitatea, ținta și cât de des se resetează.' },
    },
  },

  labels: {
    kicker: 'Model de rezoluție',
    setupTitle: 'Cum îl configurezi în aplicația Progres',
    paceTitle: 'Ce presupune',
    tipsTitle: 'Sfaturi ca să nu renunți',
    moreTitle: 'Alte modele de rezoluții',
    guideLink: 'Cum să-ți respecți rezoluțiile',
  },

  // The app's own Romanian strings; tracker names as its onboarding writes them.
  app: {
    addTracker: 'Adaugă tracker',
    name: 'Nume',
    unit: 'Unitate',
    initialValue: 'Valoare inițială',
    targetValue: 'Valoare țintă',
    dueDate: 'Termen',
    start: 'Început',
    resets: 'Resetare',
    daily: 'Zilnic',
    weekly: 'Săptămânal',
    quickActions: 'Acțiuni rapide',
    addAmount: 'Adaugă {amount}',
    units: { books: 'Cărți', glasses: 'Pahare', workouts: 'Antrenamente', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Economii', debt: 'Datorie achitată', books: 'Cărți citite', water: 'Apă', workouts: 'Antrenamente' },
  },
};

export default content;
