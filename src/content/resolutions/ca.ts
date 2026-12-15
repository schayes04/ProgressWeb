// Propòsits d’any nou, Catalan. Voice ("tu") and terms (seguiment, valor
// objectiu, data límit, reinici, accions ràpides, giny) match the rest of the
// Catalan copy and the app's Catalan translation. The drawn Add Tracker card
// uses the app's own Catalan labels, and units the reader picks in the app are
// quoted as it shows them («Llibres», «Entrenaments»). Dates take the article
// with elision where needed («l’1 de gener», «el 31 de desembre»).
// Search terms: propòsits d’any nou, com complir els propòsits, repte de les 52
// setmanes, repte de lectura, perdre pes, crear hàbits.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Propòsits d’any nou {year}: com complir-los | Progrés',
      description: 'Converteix els propòsits del {year} en objectius visibles: una meta, una data límit i el ritme per arribar-hi. Plantilles per estalviar, llegir, córrer i més.',
    },
    name: 'Propòsits d’any nou',
    h1: 'Un seguiment de propòsits d’any nou que t’acompanya tot l’any',
    intro: 'Posa a cada propòsit un número i una data. L’app Progrés et mostra quant has avançat, quant has de fer cada dia i si vas bé per acabar abans del {date:12-31}.',
    whyTitle: 'Per què els propòsits s’esvaeixen, i com t’ajuda fer-ne el seguiment',
    whyBody: 'La majoria dels propòsits no s’acaben amb la decisió de plegar. S’esvaeixen de mica en mica, un dia perdut rere l’altre, perquè res no et mostra que t’estàs quedant enrere fins que sembla massa tard per recuperar-te. Fer-ne el seguiment et posa el progrés davant dels ulls cada dia.',
    benefits: [
      { title: 'Un número, no un desig', body: '«Llegir més» es converteix en 24 llibres abans del {date:12-31}. Una meta clara et diu exactament quan l’hauràs assolida.' },
      { title: 'El ritme d’avui', body: 'L’app Progrés calcula quant necessites cada dia per acabar a temps i ho actualitza cada vegada que registres.' },
      { title: 'Sempre a la vista', body: 'Els ginys de la pantalla d’inici i de la pantalla bloquejada mantenen els teus propòsits on els veuràs cada dia.' },
    ],
    templatesTitle: 'Plantilles de propòsits',
    templatesIntro: 'Comença amb un objectiu preparat, amb els valors que has d’introduir a l’app Progrés i el que cal fer cada mes, cada setmana i cada dia.',
    stepsTitle: 'Prepara els teus propòsits en tres passos',
    steps: [
      { title: 'Tria d’un a tres propòsits', body: 'Com menys objectius tinguis, més atenció rebrà cadascun. Comença pels que més t’importen aquest any.' },
      { title: 'Afegeix un seguiment per a cadascun', body: 'Posa-hi un valor objectiu i el {date:12-31} com a data límit, o un objectiu diari o setmanal que es reiniciï tot sol.' },
      { title: 'Registra sobre la marxa', body: 'Toca una acció ràpida o un giny cada vegada que avancis, i revisa el teu ritme un cop a la setmana.' },
    ],
    guideKicker: 'Guia',
    guideTitle: 'Com complir els propòsits d’any nou',
    guideBody: 'Vuit hàbits, avalats per la recerca, que ajuden els propòsits a durar més enllà del gener.',
    guideLink: 'Llegeix la guia',
    faqTitle: 'Preguntes',
    faq: [
      { q: 'Com faig el seguiment dels meus propòsits d’any nou?', a: 'Afegeix un seguiment a l’app Progrés per a cada propòsit. Posa-hi un valor objectiu, com ara 24 llibres o {money:5000}, i una data límit a final d’any. Registra el progrés a mesura que avancis i l’app et mostrarà quant has avançat i quant et queda per fer cada dia.' },
      { q: 'Com ha de ser un bon propòsit d’any nou?', a: 'Mesurable. En lloc d’«estalviar més», tria una quantitat i una data. Un gran estudi sobre propòsits també va trobar que els objectius de començar a fer alguna cosa funcionen millor que els de deixar de fer-ne alguna: «sortir a caminar cada dia» és millor que «estar menys estona assegut».' },
      { q: 'I si em quedo enrere?', a: 'Continua. El ritme diari s’actualitza cada vegada que registres, així sempre saps què cal per recuperar-te. Si la meta ja no encaixa amb el teu any, canvia-la o mou la data límit. Més val un objectiu petit acabat que un de gran abandonat.' },
      { q: 'Puc fer el seguiment d’un propòsit que es repeteix cada dia o cada setmana?', a: 'Sí. Configura el seguiment perquè es reiniciï cada dia, cada setmana o cada mes, com ara 8 gots d’aigua al dia o 3 entrenaments a la setmana. Torna a començar de zero tot sol i conserva cada període anterior a l’historial.' },
      { q: 'He de començar l’{date:01-01}?', a: 'No. Un seguiment pot començar qualsevol dia, i el ritme es calcula a partir dels dies que et queden. Començar a mitjan gener, o al març, funciona igual de bé.' },
    ],
    ctaTitle: 'Comença els teus propòsits del {year}',
    ctaBody: 'L’app Progrés per a iPhone, iPad i Mac.',
  },

  guide: {
    meta: {
      title: 'Com complir els propòsits d’any nou el {year} | Progrés',
      description: 'Vuit maneres avalades per la recerca de complir els propòsits d’any nou més enllà del gener: fes-los mesurables, planifica el ritme i fes-ne el seguiment.',
    },
    name: 'Com complir-los',
    h1: 'Com complir els propòsits d’any nou',
    intro: 'En un gran estudi, el 55 % de les persones que havien fet propòsits d’any nou deien que els havien complert un any després. Aquests vuit hàbits t’ajuden a ser-ne una.',
    sections: [
      {
        title: 'Fes menys propòsits',
        body: ['Cada propòsit competeix pel mateix temps i la mateixa força de voluntat. Tria’n d’un a tres que t’importin més aquest any i dedica-hi tota l’atenció. Ja n’afegiràs més quan els primers s’hagin convertit en hàbits.'],
      },
      {
        title: 'Proposa’t començar alguna cosa, no deixar-la',
        body: ['En un estudi amb més de mil persones, les que s’havien proposat començar a fer alguna cosa tenien més probabilitats d’aconseguir-ho al cap d’un any que les que volien deixar de fer-ne alguna: el 59 % contra el 47 % ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). «Sortir a caminar cada dia» funciona millor que «estar menys estona assegut».'],
      },
      {
        title: 'Converteix-lo en un número i una data',
        body: ['«Posar-me en forma» és un desig. «150 entrenaments abans del {date:12-31}» és un objectiu que pots comprovar. La meta et diu quan l’hauràs assolida, i la data, a quin ritme has d’anar.'],
      },
      {
        title: 'Calcula el ritme',
        body: ['Divideix la meta entre les setmanes o els dies que tens. Estalviar {money:5000} en un any són uns {money:96} a la setmana, i llegir 24 llibres, unes 20 pàgines al dia. Un número diari o setmanal és molt més fàcil de posar en pràctica que un d’anual. L’app Progrés fa aquests càlculs per tu i els actualitza cada vegada que registres.'],
      },
      {
        title: 'Fes el seguiment del progrés',
        body: ['Una revisió de 138 estudis va trobar que les persones que seguien el seu progrés tenien més probabilitats d’assolir els objectius, i que l’efecte era més gran quan l’anotaven o el compartien ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Registra el progrés en el moment que el fas, quan encara el tens fresc.'],
      },
      {
        title: 'Planifica quan i on',
        body: ['Decideix exactament quan actuaràs: «Després de sopar, llegiré 20 minuts». Una revisió de 94 estudis va trobar que aquests plans de tipus «si…, aleshores…» tenen un efecte de moderat a gran en l’assoliment dels objectius ([Gollwitzer i Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Un recordatori a aquella hora també ajuda.'],
      },
      {
        title: 'Tingues-los a la vista',
        body: ['Ull que no veu, cor que no sent. Posa els teus seguiments en un giny a la pantalla d’inici o a la pantalla bloquejada, i veuràs com vas cada vegada que agafis el telèfon.'],
      },
      {
        title: 'Compta que fallaràs, i prepara la tornada',
        body: ['Tothom es salta algun dia. El que importa és el que fas després: intenta no fallar mai dos dies seguits. Si et quedes enrere, el ritme et mostra exactament què cal per recuperar-te. I si l’objectiu ja no encaixa amb la teva vida, canvia la meta o la data en lloc de rendir-te.'],
      },
    ],
    templatesTitle: 'Comença amb una plantilla',
  },

  templates: {
    savings: {
      meta: {
        title: 'Objectiu d’estalvi: estalvia {money:5000} el {year} | Progrés',
        description: 'Plantilla de propòsit d’estalvi: estalvia {money:5000} el {year}, uns {money:96} a la setmana. Consulta el pla, configura’l a l’app Progrés i mira com creix l’estalvi.',
      },
      name: 'Estalviar diners',
      card: 'Estalvia {money:5000} abans de final d’any',
      h1: 'Estalvia {money:5000} el {year}',
      intro: 'Un objectiu d’estalvi és un dels propòsits més fàcils de seguir, perquè cada ingrés és un número. Així el pots configurar, i això és el que cal cada mes, cada setmana i cada dia.',
      setup: 'Afegeix un seguiment en la teva moneda amb un valor objectiu de {money:5000} i el {date:12-31} com a data límit. Llavors l’app Progrés et mostra quant has de reservar cada dia per arribar-hi, i dues accions ràpides registren un ingrés amb un toc.',
      pace: [
        { label: 'Cada mes', value: '{money:417}' },
        { label: 'Cada setmana', value: '{money:96}' },
        { label: 'Cada dia', value: '{money:14}' },
      ],
      paceNote: 'Comences més tard de l’{date:01-01}? L’app Progrés calcula el ritme a partir dels dies que et queden.',
      tips: [
        { title: 'Paga’t primer a tu', body: 'Programa una transferència automàtica el dia que cobres i registra-la a l’app Progrés el mateix dia.' },
        { title: 'Registra les petites victòries', body: 'Els diners que no has gastat en un caprici també compten. Passa’ls a l’estalvi i registra’ls.' },
        { title: 'Posa-li el nom del motiu', body: 'Anomena el seguiment pel que és, com ara Fons d’emergència o Viatge d’estiu. Un objectiu amb un propòsit és més fàcil de mantenir.' },
      ],
      variant: { title: 'Prova el repte de les 52 setmanes', body: 'Estalvia {money:1} la primera setmana, {money:2} la segona i així successivament, fins a {money:52} la setmana 52. Posa com a valor objectiu el total, {money:1378}, i registra l’import de cada setmana quan l’estalviïs.' },
    },
    debt: {
      meta: {
        title: 'Pagar deutes: liquida {money:6000} el {year} | Progrés',
        description: 'Plantilla de propòsit per pagar deutes: liquida {money:6000} el {year} amb {money:500} al mes. Registra cada pagament i descobreix quin dia quedaràs lliure de deutes.',
      },
      name: 'Pagar deutes',
      card: 'Liquida {money:6000} de deute en un any',
      h1: 'Liquida {money:6000} de deute el {year}',
      intro: 'Veure com es redueix un saldo és una de les millors motivacions que hi ha. Fes el seguiment del que ja has pagat, i cada pagament farà avançar el teu progrés.',
      setup: 'Afegeix un seguiment que compti des de {money:0} fins a l’import que vols pagar, amb el {date:12-31} com a data límit, i registra cada pagament quan el facis. Prefereixes veure com baixa el saldo? Posa com a valor inicial el que deus i com a valor objectiu {money:0}.',
      pace: [
        { label: 'Cada mes', value: '{money:500}' },
        { label: 'Cada setmana', value: '{money:115}' },
        { label: 'Cada dia', value: '{money:16}' },
      ],
      paceNote: 'Pagues més del mínim? Registra també l’extra i veuràs com s’acosta la data d’arribada.',
      tips: [
        { title: 'Tria un mètode', body: 'Paga primer el saldo més petit per tenir victòries ràpides (el mètode bola de neu), o el tipus d’interès més alt per pagar menys en total (el mètode allau).' },
        { title: 'Un seguiment per deute', body: 'Segueix cada targeta o préstec per separat i agrupa’ls en una categoria per veure’ls tots junts.' },
        { title: 'Registra els pagaments el dia que cobres', body: 'Un recordatori mensual el dia de cobrament manté l’hàbit.' },
      ],
      variant: { title: 'Sense deutes en una data', body: 'Tens una data al cap, com ara abans d’una mudança o d’un casament? Fes-la la data límit, i l’app Progrés et mostrarà quant has de pagar cada dia per arribar-hi.' },
    },
    reading: {
      meta: {
        title: 'Repte de lectura: llegeix 24 llibres el {year} | Progrés',
        description: 'Plantilla de propòsit de lectura: llegeix 24 llibres el {year}, dos al mes. Registra cada llibre, consulta el ritme i sabràs si vas bé amb el teu repte de lectura.',
      },
      name: 'Llegir més llibres',
      card: 'Llegeix 24 llibres aquest any',
      h1: 'Llegeix 24 llibres el {year}',
      intro: 'Dos llibres al mes en fan 24 a final d’any. Registra cada llibre que acabis i comprova si vas avançat respecte al teu objectiu de lectura o si has d’accelerar.',
      setup: 'Afegeix un seguiment amb «Llibres» com a unitat, un valor objectiu de 24 i el {date:12-31} com a data límit. Toca l’acció ràpida cada vegada que acabis un llibre. Prefereixes comptar pàgines? Tria «Pàgines» com a unitat.',
      pace: [
        { label: 'Cada mes', value: '2 llibres' },
        { label: 'Cada setmana', value: 'Unes 140 pàgines' },
        { label: 'Cada dia', value: 'Unes 20 pàgines' },
      ],
      paceNote: 'Les pàgines es calculen per a llibres d’unes 300 pàgines.',
      tips: [
        { title: 'Llegeix cada dia a la mateixa hora', body: 'Deu pàgines amb el cafè del matí o abans d’anar a dormir fan un llibre al mes.' },
        { title: 'Tingues a punt el llibre següent', body: 'Tria la propera lectura abans d’acabar l’actual, perquè no quedi cap buit entre llibres.' },
        { title: 'Compta els audiollibres', body: 'Escoltar també compta. I un llibre curt que et torni a posar en l’hàbit, també.' },
      ],
      variant: { title: 'Fes-ne un hàbit diari', body: 'Tria «Pàgines» com a unitat, posa un valor objectiu de 20 i fes que el seguiment es reiniciï cada dia. Torna a començar de zero cada matí.' },
    },
    running: {
      meta: {
        title: 'Repte de córrer: {distance:1000} el {year} | Progrés',
        description: 'Plantilla de propòsit per córrer {distance:1000} el {year}, uns {distance:19.2} a la setmana. Registra cada sortida, consulta el ritme i mira quan acabaràs.',
      },
      name: 'Córrer més',
      card: 'Corre {distance:1000} en un any',
      h1: 'Corre {distance:1000} el {year}',
      intro: '{distance:1000} en un any semblen molts. Desglossats, són uns {distance:19.2} a la setmana, o tres o quatre sortides tranquil·les. Així en pots fer el seguiment.',
      setup: 'Afegeix un seguiment per a la distància amb un valor objectiu de {distance:1000} i el {date:12-31} com a data límit. Registra cada sortida amb una acció ràpida per a la teva distància habitual, o escriu-hi el número exacte.',
      pace: [
        { label: 'Cada mes', value: '{distance:83.3}' },
        { label: 'Cada setmana', value: '{distance:19.2}' },
        { label: 'Cada dia', value: '{distance:2.7}' },
      ],
      paceNote: 'La majoria de la gent no corre cada dia, així que fixa’t en el número setmanal i deixa que la previsió et digui si vas bé.',
      tips: [
        { title: 'Augmenta a poc a poc', body: 'Molts entrenadors recomanen no augmentar la distància setmanal més d’un 10 % cada vegada.' },
        { title: 'Decideix què compta', body: 'Les caminades, les excursions i les curses a la cinta poden comptar per a un objectiu de distància. Decideix des del principi què hi inclouràs.' },
        { title: 'Preveu les setmanes fluixes', body: 'Les vacances i els refredats arriben. Una mica més durant les bones setmanes et dona marge quan necessites un descans.' },
      ],
      variant: { title: 'Compta sortides', body: 'Just comences? Compta sortides, no distància: tria «Entrenaments» com a unitat amb un valor objectiu de 150, unes tres a la setmana.' },
    },
    water: {
      meta: {
        title: 'Beure més aigua: 8 gots al dia amb un seguiment | Progrés',
        description: 'Plantilla de propòsit per beure 8 gots d’aigua al dia, amb un seguiment que torna a començar cada matí. Registra un got amb un toc des d’un giny o des de l’app.',
      },
      name: 'Beure més aigua',
      card: '8 gots al dia, cada dia',
      h1: 'Beu 8 gots d’aigua al dia',
      intro: 'Beure més aigua és un propòsit que pots complir cada dia. Un seguiment que es reinicia cada matí et dona un objectiu nou, i un toc registra cada got.',
      setup: 'Afegeix un seguiment amb «Gots» com a unitat i un valor objectiu de 8, i fes que es reiniciï cada dia. Amb accions ràpides per a un i dos gots i un giny a la pantalla d’inici, registrar és qüestió d’un toc.',
      pace: [
        { label: 'Cada dia', value: '8 gots' },
        { label: 'Cada setmana', value: '56 gots' },
        { label: 'En un any', value: '{n:2920} gots' },
      ],
      paceNote: 'Vuit gots és una meta habitual, no una norma. El que necessites depèn de tu, així que tria el número que et vagi bé.',
      tips: [
        { title: 'Tingues una ampolla a la vista', body: 'Una ampolla plena a la taula és el recordatori més fàcil que hi ha.' },
        { title: 'Lliga-ho a coses que ja fas', body: 'Un got quan et lleves, un a cada àpat i un quan arribes a casa, i ja tens bona part del camí fet.' },
        { title: 'Posa’t un recordatori', body: 'Un recordatori a la tarda et salva els dies que te n’oblides.' },
      ],
      variant: { title: 'Compta ampolles', body: 'Beus d’ampolla? Crea la teva pròpia unitat, com ara Ampolles, i posa com a valor objectiu quantes en vols cada dia.' },
    },
    weight: {
      meta: {
        title: 'Perdre pes: {weight:15|7} en sis mesos | Progrés',
        description: 'Plantilla de propòsit per perdre pes: perd {weight:15|7} abans del {date:06-30} a un ritme constant. Registra el pes i comprova si vas bé per arribar a l’objectiu.',
      },
      name: 'Perdre pes',
      card: 'Perd {weight:15|7} en sis mesos',
      h1: 'Perd {weight:15|7} en sis mesos',
      intro: 'Un objectiu de pes funciona millor a un ritme constant. Registra el pes un cop a la setmana i l’app Progrés et mostrarà quant has avançat i si vas bé per arribar a la data que t’has marcat.',
      setup: 'Posa com a valor inicial el teu pes d’avui i com a valor objectiu el pes que vols assolir. El valor objectiu és més baix, així que el seguiment compta enrere. Posa-hi el {date:06-30} com a data límit i registra cada pesada amb «Actualitza el valor».',
      pace: [
        { label: 'En sis mesos', value: '{weight:15|7}' },
        { label: 'Cada mes', value: '{weight:2.5|1.2}' },
        { label: 'Cada setmana', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Serveis de salut com l’NHS britànic i els CDC dels EUA recomanen un ritme gradual d’entre 0,5 i 1 kg per setmana. Parla amb el teu metge d’un objectiu adequat per a tu.',
      tips: [
        { title: 'Pesa’t el mateix dia cada setmana', body: 'El pes puja i baixa d’un dia per l’altre. Una pesada a la setmana, a la mateixa hora, mostra la tendència real.' },
        { title: 'Mira la tendència, no el dia', body: 'El gràfic de la pàgina del seguiment mostra cap on vas, i això importa més que qualsevol registre aïllat.' },
        { title: 'Segueix també els hàbits', body: 'Afegeix seguiments per a les coses que t’hi porten, com ara els entrenaments a la setmana o els passos al dia.' },
      ],
      variant: { title: 'Segueix el que fas', body: 'Si la bàscula no et motiva, segueix els teus hàbits: entrenaments a la setmana, passos al dia o àpats fets a casa a la setmana, cadascun amb el seu reinici.' },
    },
    habits: {
      meta: {
        title: 'Hàbits per al {year}: entrena tres cops per setmana | Progrés',
        description: 'Plantilla per crear un hàbit: entrena tres cops per setmana amb un seguiment que es reinicia cada setmana. Val per a qualsevol hàbit, de la meditació al piano.',
      },
      name: 'Crear un hàbit',
      card: 'Entrena tres cops per setmana',
      h1: 'Entrena tres cops per setmana',
      intro: 'Els hàbits es construeixen setmana a setmana. Un seguiment que es reinicia cada setmana et dona una meta petita i clara, i el seu historial mostra cada setmana que l’has assolida.',
      setup: 'Afegeix un seguiment amb «Entrenaments» com a unitat i un valor objectiu de 3, i fes que es reiniciï cada setmana. Amb una acció ràpida que en sumi un, registrar un entrenament és qüestió d’un toc.',
      pace: [
        { label: 'Cada setmana', value: '3 entrenaments' },
        { label: 'Cada mes', value: 'Uns 13 entrenaments' },
        { label: 'En un any', value: '156 entrenaments' },
      ],
      paceNote: 'El total de cada setmana es queda a l’historial del seguiment, així pots repassar un any sencer de setmanes.',
      tips: [
        { title: 'Comença amb menys del que creus', body: 'Dos entrenaments a la setmana que no et saltes mai valen més que cinc que no pots mantenir. Apuja la meta quan et sembli fàcil.' },
        { title: 'Apunta-ho a l’agenda', body: 'Tria els dies i l’hora, i posa-hi un recordatori.' },
        { title: 'No fallis mai dues vegades', body: 'Un entrenament perdut és només una ensopegada. Fes el següent, i l’hàbit continua en marxa.' },
      ],
      variant: { title: 'Qualsevol hàbit funciona igual', body: 'Toca un instrument 150 minuts a la setmana, medita 10 minuts al dia o estudia un idioma 5 dies a la setmana. Tria la unitat, el valor objectiu i cada quan es reinicia.' },
    },
  },

  labels: {
    kicker: 'Plantilla de propòsit',
    setupTitle: 'Configura-ho a l’app Progrés',
    paceTitle: 'Què cal',
    tipsTitle: 'Consells per no abandonar',
    moreTitle: 'Més plantilles de propòsits',
    guideLink: 'Com complir els propòsits',
  },

  app: {
    addTracker: 'Afegeix un seguiment',
    name: 'Nom',
    unit: 'Unitat',
    initialValue: 'Valor inicial',
    targetValue: 'Valor objectiu',
    dueDate: 'Data límit',
    start: 'Inici',
    resets: 'Reinici',
    daily: 'Diari',
    weekly: 'Setmanal',
    quickActions: 'Accions ràpides',
    addAmount: 'Suma {amount}',
    units: { books: 'Llibres', glasses: 'Gots', workouts: 'Entrenaments', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Estalvis', debt: 'Deute liquidat', books: 'Llibres llegits', water: 'Aigua', workouts: 'Entrenaments' },
  },
};

export default content;
