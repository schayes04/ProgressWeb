// Calculadores gratuïtes, Catalan. Voice ("tu") and terms (seguiment, valor
// objectiu, data límit, accions ràpides) match the rest of the Catalan copy and
// the app's translation; the app is "l’app Progrés" in a sentence. Result sentences
// put "el dia" before dates the page script fills in, so the article never needs
// eliding ("el dia 1 de gener", not "el 1 de gener"). Search terms: calculadora
// d’estalvi, quant estalviar al mes, mètode bola de neu, mètode allau, repte de
// lectura, quanta aigua cal beure al dia, pes objectiu.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Calculadores gratuïtes: estalvi, deutes, lectura | Progrés',
      description: 'Calculadores gratuïtes per als teus objectius: quant estalviar, quan quedaràs lliure de deutes, pàgines al dia, quilòmetres a la setmana, aigua i pes.',
    },
    name: 'Calculadores',
    h1: 'Calculadores gratuïtes per als teus objectius',
    intro: 'Converteix un objectiu en un pla. Cada calculadora et diu què cal fer cada mes, cada setmana o cada dia, i com en pots fer el seguiment a l’app Progrés.',
    resolutionsTitle: 'Prepares els propòsits d’any nou?',
    resolutionsBody: 'Cada calculadora va amb una plantilla de propòsit, amb els valors que has d’introduir a l’app Progrés i consells per no abandonar.',
    resolutionsLink: 'Mira les plantilles de propòsits',
    ctaTitle: 'Assoleix els teus objectius amb l’app Progrés',
    ctaBody: 'L’app Progrés per a iPhone, iPad i Mac.',
  },

  fromResolutions: {
    title: 'Fes els teus propis càlculs',
    body: 'Calculadores gratuïtes per estalviar, pagar deutes, llegir, córrer, beure aigua i arribar al pes que vols.',
  },

  savings: {
    meta: {
      title: 'Calculadora d’estalvi: quant estalviar cada mes | Progrés',
      description: 'Calcula quant has d’estalviar cada mes, cada setmana i cada dia per arribar al teu objectiu d’estalvi en una data concreta, amb interessos o sense.',
    },
    name: 'Calculadora d’estalvi',
    card: 'Quant estalviar cada mes per arribar a un objectiu en una data',
    h1: 'Calculadora d’objectiu d’estalvi',
    intro: 'Introdueix quant vols estalviar i quan ho necessites. Mira què cal cada mes, cada setmana i cada dia, i configura un seguiment per arribar-hi.',
    templateCta: 'Calcula el teu pla d’estalvi amb la calculadora',
    trackBody: 'Afegeix un seguiment amb aquests valors. L’app Progrés et mostra quant has de reservar cada dia, ho actualitza cada vegada que registres un ingrés i et diu si vas bé.',
    howTitle: 'Com funciona la calculadora',
    how: [
      'Agafa el que et queda per estalviar, és a dir, l’objectiu menys el que ja has estalviat, i ho reparteix en el temps que falta fins a la data objectiu. Estalviar {money:5000} de l’{date:01-01} al {date:12-31} surt a uns {money:417} al mes, {money:96} a la setmana o {money:14} al dia.',
      'Si hi afegeixes un tipus d’interès, la calculadora suposa que els interessos es paguen cada mes i es queden al compte, així que hi has de posar una mica menys. Els imports s’arrodoneixen a l’alça, perquè acabis a temps.',
    ],
    faq: [
      { q: 'Quant hauria d’estalviar cada mes?', a: 'Agafa el teu objectiu, resta-hi el que ja has estalviat i divideix-ho entre els mesos que et queden. La calculadora ho fa per tu i també et mostra els imports setmanals i diaris, que poden semblar més fàcils de gestionar.' },
      { q: 'Com puc estalviar {money:5000} en un any?', a: 'Reserva uns {money:417} al mes, {money:96} a la setmana o {money:14} al dia. Una transferència automàtica el dia que cobres fa que estalviar sigui el més normal, i un seguiment a l’app Progrés et mostra si vas avançat o endarrerit.' },
      { q: 'I si començo tard o em salto un mes?', a: 'Canvia la data d’inici i la calculadora recalcularà l’import amb el temps que et queda. A l’app Progrés, el ritme diari s’actualitza cada vegada que registres, així sempre saps què cal per recuperar-te.' },
    ],
    fields: {
      goal: 'Objectiu d’estalvi',
      saved: 'Estalviat fins ara',
      rate: 'Tipus d’interès',
      rateHint: 'La TAE del teu compte d’estalvi.',
    },
    out: {
      label: 'Estalvi mensual',
      sentence: 'Estalvia {month} al mes a partir del dia {start} per arribar a {goal} el dia {due}.',
      interest: 'Interessos guanyats',
      done: 'Ja has estalviat {goal}. Per què no et marques un objectiu més gran?',
    },
  },

  debt: {
    meta: {
      title: 'Calculadora de deutes: bola de neu o allau | Progrés',
      description: 'Compara el mètode bola de neu i el mètode allau: descobreix quan quedaràs lliure de deutes, quants interessos pagaràs i quin deute has de liquidar primer.',
    },
    name: 'Calculadora per pagar deutes',
    card: 'Bola de neu o allau: quan quedaràs lliure de deutes',
    h1: 'Calculadora de deutes: bola de neu o allau?',
    intro: 'Fes una llista dels teus deutes i del que pots pagar cada mes. Descobreix quan quedaràs lliure de deutes amb cada mètode, quants interessos pagaràs i quin deute has d’atacar primer.',
    templateCta: 'Compara bola de neu i allau amb la calculadora de deutes',
    trackBody: 'Afegeix un seguiment amb aquests valors i registra cada pagament quan el facis. L’app Progrés et mostra quant has avançat i si vas bé per quedar lliure de deutes a temps. Prefereixes seguir cada deute per separat? Afegeix un seguiment per deute i agrupa’ls en una categoria.',
    howTitle: 'Bola de neu o allau?',
    how: [
      'Tots dos mètodes paguen el mínim de cada deute i destinen la resta del pressupost mensual a un sol deute alhora. Quan aquest deute queda liquidat, el seu pagament passa al següent, així pagues el mateix import cada mes fins que quedes lliure de deutes.',
      'El mètode bola de neu liquida primer el saldo més petit. Et treus de sobre el primer deute abans, i aquestes victòries ràpides ajuden molta gent a continuar. El mètode allau liquida primer el tipus d’interès més alt, així pagues menys interessos en total.',
      'La calculadora suma els interessos de cada deute mensualment i suposa que no demanes més préstecs. Les xifres exactes de la teva entitat poden variar una mica.',
    ],
    faq: [
      { q: 'Què és el mètode bola de neu?', a: 'Pagues el mínim de cada deute i destines els diners que et sobren al saldo més petit. Quan l’has liquidat, el seu pagament passa al següent més petit, i els pagaments creixen com una bola de neu.' },
      { q: 'Què és el mètode allau?', a: 'Pagues el mínim de cada deute i destines els diners que et sobren al deute amb el tipus d’interès més alt. És el que costa menys en interessos, perquè el deute més car és el primer que desapareix.' },
      { q: 'Quin mètode és millor?', a: 'El mètode allau costa el mateix o menys en interessos. El mètode bola de neu et dona victòries més ràpides. El millor mètode és el que podràs mantenir, així que si la diferència d’interessos és petita, potser les primeres victòries valen la pena.' },
    ],
    fields: {
      debts: 'Els teus deutes',
      name: 'Nom',
      balance: 'Saldo',
      rate: 'Tipus d’interès',
      minimum: 'Pagament mínim',
      samples: ['Targeta de crèdit', 'Préstec del cotxe', 'Préstec personal'],
      newName: 'Deute {n}',
      add: 'Afegeix un deute',
      remove: 'Elimina {name}',
      extra: 'Pagament extra cada mes',
      extraHint: 'A més dels pagaments mínims.',
    },
    out: {
      budget: 'En total pagues {amount} al mes.',
      snowball: 'Bola de neu',
      snowballHint: 'Primer el saldo més petit',
      avalanche: 'Allau',
      avalancheHint: 'Primer el tipus d’interès més alt',
      debtFree: 'Lliure de deutes',
      time: 'Durada',
      interest: 'Interessos totals',
      first: 'Primer deute liquidat',
      order: 'Ordre',
      saves: 'El mètode allau t’estalvia {amount} en interessos.',
      sooner: 'El mètode bola de neu liquida el primer deute {time} abans.',
      same: 'Tots dos mètodes liquiden aquests deutes en el mateix ordre, així que el resultat és el mateix.',
      never: 'Aquests pagaments no cobreixen els interessos, així que el saldo no para de créixer. Augmenta el pagament extra o els pagaments mínims.',
      tooLong: 'Amb aquests pagaments trigaries més de 50 anys. Prova amb un pagament extra més gran.',
      incomplete: 'Introdueix un saldo, un tipus d’interès i un pagament mínim per a cada deute.',
    },
  },

  reading: {
    meta: {
      title: 'Objectiu de lectura: quantes pàgines al dia? | Progrés',
      description: 'Descobreix quantes pàgines al dia has de llegir per arribar al teu objectiu de lectura, ja siguin 12, 24 o 52 llibres aquest any, i quant de temps et portarà.',
    },
    name: 'Calculadora de lectura',
    card: 'Pàgines al dia per arribar al teu objectiu de llibres',
    h1: 'Calculadora d’objectiu de lectura',
    intro: 'Introdueix quants llibres vols llegir i per a quan. Mira quantes pàgines al dia necessites, quant de temps et porta i cada quant acabaràs un llibre.',
    templateCta: 'Calcula les pàgines diàries amb la calculadora de lectura',
    trackBody: 'Afegeix un seguiment amb aquests valors i toca l’acció ràpida cada vegada que acabis un llibre. L’app Progrés et mostra si vas avançat respecte al teu objectiu de lectura o si has d’accelerar.',
    howTitle: 'Com funciona la calculadora',
    how: [
      'Multiplica els llibres que et queden per la seva llargada mitjana i divideix les pàgines entre els dies que falten fins a la data objectiu. Llegir 24 llibres de 300 pàgines en un any són {n:7200} pàgines, unes 20 pàgines al dia.',
      'El temps de lectura depèn de la teva velocitat. 40 pàgines per hora és un ritme tranquil per a una novel·la normal; cronometra’t durant deu minuts per saber el teu.',
    ],
    faq: [
      { q: 'Quantes pàgines al dia per llegir 52 llibres a l’any?', a: 'Unes 43 pàgines al dia, si els teus llibres tenen 300 pàgines de mitjana. A 40 pàgines per hora, és una mica més d’una hora al dia.' },
      { q: 'Quants llibres puc llegir en un any?', a: 'Llegint 20 pàgines al dia arribes a uns 24 llibres de 300 pàgines a l’any. Deu pàgines al dia són uns 12 llibres.' },
      { q: 'Els audiollibres compten?', a: 'És el teu objectiu, així que decideixes tu. Molts lectors els compten. Registra’ls al mateix seguiment o afegeix-ne un altre per a l’escolta.' },
    ],
    fields: {
      books: 'Llibres per llegir',
      pages: 'Pàgines per llibre',
      read: 'Llibres llegits fins ara',
      speed: 'Velocitat de lectura',
      speedHint: 'Pàgines per hora.',
    },
    out: {
      label: 'Lectura diària',
      sentence: 'Llegeix {pages} al dia per acabar {books} el dia {due}.',
      minutes: 'Temps de lectura al dia',
      month: 'Llibres al mes',
      everyBook: 'Un llibre cada',
      done: 'Ja has llegit {books}. Per què no et marques un objectiu més gran?',
    },
  },

  running: {
    meta: {
      title: 'Objectiu de córrer: quants km a la setmana? | Progrés',
      description: 'Converteix un objectiu anual de córrer, com ara {distance:1000}, en una distància setmanal i per sortida, amb un pla per arribar-hi sense riscos.',
    },
    name: 'Calculadora de cursa',
    card: 'Distància setmanal per a un objectiu anual de córrer',
    h1: 'Calculadora d’objectiu de cursa',
    intro: 'Introdueix el teu objectiu de distància i quants cops corres. Mira quanta distància has de fer cada setmana i a cada sortida, i com arribar-hi de mica en mica.',
    templateCta: 'Planifica la distància setmanal amb la calculadora de cursa',
    trackBody: 'Afegeix un seguiment amb aquests valors i registra cada sortida amb una acció ràpida. L’app Progrés et mostra el ritme i si vas bé per acabar a temps.',
    howTitle: 'Com funciona la calculadora',
    how: [
      'Divideix la distància que et queda entre les setmanes que falten fins a la data objectiu, i després entre les sortides que fas cada setmana. Córrer {distance:1000} en un any són uns {distance:19.2} a la setmana, o {distance:6.4} per sortida amb tres sortides setmanals.',
      'Ara corres menys? Introdueix la teva distància setmanal actual per obtenir un pla progressiu. Molts entrenadors recomanen no afegir més d’un 10 % per setmana, així que el pla augmenta a aquest ritme i després manté una distància setmanal que et permet arribar a temps igualment.',
    ],
    faq: [
      { q: 'Quant és a la setmana córrer {distance:1000} a l’any?', a: 'Uns {distance:19.2} a la setmana, o {distance:2.7} al dia. Tres sortides a la setmana d’uns {distance:6.4} cadascuna t’hi porten.' },
      { q: 'A quin ritme he d’augmentar la distància setmanal?', a: 'Una pauta habitual és no augmentar més d’un 10 % per setmana, amb una setmana més suau de tant en tant. Augmenta a poc a poc i escolta el teu cos.' },
      { q: 'Caminar compta per a un objectiu de córrer?', a: 'És el teu objectiu, així que decideixes tu. Les caminades, les excursions i les curses a la cinta poden comptar. Decideix des del principi què hi inclouràs i registra-ho al mateix seguiment.' },
    ],
    fields: {
      goal: 'Objectiu de distància',
      done: 'Ja corregut',
      runs: 'Sortides a la setmana',
      now: 'Quant corres ara a la setmana',
      nowHint: 'Per a un pla que t’acosti a l’objectiu de mica en mica.',
    },
    out: {
      label: 'Distància setmanal',
      sentence: 'Corre {week} a la setmana per arribar a {goal} el dia {due}.',
      perRun: 'Per sortida',
      ramp: 'Ara corres {now} a la setmana? Afegeix-hi un 10 % cada setmana i el dia {date} arribaràs a {target} a la setmana. Mantén-t’hi i acabaràs a temps.',
      rampTooShort: 'Si afegeixes un 10 % per setmana a partir de {now}, no hi arribaràs a temps per al dia {due}. Prova una data més tardana o una distància més curta.',
      already: 'Amb {now} a la setmana, ja corres prou per acabar a temps.',
      done: 'Ja has corregut {goal}. Per què no et marques un objectiu més gran?',
    },
    tracker: { mile: 'Milles corregudes', kilometer: 'Quilòmetres correguts' },
  },

  water: {
    meta: {
      title: 'Quanta aigua cal beure al dia? Calculadora | Progrés',
      description: 'Calcula aproximadament quanta aigua has de beure al dia segons el teu pes i l’exercici que fas, i quants gots són. Després, fes-ne el seguiment a l’app Progrés.',
    },
    name: 'Calculadora d’aigua',
    card: 'Quanta aigua has de beure al dia',
    h1: 'Quanta aigua cal beure al dia?',
    intro: 'Introdueix el teu pes i quant d’exercici fas. Mira aproximadament quanta aigua has de beure cada dia i quants gots són.',
    templateCta: 'Troba el teu objectiu diari amb la calculadora d’aigua',
    trackBody: 'Afegeix un seguiment amb aquests valors. Torna a començar de zero cada matí, i una acció ràpida o un giny registra cada got amb un toc.',
    howTitle: 'Com funciona la calculadora',
    how: [
      'Parteix d’una regla pràctica habitual: uns 33 ml d’aigua per cada quilo de pes. Hi suma {volume:12|350} per cada mitja hora d’exercici, i {volume:17|500} si fa calor o sues molt.',
      'Com a referència, les [National Academies dels EUA](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) xifren les necessitats totals d’aigua en uns {volume:91|2700} al dia per a les dones i {volume:125|3700} per als homes, dels quals un 80 % prové de les begudes i la resta, dels aliments.',
      'És una estimació per a adults sans, no un consell mèdic. Per a la majoria de la gent, la set és una bona guia. Si tens una malaltia del cor o dels ronyons, o estàs embarassada o alletes, pregunta al teu metge quanta aigua et convé.',
    ],
    faq: [
      { q: 'Quanta aigua hauria de beure al dia?', a: 'Depèn de la teva mida, de l’activitat que facis i del temps que faci. Una estimació habitual és d’uns 33 ml per quilo de pes: uns {volume:80|2300} per a una persona de {weight:160|70}, i més quan fas exercici.' },
      { q: 'El cafè i el te compten?', a: 'Sí. L’aigua, la llet, el te i el cafè compten per als líquids que necessites, i també l’aigua dels aliments, com la fruita, la verdura i la sopa.' },
      { q: 'Com puc beure més aigua?', a: 'Tingues una ampolla a la vista, beu un got a cada àpat i registra’ls tots a l’app Progrés. Veure quants gots et queden per al dia t’anima a beure el següent.' },
    ],
    fields: {
      weight: 'El teu pes',
      exercise: 'Exercici al dia',
      exerciseHint: 'En minuts.',
      hot: 'On visc fa calor, o suo molt',
      glass: 'Mida del got',
    },
    out: {
      label: 'Aigua al dia',
      sentence: 'Intenta beure uns {total} al dia: {glasses} de {size}.',
      base: 'Pel teu pes',
      exercise: 'Per l’exercici',
      hot: 'Per la calor',
      glasses: 'Gots al dia',
      note: 'Una estimació per a adults sans. Els aliments també t’aporten aigua, i la set és una bona guia.',
    },
  },

  weight: {
    meta: {
      title: 'Calculadora de pes objectiu: quan hi arribaràs? | Progrés',
      description: 'Descobreix quin dia arribaràs al teu pes objectiu a un ritme constant. Introdueix el teu pes, l’objectiu i un ritme setmanal, i fes-ne el seguiment a l’app Progrés.',
    },
    name: 'Calculadora de pes objectiu',
    card: 'El dia que arribaràs al teu pes objectiu',
    h1: 'Quan arribaré al meu pes objectiu?',
    intro: 'Introdueix el teu pes actual, l’objectiu i un ritme setmanal. Mira quin dia hi arribaràs i configura un seguiment per arribar-hi.',
    templateCta: 'Troba la teva data amb la calculadora de pes objectiu',
    trackBody: 'Afegeix un seguiment amb aquests valors i registra el pes un cop a la setmana. L’app Progrés et mostra quant has avançat i si vas bé per arribar a la data que t’has marcat.',
    howTitle: 'Com funciona la calculadora',
    how: [
      'Divideix el pes que vols perdre entre el ritme setmanal per saber el nombre de setmanes, i les compta a partir de la data d’inici. Perdre {weight:20|10} a {weight:1|0.5} per setmana porta 20 setmanes, uns quatre mesos i mig.',
      'El progrés real no és una línia recta. El pes puja i baixa d’un dia per l’altre, així que pesa’t un cop a la setmana, a la mateixa hora, i fixa’t en la tendència.',
      'Serveis de salut com l’NHS britànic i els CDC dels EUA recomanen perdre entre 0,5 i 1 kg per setmana. Aquesta calculadora no és un consell mèdic; parla amb el teu metge d’un objectiu i un ritme adequats per a tu.',
    ],
    faq: [
      { q: 'Quant es triga a perdre {weight:20|10}?', a: 'A {weight:1|0.5} per setmana, unes 20 setmanes, és a dir, quatre mesos i mig. A {weight:2|1} per setmana, unes 10 setmanes.' },
      { q: 'La puc fer servir per guanyar pes?', a: 'Sí. Introdueix un objectiu per sobre del teu pes actual i la calculadora et mostrarà quan hi arribaràs al teu ritme setmanal.' },
      { q: 'Per què el meu pes no baixa cada setmana?', a: 'Els canvis diaris d’aigua, sal i menjar poden amagar el teu progrés durant una o dues setmanes. Mira la tendència d’un mes; el gràfic de l’app Progrés mostra cap on vas.' },
    ],
    fields: {
      current: 'Pes actual',
      goal: 'Pes objectiu',
      pace: 'Ritme',
      perWeek: '{amount} per setmana',
    },
    out: {
      label: 'Arribaràs a l’objectiu el dia',
      sentence: 'A {pace} per setmana, arribaràs a {goal} el dia {date}.',
      lose: 'Per perdre',
      gain: 'Per guanyar',
      note: 'L’NHS i els CDC recomanen entre 0,5 i 1 kg per setmana. Parla amb el teu metge d’un objectiu adequat per a tu.',
      same: 'Ja ets al teu pes objectiu.',
    },
  },

  labels: {
    kicker: 'Calculadora gratuïta',
    start: 'Data d’inici',
    due: 'Data objectiu',
    unit: 'Unitat',
    optional: '(opcional)',
    resultTitle: 'El teu pla',
    trackTitle: 'Fes-ne el seguiment a l’app Progrés',
    templateLink: 'Plantilla de propòsit: {name}',
    moreTitle: 'Més calculadores gratuïtes',
    faqTitle: 'Preguntes',
    noscript: 'Aquesta calculadora necessita JavaScript. Activa’l al navegador per veure el teu pla.',
    per: { month: 'Cada mes', week: 'Cada setmana', day: 'Cada dia' },
    timeLeft: 'Temps restant',
    dateOrder: 'Tria una data objectiu posterior a la data d’inici.',
    number: 'Introdueix un número més gran que zero.',
    // Catalan uses "many" for round millions, which take "de": 1.000.000 de pàgines.
    counts: {
      pages: { one: '{n} pàgina', many: '{n} de pàgines', other: '{n} pàgines' },
      books: { one: '{n} llibre', many: '{n} de llibres', other: '{n} llibres' },
      glasses: { one: '{n} got', many: '{n} de gots', other: '{n} gots' },
    },
  },
};

export default content;
