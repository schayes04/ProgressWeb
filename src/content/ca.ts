// Catalan copy. Voice ("tu") as in Apple's Catalan software; feature wording
// follows the 9.0 App Store text. Names, terms and labels follow the app's
// Catalan translation (TRANSLATION_GLOSSARY.md, glossary/ca.md): the app is
// Progrés, which is also the ordinary word, so running text says "l’app Progrés"
// and only titles keep the bare name. In-app labels are quoted as the app shows
// them («Configuració», «Exporta els seguiments»), like Apple's iOS labels
// (Afegir un giny, Desat a l’iCloud, En família).
// Terms: seguiment (tracker), valor objectiu (target value), data límit,
// reinici, accions ràpides, giny, Centre d’ajuda. Typography: « » quotes, a
// no-break space before % and units. Search terms: seguiment d’hàbits,
// objectius, estalvi, fons d’emergència, deutes, repte de lectura, hàbits.

import type { SiteContent } from './types';
import resolutions from './resolutions/ca';
import calculators from './calculators/ca';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progrés: seguiment d’hàbits i objectius per a iPhone i Mac',
      description: 'Estalvis, deutes, llibres, entrenaments o hàbits: posa una data límit al teu objectiu i l’app Progrés et diu quant has de fer cada dia i quan ho aconseguiràs.',
    },
    heroBefore: 'El seguiment d’objectius que et diu ',
    heroAccent: 'quin dia arribaràs a la meta',
    heroAfter: '',
    intro: 'Assoleix els objectius que et proposis aquest any. L’app Progrés porta el compte de tot el que es pot comptar, dels estalvis i els llibres als quilòmetres i els entrenaments, i et mostra d’un cop d’ull quant has avançat.',
    heroChips: { savings: 'Estalvi', debt: 'Deutes', reading: 'Lectura', running: 'Córrer', water: 'Aigua', weight: 'Pes', habits: 'Hàbits' },
    forecastKicker: 'Previsions i dates límit',
    forecastTitle: 'Sabràs cada dia si vas bé',
    forecastBody: 'Posa una data límit a un objectiu i l’app Progrés calcula quant necessites cada dia. Registra el progrés sobre la marxa i comprova si vas avançat o endarrerit i quan acabaràs.',
    forecastPoints: [
      { title: 'Previsions d’objectius', body: 'Consulta el teu ritme, si vas avançat o endarrerit i quin dia arribaràs a la meta.' },
      { title: 'Dates límit i ritme diari', body: 'Sabràs exactament quant has de fer avui per acabar a temps.' },
    ],
    trackTitle: 'Porta el compte de tot el que es pot comptar',
    trackIntro: 'Diners, temps, distància, pes, llibres, pàgines, gots d’aigua, passos o una unitat que triïs tu. Si es pot comptar, l’app Progrés en pot portar el compte.',
    trackItems: [
      { title: 'Estalvi', body: 'Crea un fons d’emergència o estalvia per a un viatge' },
      { title: 'Deutes', body: 'Liquida la targeta de crèdit abans de la data que triïs' },
      { title: 'Lectura', body: 'Llegeix 24 llibres aquest any, o 20 pàgines al dia' },
      { title: 'Córrer i entrenar', body: 'Corre 800 km o entrena tres cops per setmana' },
      { title: 'Aigua', body: 'Beu 8 gots al dia, començant de zero cada matí' },
      { title: 'Pes', body: 'Perd 7 quilos a un ritme constant' },
      { title: 'Hàbits i pràctica', body: 'Practica la guitarra o un idioma unes quantes hores a la setmana' },
      { title: 'I tot el que vulguis', body: 'Compta vendes, subscriptors o hores d’estudi' },
    ],
    widgetsKicker: 'Ginys i accions ràpides',
    widgetsTitle: 'Registra el progrés amb un toc',
    widgetsBody: 'Posa els teus seguiments a la pantalla d’inici o a la pantalla bloquejada i actualitza’ls des del mateix giny. A l’app, les accions ràpides sumen, resten o completen l’objectiu amb un sol toc.',
    widgetsPoints: [
      'Ginys per a la pantalla d’inici, la pantalla bloquejada i l’escriptori del Mac',
      'Dues accions ràpides a cada seguiment, com ara +1 llibre o +100 €',
      'Siri i Dreceres actualitzen un seguiment sense obrir l’app',
    ],
    moreTitle: 'Tot el que et cal',
    more: [
      { title: 'Objectius que es reinicien', body: 'Objectius diaris, setmanals, mensuals, trimestrals o anuals que tornen al valor inicial tot sols.' },
      { title: 'Tendències i historial', body: 'Gràfics de tots els registres per dia, setmana, mes, any o des del principi.' },
      { title: 'Unitats a mida', body: 'Monedes, temps, pes, distància, llibres, pàgines, gots, passos o les que vulguis tu.' },
      { title: 'Recordatoris', body: 'Un avís per registrar el progrés els dies que et vagin bé.' },
      { title: 'Fes-la teva', body: 'Categories, colors, temes i icones de l’app.' },
      { title: 'iPhone, iPad i Mac', body: 'Els teus seguiments se sincronitzen entre tots els teus dispositius amb l’iCloud.' },
    ],
    faqTitle: 'Preguntes',
    faq: [
      { q: 'De què puc portar el compte amb l’app Progrés?', a: 'De tot el que es pugui comptar: diners estalviats o deutes pagats, llibres o pàgines llegides, quilòmetres correguts, entrenaments, gots d’aigua, el pes, hores de pràctica o una unitat amb el nom que vulguis. Cada seguiment té un valor actual i un valor objectiu, i pot tenir una data límit o reiniciar-se cada dia, setmana, mes, trimestre o any.' },
      { q: 'Com funcionen les previsions d’objectius?', a: 'L’app Progrés calcula el teu ritme recent a partir dels registres que fas. Amb això et mostra si vas avançat o endarrerit i quin dia arribaràs a la meta si continues així. Si poses una data límit a l’objectiu, també et mostra quant necessites cada dia per acabar a temps.' },
      { q: 'L’app Progrés funciona a l’iPad i al Mac?', a: 'Sí. L’app Progrés funciona a l’iPhone i a l’iPad amb l’iOS 17 o posterior i als Mac amb el macOS 14 Sonoma o posterior, i els teus seguiments se sincronitzen entre tots ells amb l’iCloud.' },
      { q: 'En quins idiomes està disponible l’app Progrés?', a: 'En 33 idiomes: català, anglès, alemany, àrab, coreà, danès, eslovac, espanyol, filipí, finès, francès, grec, hebreu, hindi, hongarès, indonesi, italià, japonès, malai, neerlandès, noruec, polonès, portuguès, romanès, rus, suec, tai, turc, txec, ucraïnès, vietnamita i xinès (simplificat i tradicional).' },
    ],
    ctaTitle: 'Comença a seguir els teus objectius',
    ctaBody: 'L’app Progrés per a iPhone, iPad i Mac.',
  },

  features: {
    meta: {
      title: 'Funcions: previsions, ginys i més | Progrés',
      description: 'Previsions d’objectius, dates límit amb ritme diari, gràfics de tendències, ginys, accions ràpides, recordatoris i sincronització amb l’iCloud.',
    },
    h1: 'Tot el que pot fer l’app Progrés',
    intro: 'L’app Progrés porta el compte de tot el que es pot comptar i et mostra quant has avançat. Aquí tens totes les funcions, de les previsions d’objectius als ginys.',
    sections: [
      {
        title: 'Previsions d’objectius',
        body: 'L’app Progrés calcula el teu ritme a partir dels registres i et mostra si vas avançat o endarrerit i quin dia arribaràs a la meta.',
        points: ['El teu ritme recent, per dia o per setmana', 'Quants dies d’avantatge o de retard portes', 'Una data d’arribada que s’actualitza cada vegada que registres'],
        screen: 'forecast',
      },
      {
        title: 'Dates límit i ritme diari',
        body: 'Posa una data límit a un objectiu i l’app Progrés et mostra exactament quant necessites cada dia per acabar a temps.',
        points: ['Una data d’inici i una data límit per a qualsevol objectiu', 'El ritme diari a la mateixa llista de seguiments', 'Canvia la data i el ritme s’actualitza'],
        screen: 'due-date',
      },
      {
        title: 'Tendències i historial',
        body: 'La pàgina del seguiment reuneix en un sol lloc el teu progrés, les tendències i tots els registres.',
        points: ['Gràfics per dia, setmana, mes, any o des del principi', 'Tots els registres, amb la seva nota, a punt per editar', 'Els reinicis marcats al gràfic'],
        screen: 'debt',
      },
      {
        title: 'Accions ràpides',
        body: 'Cada seguiment té dues accions ràpides que sumen, resten o completen l’objectiu amb un toc, així registrar només et porta uns segons.',
        points: ['Suma o resta una quantitat fixa, o escriu-ne una a mida', 'Completa un objectiu amb un toc', 'Mantén premut un seguiment a l’iPhone i a l’iPad, o fes-hi clic amb el botó dret al Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Ginys',
        body: 'Consulta els teus seguiments a la pantalla d’inici, a la pantalla bloquejada i a l’escriptori del Mac, i registra el progrés des del mateix giny.',
        points: ['Barres de progrés o gràfics, per a un seguiment o per a diversos', 'Accions ràpides al mateix giny', 'Ginys per a la pantalla bloquejada que mostren el progrés d’un cop d’ull'],
        screen: 'widgets',
      },
      {
        title: 'Objectius que es reinicien',
        body: 'Per als objectius que es repeteixen, un seguiment pot tornar al valor inicial tot sol i conservar cada període anterior a l’historial.',
        points: ['Reinicis diaris, setmanals, mensuals, trimestrals o anuals', 'Tria el dia que comença la setmana o el mes', 'Els períodes anteriors es queden a l’historial'],
        screen: 'habits',
      },
    ],
    moreTitle: 'I encara hi ha més',
    more: [
      { title: 'Unitats a mida', body: 'Monedes, temps, pes, distància, llibres, pàgines, gots, passos o una unitat amb el nom que vulguis.' },
      { title: 'Recordatoris', body: 'Un avís per registrar el progrés cada dia, cada setmana o els dies que et vagin bé.' },
      { title: 'Siri i Dreceres', body: 'Augmenta, redueix o estableix el valor d’un seguiment, o consulta’n el progrés, sense obrir l’app.' },
      { title: 'Categories i arxiu', body: 'Agrupa els seguiments en categories i arxiva els que ja hagis acabat.' },
      { title: 'Fes-la teva', body: 'Tria colors per a cada seguiment, un tema clar o fosc i una icona per a l’app.' },
      { title: 'iPhone, iPad i Mac', body: 'Els teus seguiments se sincronitzen entre tots els teus dispositius amb l’iCloud.' },
      { title: 'Comparteix el teu progrés', body: 'Comparteix una targeta amb el progrés de qualsevol seguiment, amb un gràfic si vols.' },
      { title: 'Importar i exportar', body: 'Desa els teus seguiments en un fitxer i recupera’ls en qualsevol dispositiu.' },
    ],
  },

  support: {
    meta: {
      title: 'Centre d’ajuda de l’app Progrés: objectius, ginys i iCloud',
      description: 'Respostes a les preguntes més habituals sobre l’app Progrés: afegir seguiments, dates límit i previsions, ginys, sincronització amb l’iCloud, compres i contacte.',
    },
    h1: 'Centre d’ajuda',
    intro: 'Respostes a les preguntes més habituals sobre l’app Progrés. Si la teva no hi és, escriu-nos i et respondrem en pocs dies.',
    jumpTo: 'Salta a',
    sections: [
      {
        id: 'getting-started',
        title: 'Primers passos',
        faq: [
          { q: 'Com afegeixo un seguiment?', a: 'Toca + a la pestanya «Progrés». Posa al seguiment un nom, una unitat, un valor actual i un valor objectiu. També hi pots afegir una data límit, un reinici periòdic, accions ràpides, una categoria i colors.' },
          { q: 'Com registro el progrés?', a: 'Toca un seguiment per obrir-lo i afegeix-hi un registre que n’augmenti, en redueixi o n’estableixi el valor. Per anar més de pressa, mantén premut un seguiment (o fes-hi clic amb el botó dret al Mac) per fer servir les seves accions ràpides, o fes servir un giny.' },
          { q: 'Un objectiu pot comptar enrere?', a: 'Sí. Posa un valor objectiu més baix que el valor inicial, com faries amb els quilos que vols perdre o el deute que et queda per pagar, i l’app Progrés farà el seguiment de la disminució.' },
          { q: 'Com classifico els seguiments en categories?', a: 'Edita un seguiment i tria una categoria, o crea categories a «Configuració». Per endreçar la llista, arxiva els seguiments que hagis acabat: es queden a l’arxiu amb el seu historial.' },
          { q: 'En quins dispositius funciona l’app Progrés?', a: 'A l’iPhone i a l’iPad amb l’iOS 17 o posterior, i als Mac amb el macOS 14 Sonoma o posterior.' },
        ],
      },
      {
        id: 'goals',
        title: 'Objectius, dates límit i previsions',
        faq: [
          { q: 'Com poso una data límit?', a: 'Edita el seguiment i, a «Termini», posa una data d’inici i una data límit. Llavors l’app Progrés et mostra quant necessites cada dia per acabar a temps.' },
          { q: 'Com es calcula el ritme diari?', a: 'L’app Progrés divideix el que falta per arribar al valor objectiu entre els dies que queden fins a la data límit. Per a un objectiu que es reinicia, fa servir els dies que queden fins al reinici següent.' },
          { q: 'Per què encara no veig cap previsió?', a: 'Per calcular el teu ritme, una previsió necessita un valor objectiu i registres de com a mínim tres dies diferents. Continua registrant i apareixerà a la pàgina del seguiment.' },
          { q: 'Què passa quan un seguiment es reinicia?', a: 'El dia del reinici, el seguiment torna al valor inicial i comença un període nou. Els períodes anteriors es queden a l’historial, així pots veure com va anar cadascun.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Ginys i Dreceres',
        faq: [
          { q: 'Com afegeixo un giny de l’app Progrés?', a: 'Mantén premut un espai buit de la pantalla d’inici, toca «Editar», després «Afegir un giny», i tria «Progrés». Per triar-ne els seguiments, mantén premut el giny i tria «Editar el giny». Apple explica els passos per a la [pantalla d’inici i la pantalla bloquejada de l’iPhone](https://support.apple.com/en-us/118610) (en anglès) i per a [l’escriptori del Mac](https://support.apple.com/ca-es/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'L’app Progrés no apareix a la llista de ginys', a: 'Obre l’app Progrés almenys una vegada després d’instal·lar-la i reinicia el dispositiu.' },
          { q: 'El giny no s’actualitza', a: 'Reinicia el dispositiu i assegura’t que tens la darrera versió de l’app Progrés i de l’iOS, l’iPadOS o el macOS.' },
          { q: 'Puc actualitzar un seguiment amb Siri?', a: 'Sí. L’app Progrés afegeix a l’app Dreceres accions que augmenten, redueixen o estableixen el valor d’un seguiment i en consulten el progrés. Executa-les amb Siri, des de la pantalla d’inici o a les teves pròpies dreceres.' },
        ],
      },
      {
        id: 'sync',
        title: 'Sincronització i dades',
        faq: [
          { q: 'Els meus seguiments no se sincronitzen entre dispositius', a: 'A cada dispositiu, comprova que has iniciat la sessió amb el mateix compte d’Apple i que l’app Progrés està activada a Configuració > [el teu nom] > iCloud > Desat a l’iCloud (al Mac, Configuració del Sistema > [el teu nom] > iCloud). Assegura’t que tens prou espai a l’iCloud, actualitza l’app i el programari, i reinicia els dispositius.' },
          { q: 'Puc fer una còpia de seguretat dels meus seguiments?', a: 'Sí. A «Configuració», tria «Exporta els seguiments» per desar-los en un fitxer, i «Importa seguiments» per recuperar-los en qualsevol dispositiu.' },
          { q: 'Com esborro totes les meves dades?', a: 'A «Configuració», tria «Elimina totes les dades». S’eliminen tots els seguiments i registres i no es pot desfer, així que exporta abans una còpia de seguretat si és possible que els vulguis més endavant.' },
          { q: 'L’app Progrés recull les meves dades?', a: 'L’app Progrés no recull cap informació que t’identifiqui personalment. Els teus seguiments se sincronitzen a través del teu propi compte de l’iCloud. Consulta la [política de privacitat](/policies/) (en anglès) per a més detalls.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Compres',
        faq: [
          { q: 'Com restauro una compra?', a: 'A «Configuració», obre «Progrés Premium» i toca «Restaura». Assegura’t que has iniciat la sessió a l’App Store amb el compte d’Apple amb què vas fer la compra.' },
          { q: 'Com cancel·lo una subscripció?', a: 'Les subscripcions les gestiona Apple. A l’iPhone o l’iPad, obre Configuració, toca el teu nom i després «Subscripcions». Cancel·la-la com a mínim 24 hores abans que es renovi per evitar el càrrec següent.' },
          { q: 'Funciona «En família»?', a: 'Sí. «En família» està activat per a totes les compres i subscripcions.' },
          { q: 'Com puc obtenir un reemborsament?', a: 'Només Apple pot fer reemborsaments, a través de [reportaproblem.apple.com](https://reportaproblem.apple.com/). Si alguna cosa no funciona, escriu-nos primer i farem tot el possible per solucionar-ho.' },
        ],
      },
    ],
    contactTitle: 'Encara necessites ajuda?',
    contactBody: 'Escriu a support@shayesapps.com amb preguntes, errors o idees. Llegim tots els missatges i responem en pocs dies.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Fons d’emergència',
    debt: 'Liquidar la targeta',
    books: 'Llibres llegits',
    distance: 'Quilòmetres correguts',
    water: 'Aigua',
    weight: 'Pes',
    practice: 'Pràctica d’anglès',
    booksProgress: '{value} / {target} llibres',
    glassesProgress: '{value} / {target} gots',
    minutesProgress: '{value} / {target} minuts',
    perDay: '{amount}/dia',
    onTrack: 'A bon ritme',
    daysAhead: '14 dies d’avantatge',
    due: 'Data límit: {date}',
    paceByDue: 'Per acabar el dia {date} necessites {pace}.',
    finishAtPace: 'Acabaràs el dia {date} si mantens el teu ritme ({pace}).',
    recentPace: 'Ritme recent',
    scopes: ['Dia', 'Setmana', 'Mes', 'Any', 'Tot'],
    listLabel: 'Seguiments d’exemple a l’app Progrés',
  },

  screenAlt: {
    list: 'La llista de seguiments de l’app Progrés amb objectius d’estalvi, lectura, córrer i pes',
    forecast: 'Un objectiu d’estalvi a l’app Progrés amb la previsió i la data d’arribada',
    'due-date': 'Un objectiu de lectura amb la data límit i el ritme necessari per acabar a temps',
    debt: 'Un seguiment per liquidar un deute amb el gràfic de tendència i l’historial',
    'quick-actions': 'Accions ràpides d’un seguiment a l’app Progrés',
    widgets: 'Ginys de l’app Progrés a la pantalla d’inici de l’iPhone',
    habits: 'Un seguiment diari de gots d’aigua que torna a començar cada dia',
  },

  labels: {
    readMore: 'Totes les funcions',
    lastUpdated: 'Última actualització',
    version: 'Versió',
  },
};

export default content;
