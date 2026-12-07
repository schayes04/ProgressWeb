// Calculateurs gratuits, French. Voice ("vous"), terms and typography (a narrow
// no-break space before : ; ! ? and %) follow the app's TRANSLATION_GLOSSARY.md;
// tracker words (suivi, valeur cible, date limite) match the app. Search terms:
// simulateur d’épargne, combien épargner par mois, méthode boule de neige,
// méthode avalanche, défi lecture, combien d’eau boire par jour, poids idéal.
// fr-CA is derived from this copy (fr-CA.ts).

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Calculateurs gratuits pour vos objectifs | Progrès',
      description: 'Des calculateurs gratuits pour vos objectifs : combien épargner, quand vous serez sans dettes, pages par jour, kilomètres par semaine, eau et poids.',
    },
    name: 'Calculateurs',
    h1: 'Calculateurs gratuits pour vos objectifs',
    intro: 'Transformez un objectif en plan. Chaque calculateur vous indique ce qu’il faut chaque mois, chaque semaine ou chaque jour, et comment le suivre dans Progrès.',
    resolutionsTitle: 'Vous préparez vos résolutions du Nouvel An ?',
    resolutionsBody: 'Chaque calculateur va de pair avec un modèle de résolution, avec les valeurs à saisir dans Progrès et des conseils pour tenir.',
    resolutionsLink: 'Voir les modèles de résolutions',
    ctaTitle: 'Atteignez vos objectifs avec Progrès',
    ctaBody: 'Progrès pour iPhone, iPad et Mac.',
  },

  fromResolutions: {
    title: 'Calculez vos propres chiffres',
    body: 'Des calculateurs gratuits pour épargner, rembourser vos dettes, lire, courir, boire de l’eau et atteindre votre poids cible.',
  },

  savings: {
    meta: {
      title: 'Calculateur d’épargne : combien épargner par mois | Progrès',
      description: 'Calculez combien épargner chaque mois, chaque semaine et chaque jour pour atteindre votre objectif d’épargne à une date, avec ou sans intérêts.',
    },
    name: 'Calculateur d’épargne',
    card: 'Combien épargner chaque mois pour atteindre un objectif à temps',
    h1: 'Calculateur d’épargne : combien épargner ?',
    intro: 'Indiquez combien vous voulez épargner et pour quand. Vous voyez ce qu’il faut chaque mois, chaque semaine et chaque jour, et vous créez un suivi pour y arriver.',
    templateCta: 'Calculez votre propre plan d’épargne',
    trackBody: 'Ajoutez un suivi avec ces valeurs. Progrès vous indique combien mettre de côté chaque jour, met ce montant à jour à chaque versement et vous dit si vous êtes dans les temps.',
    howTitle: 'Comment fonctionne le calculateur',
    how: [
      'Il prend ce qu’il vous reste à épargner, votre objectif moins ce que vous avez déjà mis de côté, et le répartit sur le temps qui vous sépare de votre date cible. Épargner {money:5000} du {date:01-01} au {date:12-31} revient à environ {money:417} par mois, {money:96} par semaine ou {money:14} par jour.',
      'Si vous ajoutez un taux d’intérêt, le calculateur suppose que les intérêts sont versés chaque mois et restent sur le compte : vous avez donc un peu moins à verser. Les montants sont arrondis au-dessus, pour que vous finissiez à temps.',
    ],
    faq: [
      { q: 'Combien devrais-je épargner par mois ?', a: 'Retirez de votre objectif ce que vous avez déjà épargné, puis divisez le reste par le nombre de mois qu’il vous reste. Le calculateur le fait pour vous et affiche aussi les montants par semaine et par jour, souvent plus faciles à tenir.' },
      { q: 'Comment épargner {money:5000} en un an ?', a: 'Mettez de côté environ {money:417} par mois, {money:96} par semaine ou {money:14} par jour. Un virement automatique le jour de la paie fait de l’épargne une habitude, et un suivi dans Progrès vous montre si vous êtes en avance ou en retard.' },
      { q: 'Et si je commence plus tard ou saute un mois ?', a: 'Changez la date de début : le calculateur recalcule le montant avec le temps qu’il vous reste. Dans Progrès, le rythme quotidien se met à jour à chaque saisie, pour que vous sachiez toujours ce qu’il faut pour rattraper votre retard.' },
    ],
    fields: {
      goal: 'Objectif d’épargne',
      saved: 'Déjà épargné',
      rate: 'Taux d’intérêt',
      rateHint: 'Le taux annuel de votre compte d’épargne.',
    },
    out: {
      label: 'À épargner chaque mois',
      sentence: 'Épargnez {month} par mois à partir du {start} pour atteindre {goal} le {due}.',
      interest: 'Intérêts gagnés',
      done: 'Vous avez déjà épargné {goal}. Pourquoi pas un objectif plus ambitieux ?',
    },
  },

  debt: {
    meta: {
      title: 'Calculateur de dettes : boule de neige ou avalanche | Progrès',
      description: 'Comparez la méthode boule de neige et la méthode avalanche : quand vous serez sans dettes, combien d’intérêts vous paierez et quelle dette rembourser d’abord.',
    },
    name: 'Calculateur de remboursement de dettes',
    card: 'Boule de neige ou avalanche : quand vous serez sans dettes',
    h1: 'Remboursement de dettes : boule de neige ou avalanche ?',
    intro: 'Listez vos dettes et ce que vous pouvez payer chaque mois. Voyez quand vous serez sans dettes avec chaque méthode, combien d’intérêts vous paierez et quelle dette attaquer en premier.',
    templateCta: 'Comparez boule de neige et avalanche avec le calculateur',
    trackBody: 'Ajoutez un suivi avec ces valeurs et enregistrez chaque paiement dès que vous le faites. Progrès vous montre le chemin parcouru et si vous êtes dans les temps pour votre date sans dettes. Vous préférez suivre chaque dette séparément ? Ajoutez un suivi par dette et regroupez-les dans une catégorie.',
    howTitle: 'Boule de neige ou avalanche ?',
    how: [
      'Les deux méthodes paient le minimum sur chaque dette et consacrent le reste de votre budget mensuel à une seule dette à la fois. Quand elle est soldée, son paiement passe à la suivante : vous payez donc le même montant chaque mois jusqu’à ne plus avoir de dettes.',
      'La méthode boule de neige rembourse d’abord le plus petit solde. Vous vous débarrassez plus vite de votre première dette, et ces victoires rapides aident beaucoup de gens à tenir. La méthode avalanche rembourse d’abord le taux d’intérêt le plus élevé : vous payez moins d’intérêts au total.',
      'Le calculateur ajoute les intérêts de chaque dette tous les mois et suppose que vous n’empruntez pas davantage. Les chiffres exacts de votre banque peuvent différer légèrement.',
    ],
    faq: [
      { q: 'Qu’est-ce que la méthode boule de neige ?', a: 'Vous payez le minimum sur chaque dette et consacrez tout argent en plus au plus petit solde. Une fois celui-ci remboursé, son paiement passe au solde suivant, et vos paiements grossissent comme une boule de neige.' },
      { q: 'Qu’est-ce que la méthode avalanche ?', a: 'Vous payez le minimum sur chaque dette et consacrez tout argent en plus à la dette au taux d’intérêt le plus élevé. C’est la méthode qui coûte le moins d’intérêts, car la dette la plus chère part en premier.' },
      { q: 'Quelle méthode choisir ?', a: 'La méthode avalanche coûte autant ou moins d’intérêts. La méthode boule de neige apporte des victoires plus rapides. La meilleure méthode est celle que vous tiendrez : si l’écart d’intérêts est faible, les premières victoires peuvent en valoir la peine.' },
    ],
    fields: {
      debts: 'Vos dettes',
      name: 'Nom',
      balance: 'Solde',
      rate: 'Taux d’intérêt',
      minimum: 'Paiement minimum',
      samples: ['Carte de crédit', 'Prêt auto', 'Prêt personnel'],
      newName: 'Dette {n}',
      add: 'Ajouter une dette',
      remove: 'Supprimer {name}',
      extra: 'Paiement supplémentaire par mois',
      extraHint: 'En plus de vos paiements minimums.',
    },
    out: {
      budget: 'Vous payez {amount} par mois au total.',
      snowball: 'Boule de neige',
      snowballHint: 'Le plus petit solde d’abord',
      avalanche: 'Avalanche',
      avalancheHint: 'Le taux le plus élevé d’abord',
      debtFree: 'Sans dettes',
      time: 'Durée',
      interest: 'Intérêts au total',
      first: 'Première dette remboursée',
      order: 'Ordre',
      saves: 'La méthode avalanche vous fait économiser {amount} d’intérêts.',
      sooner: 'La méthode boule de neige rembourse votre première dette {time} plus tôt.',
      same: 'Les deux méthodes remboursent ces dettes dans le même ordre : le résultat est identique.',
      never: 'Ces paiements ne couvrent pas les intérêts, la dette continue donc d’augmenter. Augmentez le paiement supplémentaire ou les paiements minimums.',
      tooLong: 'Avec ces paiements, il faudrait plus de 50 ans. Essayez un paiement supplémentaire plus élevé.',
      incomplete: 'Indiquez un solde, un taux d’intérêt et un paiement minimum pour chaque dette.',
    },
  },

  reading: {
    meta: {
      title: 'Objectif lecture : combien de pages par jour ? | Progrès',
      description: 'Découvrez combien de pages lire par jour pour atteindre votre objectif de lecture, 12, 24 ou 52 livres cette année, et combien de temps cela prend.',
    },
    name: 'Calculateur d’objectif lecture',
    card: 'Les pages par jour pour votre objectif de livres',
    h1: 'Calculateur d’objectif lecture',
    intro: 'Indiquez combien de livres vous voulez lire et pour quand. Voyez combien de pages par jour il faut, combien de temps cela représente et à quelle fréquence vous finirez un livre.',
    templateCta: 'Calculez vos pages par jour avec le calculateur de lecture',
    trackBody: 'Ajoutez un suivi avec ces valeurs et touchez l’action rapide chaque fois que vous terminez un livre. Progrès vous montre si vous êtes en avance sur votre objectif ou s’il faut accélérer.',
    howTitle: 'Comment fonctionne le calculateur',
    how: [
      'Il multiplie les livres qu’il vous reste par leur nombre moyen de pages, puis divise ces pages par le nombre de jours jusqu’à votre date cible. Lire 24 livres de 300 pages en un an, c’est {n:7200} pages, soit environ 20 pages par jour.',
      'Le temps de lecture dépend de votre vitesse. 40 pages par heure, c’est un rythme tranquille pour un roman ordinaire ; chronométrez-vous dix minutes pour connaître le vôtre.',
    ],
    faq: [
      { q: 'Combien de pages par jour pour lire 52 livres par an ?', a: 'Environ 43 pages par jour, si vos livres font 300 pages en moyenne. À 40 pages par heure, c’est un peu plus d’une heure par jour.' },
      { q: 'Combien de livres puis-je lire en un an ?', a: 'Lire 20 pages par jour, c’est environ 24 livres de 300 pages par an. Dix pages par jour, c’est environ 12 livres.' },
      { q: 'Les livres audio comptent-ils ?', a: 'C’est votre objectif, c’est donc vous qui décidez. Beaucoup de lecteurs les comptent. Enregistrez-les dans le même suivi ou ajoutez-en un second pour l’écoute.' },
    ],
    fields: {
      books: 'Livres à lire',
      pages: 'Pages par livre',
      read: 'Livres déjà lus',
      speed: 'Vitesse de lecture',
      speedHint: 'Pages par heure.',
    },
    out: {
      label: 'À lire chaque jour',
      sentence: 'Lisez {pages} par jour pour finir {books} d’ici le {due}.',
      minutes: 'Temps de lecture par jour',
      month: 'Livres par mois',
      everyBook: 'Un livre tous les',
      done: 'Vous avez déjà lu {books}. Pourquoi pas un objectif plus ambitieux ?',
    },
  },

  running: {
    meta: {
      title: 'Calculateur d’objectif course : kilomètres par semaine | Progrès',
      description: 'Transformez un objectif de course annuel, comme {distance:1000}, en distance par semaine et par sortie, avec un plan pour progresser sans risque.',
    },
    name: 'Calculateur d’objectif course',
    card: 'La distance par semaine pour votre objectif annuel',
    h1: 'Calculateur d’objectif course à pied',
    intro: 'Indiquez votre objectif de distance et combien de fois vous courez. Voyez la distance à parcourir chaque semaine et à chaque sortie, et comment y arriver progressivement.',
    templateCta: 'Planifiez votre distance par semaine avec le calculateur de course',
    trackBody: 'Ajoutez un suivi avec ces valeurs et enregistrez chaque sortie avec une action rapide. Progrès vous montre votre rythme et si vous êtes dans les temps pour finir.',
    howTitle: 'Comment fonctionne le calculateur',
    how: [
      'Il divise la distance qu’il vous reste par le nombre de semaines jusqu’à votre date cible, puis par vos sorties de la semaine. Courir {distance:1000} en un an, c’est environ {distance:19.2} par semaine, soit {distance:6.4} par sortie à raison de trois sorties par semaine.',
      'Vous courez moins pour l’instant ? Indiquez votre distance hebdomadaire actuelle pour obtenir un plan de progression. Beaucoup d’entraîneurs conseillent de ne pas ajouter plus d’environ 10 % par semaine : le plan progresse à ce rythme, puis garde une distance hebdomadaire qui vous permet quand même d’arriver à temps.',
    ],
    faq: [
      { q: 'Combien par semaine pour {distance:1000} par an ?', a: 'Environ {distance:19.2} par semaine, soit {distance:2.7} par jour. Trois sorties par semaine d’environ {distance:6.4} chacune vous y mènent.' },
      { q: 'À quel rythme augmenter sa distance hebdomadaire ?', a: 'Une règle courante : pas plus d’environ 10 % par semaine, avec une semaine plus légère toutes les quelques semaines. Progressez doucement et écoutez votre corps.' },
      { q: 'La marche compte-t-elle pour un objectif de course ?', a: 'C’est votre objectif, c’est donc vous qui décidez. Marche, randonnée et tapis de course peuvent tous compter. Choisissez dès le départ ce que vous incluez et enregistrez-le dans le même suivi.' },
    ],
    fields: {
      goal: 'Objectif de distance',
      done: 'Déjà parcouru',
      runs: 'Sorties par semaine',
      now: 'Votre distance par semaine aujourd’hui',
      nowHint: 'Pour un plan qui vous amène progressivement à votre objectif.',
    },
    out: {
      label: 'À courir chaque semaine',
      sentence: 'Courez {week} par semaine pour parcourir {goal} d’ici le {due}.',
      perRun: 'Par sortie',
      ramp: 'Vous courez {now} par semaine en ce moment ? Ajoutez environ 10 % chaque semaine, et vous atteindrez {target} par semaine le {date}. Tenez ce rythme, et vous finirez à temps.',
      rampTooShort: 'En ajoutant 10 % par semaine à partir de {now}, vous n’y arriverez pas d’ici le {due}. Essayez une date plus tardive ou une distance plus courte.',
      already: 'Avec {now} par semaine, vous courez déjà assez pour finir à temps.',
      done: 'Vous avez déjà parcouru {goal}. Pourquoi pas un objectif plus ambitieux ?',
    },
    tracker: { mile: 'Miles courus', kilometer: 'Kilomètres courus' },
  },

  water: {
    meta: {
      title: 'Combien d’eau boire par jour ? Calculateur | Progrès',
      description: 'Estimez combien d’eau boire par jour selon votre poids et votre activité physique, et combien de verres cela représente. Puis suivez-le dans Progrès.',
    },
    name: 'Calculateur d’eau par jour',
    card: 'Combien d’eau boire par jour',
    h1: 'Combien d’eau boire par jour ?',
    intro: 'Indiquez votre poids et votre activité physique. Voyez environ combien d’eau boire chaque jour, et combien de verres cela représente.',
    templateCta: 'Trouvez votre objectif quotidien avec le calculateur d’eau',
    trackBody: 'Ajoutez un suivi avec ces valeurs. Il repart de zéro chaque matin, et une action rapide ou un widget enregistre chaque verre d’un seul toucher.',
    howTitle: 'Comment fonctionne le calculateur',
    how: [
      'Il part d’une règle empirique courante : environ 33 ml d’eau par kilogramme de poids. Il ajoute {volume:12|350} par demi-heure d’activité physique, et {volume:17|500} s’il fait chaud ou si vous transpirez beaucoup.',
      'À titre de comparaison, les [National Academies américaines](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) estiment les besoins totaux en eau à environ {volume:91|2700} par jour pour les femmes et {volume:125|3700} pour les hommes, dont près de 80 % proviennent des boissons et le reste de l’alimentation.',
      'Il s’agit d’une estimation pour les adultes en bonne santé, pas d’un avis médical. Pour la plupart des gens, la soif est un bon guide. Si vous avez une maladie cardiaque ou rénale, ou si vous êtes enceinte ou allaitez, demandez à votre médecin la quantité qui vous convient.',
    ],
    faq: [
      { q: 'Combien d’eau faut-il boire par jour ?', a: 'Cela dépend de votre corpulence, de votre activité et de la météo. Une estimation courante est d’environ 33 ml par kilogramme de poids : environ {volume:80|2300} pour une personne de {weight:160|70}, et davantage quand vous faites du sport.' },
      { q: 'Le café et le thé comptent-ils ?', a: 'Oui. L’eau, le lait, le thé et le café comptent tous dans les liquides dont vous avez besoin, tout comme l’eau contenue dans les aliments : fruits, légumes et soupes.' },
      { q: 'Comment boire plus d’eau ?', a: 'Gardez une bouteille en vue, buvez un verre à chaque repas et enregistrez chacun dans Progrès. Voir combien de verres il vous reste pour la journée vous incite à boire le suivant.' },
    ],
    fields: {
      weight: 'Votre poids',
      exercise: 'Activité physique par jour',
      exerciseHint: 'En minutes.',
      hot: 'Il fait chaud chez moi, ou je transpire beaucoup',
      glass: 'Taille du verre',
    },
    out: {
      label: 'À boire chaque jour',
      sentence: 'Visez environ {total} par jour : {glasses} de {size}.',
      base: 'Pour votre poids',
      exercise: 'Pour l’activité physique',
      hot: 'Pour la chaleur',
      glasses: 'Verres par jour',
      note: 'Une estimation pour les adultes en bonne santé. L’alimentation apporte aussi de l’eau, et la soif est un bon guide.',
    },
  },

  weight: {
    meta: {
      title: 'Calculateur de poids cible : quand l’atteindre ? | Progrès',
      description: 'Découvrez à quelle date vous atteindrez votre poids cible à un rythme régulier. Indiquez votre poids, votre objectif et un rythme par semaine.',
    },
    name: 'Calculateur d’objectif de poids',
    card: 'La date à laquelle vous atteindrez votre poids cible',
    h1: 'Quand atteindrai-je mon poids cible ?',
    intro: 'Indiquez votre poids actuel, votre objectif et un rythme par semaine. Voyez la date à laquelle vous y arriverez, et créez un suivi pour suivre vos progrès.',
    templateCta: 'Trouvez votre date cible avec le calculateur de poids',
    trackBody: 'Ajoutez un suivi avec ces valeurs et enregistrez votre poids une fois par semaine. Progrès vous montre le chemin parcouru et si vous êtes dans les temps pour votre date cible.',
    howTitle: 'Comment fonctionne le calculateur',
    how: [
      'Il divise le poids que vous voulez perdre par votre rythme par semaine pour obtenir un nombre de semaines, puis les compte à partir de votre date de début. Perdre {weight:20|10} à {weight:1|0.5} par semaine prend 20 semaines, soit environ quatre mois et demi.',
      'Les vrais progrès ne suivent pas une ligne droite. Le poids monte et descend d’un jour à l’autre : pesez-vous une fois par semaine, au même moment de la journée, et observez la tendance.',
      'Des services de santé comme le NHS britannique et les CDC américains conseillent de perdre environ 0,5 à 1 kg par semaine. Ce calculateur n’est pas un avis médical ; parlez à votre médecin d’un objectif et d’un rythme qui vous conviennent.',
    ],
    faq: [
      { q: 'Combien de temps pour perdre {weight:20|10} ?', a: 'À {weight:1|0.5} par semaine, environ 20 semaines, soit quatre mois et demi. À {weight:2|1} par semaine, environ 10 semaines.' },
      { q: 'Puis-je l’utiliser pour prendre du poids ?', a: 'Oui. Indiquez un objectif supérieur à votre poids actuel, et le calculateur vous montre quand vous l’atteindrez à votre rythme.' },
      { q: 'Pourquoi mon poids ne baisse-t-il pas chaque semaine ?', a: 'Les variations quotidiennes d’eau, de sel et d’alimentation peuvent masquer vos progrès pendant une semaine ou deux. Regardez la tendance sur un mois ; le graphique de Progrès vous montre la direction que vous prenez.' },
    ],
    fields: {
      current: 'Poids actuel',
      goal: 'Poids cible',
      pace: 'Rythme',
      perWeek: '{amount} par semaine',
    },
    out: {
      label: 'Vous atteindrez votre objectif le',
      sentence: 'À {pace} par semaine, vous atteindrez {goal} le {date}.',
      lose: 'À perdre',
      gain: 'À prendre',
      note: 'Le NHS et les CDC conseillent environ 0,5 à 1 kg par semaine. Parlez à votre médecin d’un objectif qui vous convient.',
      same: 'Vous êtes déjà à votre poids cible.',
    },
  },

  labels: {
    kicker: 'Calculateur gratuit',
    start: 'Date de début',
    due: 'Date cible',
    unit: 'Unité',
    optional: '(facultatif)',
    resultTitle: 'Votre plan',
    trackTitle: 'Suivez-le dans Progrès',
    templateLink: 'Modèle de résolution : {name}',
    moreTitle: 'Autres calculateurs gratuits',
    faqTitle: 'Questions',
    noscript: 'Ce calculateur a besoin de JavaScript. Activez-le dans votre navigateur pour voir votre plan.',
    per: { month: 'Par mois', week: 'Par semaine', day: 'Par jour' },
    timeLeft: 'Temps restant',
    dateOrder: 'Choisissez une date cible postérieure à la date de début.',
    number: 'Saisissez un nombre supérieur à zéro.',
    counts: {
      pages: { one: '{n} page', other: '{n} pages' },
      books: { one: '{n} livre', other: '{n} livres' },
      glasses: { one: '{n} verre', other: '{n} verres' },
    },
  },
};

export default content;
