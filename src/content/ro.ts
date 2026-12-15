// Romanian copy. Informal "tu", as Apple's Romanian support articles and the
// app's Romanian translation write. The app's name and terms follow its Romanian
// glossary: Progres, written „aplicația Progres” in sentences (bare only where a
// title is just the name, so it never reads as the word „progres”), tracker
// (pl. trackere), obiectiv for a goal, valoare țintă (short: ținta), termen,
// acțiuni rapide, resetare, memento (pl. mementouri), widget (pl. widgeturi),
// Centrul de ajutor. In-app labels are the app's own Romanian strings, in „”:
// „Configurări”, „Planificare”, „Exportă trackerele”, „Progres Premium”, the
// „Progres” tab. iOS labels follow Apple's Romanian articles: ecranul principal,
// ecranul de blocare, ține apăsat, Editați, Adăugați widget, Configurări,
// Salvate în iCloud, Abonamente, Partajare familială, Scurtături. Search terms:
// tracker de obiceiuri, obiective, economii, rezoluții de Anul Nou, calculator
// economii, câtă apă să bei pe zi.

import type { SiteContent } from './types';
import resolutions from './resolutions/ro';
import calculators from './calculators/ro';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progres: tracker de obiceiuri și obiective pentru iPhone',
      description: 'Urmărește economiile, datoriile, cărțile, antrenamentele și obiceiurile. Stabilește un termen, iar aplicația Progres îți arată cât să faci zilnic și când termini.',
    },
    heroBefore: 'Trackerul de obiective care îți arată ',
    heroAccent: 'ziua în care termini',
    heroAfter: '',
    intro: 'Atinge obiectivele pe care ți le-ai propus anul acesta. Aplicația Progres urmărește tot ce se poate număra, de la economii și cărți la kilometri și antrenamente, și îți arată dintr-o privire cât ai avansat.',
    heroChips: { savings: 'Economii', debt: 'Plata datoriilor', reading: 'Lectură', running: 'Alergare', water: 'Apă', weight: 'Greutate', habits: 'Obiceiuri' },
    forecastKicker: 'Prognoze și termene',
    forecastTitle: 'Află în fiecare zi dacă ești pe drumul cel bun',
    forecastBody: 'Stabilește un termen pentru un obiectiv, iar aplicația Progres calculează cât trebuie să faci în fiecare zi. Înregistrează pe parcurs și vezi dacă ești înainte sau în urmă și când vei termina.',
    forecastPoints: [
      { title: 'Prognoze pentru obiective', body: 'Vezi-ți ritmul, dacă ești înainte sau în urmă și ziua în care îți atingi ținta.' },
      { title: 'Termene și ritm zilnic', body: 'Află exact cât să faci azi ca să termini la timp.' },
    ],
    trackTitle: 'Urmărește tot ce se poate număra',
    trackIntro: 'Bani, timp, distanță, greutate, cărți, pagini, pahare de apă, pași sau o unitate pe care o numești tu. Dacă se poate număra, se poate urmări în aplicația Progres.',
    trackItems: [
      { title: 'Economii', body: 'Construiește un fond de urgență sau strânge bani pentru o călătorie' },
      { title: 'Plata datoriilor', body: 'Achită un card de credit până la data pe care o alegi' },
      { title: 'Lectură', body: 'Citește 24 de cărți anul acesta sau 20 de pagini pe zi' },
      { title: 'Alergare și antrenamente', body: 'Aleargă 800 de kilometri sau fă sport de trei ori pe săptămână' },
      { title: 'Apă', body: 'Bea 8 pahare pe zi și ia-o de la zero în fiecare dimineață' },
      { title: 'Greutate', body: 'Slăbește 7 kilograme într-un ritm constant' },
      { title: 'Obiceiuri și exercițiu', body: 'Exersează la chitară sau învață o limbă străină câteva ore pe săptămână' },
      { title: 'Orice altceva', body: 'Numără puncte, vânzări, abonați sau ore de studiu' },
    ],
    widgetsKicker: 'Widgeturi și acțiuni rapide',
    widgetsTitle: 'Înregistrează progresul dintr-o atingere',
    widgetsBody: 'Pune trackerele pe ecranul principal sau pe ecranul de blocare și actualizează-le direct din widget. În aplicație, acțiunile rapide adună, scad sau finalizează dintr-o singură atingere.',
    widgetsPoints: [
      'Widgeturi pentru ecranul principal, ecranul de blocare și desktopul Mac-ului',
      'Două acțiuni rapide pe fiecare tracker, de exemplu +1 carte sau +100 lei',
      'Siri și Scurtături actualizează un tracker fără să deschizi aplicația',
    ],
    moreTitle: 'Și tot ce-ți mai trebuie',
    more: [
      { title: 'Obiective care se resetează', body: 'Ținte zilnice, săptămânale, lunare, trimestriale sau anuale care o iau singure de la capăt.' },
      { title: 'Tendințe și istoric', body: 'Grafice cu fiecare înregistrare pe zi, săptămână, lună, an sau de la început.' },
      { title: 'Unități potrivite', body: 'Monede, timp, greutate, distanță, cărți, pagini, pahare, pași sau unitățile tale.' },
      { title: 'Mementouri', body: 'Un imbold să-ți înregistrezi progresul în zilele care ți se potrivesc.' },
      { title: 'Personalizare', body: 'Categorii, culori, teme și pictograme pentru aplicație.' },
      { title: 'iPhone, iPad și Mac', body: 'Trackerele tale rămân sincronizate pe toate dispozitivele prin iCloud.' },
    ],
    faqTitle: 'Întrebări',
    faq: [
      { q: 'Ce pot urmări cu aplicația Progres?', a: 'Orice se poate număra: bani economisiți sau datorii achitate, cărți sau pagini citite, kilometri alergați, antrenamente, pahare de apă, greutate, ore de exercițiu sau o unitate pe care o numești tu. Fiecare tracker are o valoare curentă și o valoare țintă și poate avea un termen sau se poate reseta în fiecare zi, săptămână, lună, trimestru sau an.' },
      { q: 'Cum funcționează prognozele pentru obiective?', a: 'Aplicația Progres îți calculează ritmul recent din înregistrările pe care le faci. Pe baza lui îți arată dacă ești înainte sau în urmă și ziua în care îți vei atinge ținta dacă păstrezi ritmul. Dacă obiectivul are un termen, îți arată și cât trebuie să faci în fiecare zi ca să termini la timp.' },
      { q: 'Funcționează aplicația Progres pe iPad și pe Mac?', a: 'Da. Rulează pe iPhone și iPad cu iOS 17 sau o versiune ulterioară și pe Mac cu macOS 14 Sonoma sau o versiune ulterioară, iar trackerele se sincronizează între ele prin iCloud.' },
      { q: 'În ce limbi este disponibilă aplicația Progres?', a: 'În 33 de limbi: română, engleză, arabă, catalană, cehă, chineză (simplificată și tradițională), coreeană, daneză, ebraică, filipineză, finlandeză, franceză, germană, greacă, hindi, indoneziană, italiană, japoneză, maghiară, malaeză, neerlandeză, norvegiană, poloneză, portugheză, rusă, slovacă, spaniolă, suedeză, thailandeză, turcă, ucraineană și vietnameză.' },
    ],
    ctaTitle: 'Începe să-ți urmărești obiectivele',
    ctaBody: 'Aplicația Progres pentru iPhone, iPad și Mac.',
  },

  features: {
    meta: {
      title: 'Funcții: prognoze, widgeturi și multe altele | Progres',
      description: 'Prognoze pentru obiective, termene cu ritm zilnic, grafice, widgeturi, acțiuni rapide, mementouri și sincronizare prin iCloud: tot ce poate face aplicația Progres.',
    },
    h1: 'Tot ce poate face aplicația Progres',
    intro: 'Aplicația Progres urmărește tot ce se poate număra și îți arată cât ai avansat. Iată toate funcțiile, de la prognoze pentru obiective la widgeturi.',
    sections: [
      {
        title: 'Prognoze pentru obiective',
        body: 'Aplicația Progres îți calculează ritmul din înregistrările pe care le faci, apoi îți arată dacă ești înainte sau în urmă și ziua în care îți vei atinge ținta.',
        points: ['Ritmul tău recent, pe zi sau pe săptămână', 'Cu câte zile ești înainte sau în urmă', 'O dată de final care se actualizează la fiecare înregistrare'],
        screen: 'forecast',
      },
      {
        title: 'Termene și ritm zilnic',
        body: 'Stabilește un termen pentru un obiectiv, iar aplicația Progres îți arată exact cât trebuie să faci în fiecare zi ca să termini la timp.',
        points: ['O dată de început și un termen pentru orice obiectiv', 'Ritmul zilnic direct în lista de trackere', 'Muți data, iar ritmul se actualizează'],
        screen: 'due-date',
      },
      {
        title: 'Tendințe și istoric',
        body: 'Pagina trackerului adună într-un singur loc progresul, tendințele și fiecare înregistrare.',
        points: ['Grafice pe zi, săptămână, lună, an sau de la început', 'Fiecare înregistrare, cu nota ei, gata de editat', 'Resetările marcate pe grafic'],
        screen: 'debt',
      },
      {
        title: 'Acțiuni rapide',
        body: 'Fiecare tracker are două acțiuni rapide care adună, scad sau finalizează dintr-o atingere, așa că o înregistrare durează câteva secunde.',
        points: ['Adună sau scade o valoare fixă ori introdu alta', 'Finalizează un obiectiv dintr-o atingere', 'Ține apăsat pe un tracker pe iPhone și iPad sau dă clic dreapta pe el pe Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgeturi',
        body: 'Vezi trackerele pe ecranul principal, pe ecranul de blocare și pe desktopul Mac-ului și înregistrează progresul direct din widget.',
        points: ['Bare de progres sau grafice, pentru unul sau mai multe trackere', 'Acțiuni rapide direct în widget', 'Widgeturi pe ecranul de blocare care îți arată progresul dintr-o privire'],
        screen: 'widgets',
      },
      {
        title: 'Obiective care se resetează',
        body: 'Pentru țintele care se repetă, un tracker o poate lua singur de la capăt, păstrând fiecare perioadă trecută în istoric.',
        points: ['Resetări zilnice, săptămânale, lunare, trimestriale sau anuale', 'Alege ziua în care începe săptămâna sau luna ta', 'Perioadele trecute rămân în istoric'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Și nu e tot',
    more: [
      { title: 'Unități potrivite', body: 'Monede, timp, greutate, distanță, cărți, pagini, pahare, pași sau o unitate pe care o numești tu.' },
      { title: 'Mementouri', body: 'Un imbold să-ți înregistrezi progresul în fiecare zi, în fiecare săptămână sau în zilele care ți se potrivesc.' },
      { title: 'Siri și Scurtături', body: 'Crește, scade sau setează valoarea unui tracker ori verifică-i progresul fără să deschizi aplicația.' },
      { title: 'Categorii și arhivă', body: 'Grupează trackerele în categorii și arhivează-le pe cele terminate.' },
      { title: 'Personalizare', body: 'Alege culori pentru fiecare tracker, o temă luminoasă sau întunecată și o pictogramă pentru aplicație.' },
      { title: 'iPhone, iPad și Mac', body: 'Trackerele tale rămân sincronizate pe toate dispozitivele prin iCloud.' },
      { title: 'Partajează-ți progresul', body: 'Partajează un card cu progresul oricărui tracker, cu un grafic dacă vrei.' },
      { title: 'Import și export', body: 'Salvează trackerele într-un fișier și readu-le pe orice dispozitiv.' },
    ],
  },

  support: {
    meta: {
      title: 'Ajutor pentru aplicația Progres: obiective, widgeturi și iCloud',
      description: 'Răspunsuri la întrebări frecvente despre aplicația Progres: adăugarea trackerelor, termene și prognoze, widgeturi, sincronizare iCloud, achiziții și contact.',
    },
    h1: 'Centrul de ajutor',
    intro: 'Răspunsuri la cele mai frecvente întrebări despre aplicația Progres. Dacă nu o găsești aici pe a ta, scrie-ne și îți răspundem în câteva zile.',
    jumpTo: 'Sari la',
    sections: [
      {
        id: 'getting-started',
        title: 'Primii pași',
        faq: [
          { q: 'Cum adaug un tracker?', a: 'Atinge + în fila „Progres”. Dă-i trackerului un nume, o unitate, o valoare curentă și o valoare țintă. Poți adăuga și un termen, o resetare periodică, acțiuni rapide, o categorie și culori.' },
          { q: 'Cum îmi înregistrez progresul?', a: 'Atinge un tracker ca să-l deschizi și adaugă o înregistrare care crește, scade sau setează valoarea. Ca să mergi mai repede, ține apăsat pe tracker (sau dă clic dreapta pe el pe Mac) ca să folosești acțiunile rapide ori folosește un widget.' },
          { q: 'Poate un obiectiv să scadă în loc să crească?', a: 'Da. Setează valoarea țintă sub valoarea inițială, ca pentru kilogramele de dat jos sau datoria de achitat, iar aplicația Progres urmărește scăderea.' },
          { q: 'Cum grupez trackerele în categorii?', a: 'Editează un tracker și alege o categorie sau creează categorii în „Configurări” din aplicație. Ca să-ți faci ordine în listă, arhivează trackerele terminate: rămân în arhivă, cu tot istoricul lor.' },
          { q: 'Pe ce dispozitive funcționează aplicația Progres?', a: 'Pe iPhone și iPad cu iOS 17 sau o versiune ulterioară și pe Mac cu macOS 14 Sonoma sau o versiune ulterioară.' },
        ],
      },
      {
        id: 'goals',
        title: 'Obiective, termene și prognoze',
        faq: [
          { q: 'Cum setez un termen?', a: 'Editează trackerul și, la „Planificare”, alege „Termen”, apoi setează data de început și termenul. Aplicația Progres îți arată apoi cât trebuie să faci în fiecare zi ca să termini la timp.' },
          { q: 'Cum se calculează ritmul zilnic?', a: 'Aplicația Progres împarte cât mai ai până la țintă la zilele rămase până la termen. La un obiectiv care se resetează, folosește zilele rămase până la următoarea resetare.' },
          { q: 'De ce nu văd încă o prognoză?', a: 'Ca să-ți calculeze ritmul, prognoza are nevoie de o valoare țintă și de înregistrări în cel puțin trei zile diferite. Continuă să înregistrezi, iar prognoza apare pe pagina trackerului.' },
          { q: 'Ce se întâmplă când un tracker se resetează?', a: 'În ziua resetării, trackerul revine la valoarea inițială și începe o perioadă nouă. Perioadele anterioare rămân în istoric, ca să vezi cum a mers fiecare.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgeturi și Scurtături',
        faq: [
          { q: 'Cum adaug un widget al aplicației Progres?', a: 'Ține apăsat pe o zonă goală a ecranului principal, atinge Editați, apoi Adăugați widget și alege aplicația Progres. Ca să alegi trackerele, ține apăsat pe widget și alege Editați widgetul. Apple explică pașii pentru [ecranul principal și ecranul de blocare de pe iPhone](https://support.apple.com/ro-ro/118610) și pentru [desktopul Mac-ului](https://support.apple.com/ro-ro/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Aplicația Progres nu apare în lista de widgeturi', a: 'Deschide aplicația Progres cel puțin o dată după ce o instalezi, apoi repornește dispozitivul.' },
          { q: 'Widgetul nu se actualizează', a: 'Repornește dispozitivul și verifică dacă aplicația Progres și iOS, iPadOS sau macOS sunt actualizate la cea mai nouă versiune.' },
          { q: 'Pot actualiza un tracker cu Siri?', a: 'Da. Aplicația Progres adaugă în aplicația Scurtături acțiuni care cresc, scad sau setează valoarea unui tracker și îi verifică progresul. Folosește-le cu Siri, de pe ecranul principal sau în propriile scurtături.' },
        ],
      },
      {
        id: 'sync',
        title: 'Sincronizare și date',
        faq: [
          { q: 'Trackerele nu se sincronizează între dispozitive', a: 'Pe fiecare dispozitiv, verifică dacă te-ai autentificat cu același cont Apple și dacă aplicația Progres este activată în Configurări > [numele tău] > iCloud > Salvate în iCloud (pe Mac, Configurări sistem > [numele tău] > iCloud). Asigură-te că ai destul spațiu în iCloud, actualizează aplicația Progres și sistemul și repornește dispozitivele.' },
          { q: 'Pot face o copie de rezervă a trackerelor?', a: 'Da. În „Configurări” din aplicație, alege „Exportă trackerele” ca să le salvezi într-un fișier și „Importă trackere” ca să le aduci înapoi pe orice dispozitiv.' },
          { q: 'Cum îmi șterg toate datele?', a: 'În „Configurări” din aplicație, alege „Șterge toate datele”. Opțiunea șterge toate trackerele și înregistrările și nu poate fi anulată, așa că exportă mai întâi o copie de rezervă dacă s-ar putea să ai nevoie de ele mai târziu.' },
          { q: 'Colectează aplicația Progres datele mele?', a: 'Aplicația Progres nu colectează nicio informație de identificare personală. Trackerele se sincronizează prin propriul tău cont iCloud. Citește [politica de confidențialitate](/policies/) (în engleză) pentru detalii.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Achiziții',
        faq: [
          { q: 'Cum restaurez o achiziție?', a: 'În „Configurări” din aplicație, deschide „Progres Premium” și atinge „Restaurează”. Asigură-te că te-ai autentificat în App Store cu contul Apple cu care ai făcut achiziția.' },
          { q: 'Cum anulez un abonament?', a: 'Abonamentele sunt gestionate de Apple. Pe iPhone sau iPad, deschide Configurări, atinge numele tău, apoi Abonamente. Anulează cu cel puțin 24 de ore înainte de reînnoire ca să eviți următoarea plată.' },
          { q: 'Funcționează Partajarea familială?', a: 'Da. Partajarea familială este activată pentru toate achizițiile și abonamentele.' },
          { q: 'Cum primesc o rambursare?', a: 'Doar Apple poate face rambursări, prin [reportaproblem.apple.com](https://reportaproblem.apple.com/). Dacă ceva nu funcționează, scrie-ne mai întâi și vom face tot posibilul să rezolvăm.' },
        ],
      },
    ],
    contactTitle: 'Mai ai nevoie de ajutor?',
    contactBody: 'Scrie-ne la support@shayesapps.com cu întrebări, erori găsite sau idei. Citim fiecare mesaj și răspundem în câteva zile.',
  },


  resolutions,
  calculators,

  // Tracker names as the app's Romanian screenshot demo and onboarding write
  // them; the other fields are the app's own Romanian strings, in the plural
  // form for the demo's targets (24 de cărți, 8 pahare, 150 de minute, 14 zile).
  demo: {
    savings: 'Fond de urgență',
    debt: 'Datorie card de credit',
    books: 'Cărți citite',
    distance: 'Kilometri alergați',
    water: 'Apă',
    weight: 'Greutate',
    practice: 'Exerciții de engleză',
    booksProgress: '{value} / {target} de cărți',
    glassesProgress: '{value} / {target} pahare',
    minutesProgress: '{value} / {target} de minute',
    perDay: '{amount}/zi',
    onTrack: 'Conform planului',
    daysAhead: '14 zile de avans',
    due: 'Termen: {date}',
    paceByDue: 'Până la {date}, ai nevoie de {pace} ca să termini.',
    finishAtPace: 'În ritmul tău de {pace}, pe {date} vei atinge obiectivul.',
    recentPace: 'Ritm recent',
    scopes: ['Zi', 'Săpt.', 'Lună', 'An', 'Tot'],
    listLabel: 'Exemple de trackere în aplicația Progres',
  },

  screenAlt: {
    list: 'Lista de trackere din aplicația Progres, cu obiective de economii, lectură, alergare și greutate',
    forecast: 'Un obiectiv de economii în aplicația Progres, cu prognoza și data de final',
    'due-date': 'Un obiectiv de lectură cu termenul și ritmul necesar ca să termini la timp',
    debt: 'Un tracker pentru plata datoriilor, cu graficul tendinței și istoricul',
    'quick-actions': 'Acțiunile rapide ale unui tracker în aplicația Progres',
    widgets: 'Widgeturi ale aplicației Progres pe ecranul principal al iPhone-ului',
    habits: 'Un tracker zilnic pentru apă, care o ia de la zero în fiecare zi',
  },

  labels: {
    readMore: 'Toate funcțiile',
    lastUpdated: 'Ultima actualizare',
    version: 'Versiune',
  },
};

export default content;
