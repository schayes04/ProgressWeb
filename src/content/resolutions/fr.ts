// Résolutions du Nouvel An, French. Voice ("vous"), terms and typography (a
// narrow no-break space before : ; ! ? and inside « ») follow the app's
// TRANSLATION_GLOSSARY.md; the Add Tracker words are the app's own strings.
// Search terms: bonnes résolutions, résolutions du Nouvel An, tenir ses
// résolutions, défi 52 semaines, défi lecture, perdre du poids, habitudes.
// fr-CA is derived from this copy (fr-CA.ts).

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Résolutions du Nouvel An {year} : suivez-les et tenez-les | Progrès',
      description: 'Transformez vos résolutions {year} en objectifs visibles : une valeur cible, une date limite et le rythme pour y arriver. Modèles pour épargner, lire, courir et plus.',
    },
    name: 'Résolutions du Nouvel An',
    h1: 'Des bonnes résolutions qui tiennent toute l’année',
    intro: 'Donnez à chaque résolution un chiffre et une date. Progrès vous montre le chemin parcouru, ce qu’il reste à faire chaque jour et si vous êtes en bonne voie pour finir d’ici le {date:12-31}.',
    whyTitle: 'Pourquoi les résolutions s’essoufflent, et comment le suivi aide',
    whyBody: 'La plupart des résolutions ne s’arrêtent pas sur une décision d’abandonner. Elles s’essoufflent, un jour manqué après l’autre, parce que rien ne vous montre que vous prenez du retard avant qu’il semble trop tard pour le rattraper. Le suivi met vos progrès sous vos yeux chaque jour.',
    benefits: [
      { title: 'Un chiffre, pas un souhait', body: '« Lire plus » devient 24 livres d’ici le {date:12-31}. Un objectif clair vous dit exactement quand c’est gagné.' },
      { title: 'Le rythme du jour', body: 'Progrès calcule ce qu’il vous faut chaque jour pour finir à temps, et le met à jour à chaque enregistrement.' },
      { title: 'Toujours sous les yeux', body: 'Les widgets de l’écran d’accueil et de l’écran verrouillé gardent vos résolutions là où vous les voyez chaque jour.' },
    ],
    templatesTitle: 'Modèles de résolutions',
    templatesIntro: 'Partez d’un objectif tout prêt, avec les valeurs à saisir dans Progrès et ce qu’il faut chaque mois, chaque semaine et chaque jour.',
    stepsTitle: 'Préparez vos résolutions en trois étapes',
    steps: [
      { title: 'Choisissez une à trois résolutions', body: 'Moins d’objectifs, c’est plus d’attention pour chacun. Commencez par ceux qui comptent le plus cette année.' },
      { title: 'Ajoutez un suivi pour chacune', body: 'Donnez-lui une valeur cible et le {date:12-31} comme date limite, ou un objectif quotidien ou hebdomadaire qui repart de zéro tout seul.' },
      { title: 'Enregistrez au fil de l’eau', body: 'Touchez une action rapide ou un widget à chaque progrès, et jetez un œil à votre rythme une fois par semaine.' },
    ],
    guideKicker: 'Guide',
    guideTitle: 'Comment tenir ses bonnes résolutions',
    guideBody: 'Huit habitudes, appuyées par la recherche, pour que vos résolutions tiennent au-delà de janvier.',
    guideLink: 'Lire le guide',
    faqTitle: 'Questions',
    faq: [
      { q: 'Comment suivre mes résolutions du Nouvel An ?', a: 'Ajoutez un suivi dans Progrès pour chaque résolution. Donnez-lui une valeur cible, comme 24 livres ou {money:5000}, et une date limite en fin d’année. Enregistrez chaque progrès, et Progrès vous montre le chemin parcouru et ce qu’il reste à faire chaque jour.' },
      { q: 'Qu’est-ce qu’une bonne résolution ?', a: 'Une résolution qui se mesure. Au lieu de « épargner plus », choisissez un montant et une date. Une grande étude sur les résolutions a aussi montré que les objectifs qui consistent à commencer quelque chose réussissent mieux que ceux qui consistent à arrêter quelque chose : « marcher tous les jours » vaut mieux que « rester moins assis ».' },
      { q: 'Et si je prends du retard ?', a: 'Continuez. Votre rythme quotidien se met à jour à chaque enregistrement, vous savez donc toujours ce qu’il faut pour rattraper le retard. Si l’objectif ne correspond plus à votre année, changez la valeur cible ou repoussez la date limite. Un petit objectif atteint vaut mieux qu’un grand abandonné.' },
      { q: 'Puis-je suivre une résolution qui revient chaque jour ou chaque semaine ?', a: 'Oui. Réglez le suivi pour qu’il se réinitialise chaque jour, chaque semaine ou chaque mois, par exemple pour 8 verres d’eau par jour ou 3 entraînements par semaine. Il repart de zéro tout seul et garde chaque période passée dans son historique.' },
      { q: 'Faut-il commencer le {date:01-01} ?', a: 'Non. Un suivi peut commencer n’importe quel jour, et son rythme est calculé sur les jours qui restent. Commencer à la mi-janvier, ou en mars, marche tout aussi bien.' },
    ],
    ctaTitle: 'Lancez vos résolutions {year}',
    ctaBody: 'Progrès pour iPhone, iPad et Mac.',
  },

  guide: {
    meta: {
      title: 'Comment tenir ses bonnes résolutions en {year} | Progrès',
      description: 'Huit conseils appuyés par la recherche pour tenir vos résolutions du Nouvel An après janvier : des objectifs mesurables, un rythme clair et un suivi régulier.',
    },
    name: 'Comment les tenir',
    h1: 'Comment tenir ses bonnes résolutions',
    intro: 'Dans une grande étude, 55 % des personnes qui avaient pris des résolutions pour le Nouvel An disaient les avoir tenues un an plus tard. Ces huit habitudes vous aident à en faire partie.',
    sections: [
      {
        title: 'Prenez moins de résolutions',
        body: ['Chaque résolution puise dans le même temps et la même volonté. Choisissez-en une à trois qui comptent vraiment cette année, et donnez-leur toute votre attention. Vous en ajouterez d’autres quand les premières seront devenues des habitudes.'],
      },
      {
        title: 'Commencez quelque chose plutôt que d’arrêter quelque chose',
        body: ['Dans une étude portant sur plus de 1 000 personnes, celles dont la résolution consistait à commencer quelque chose réussissaient plus souvent au bout d’un an que celles qui voulaient arrêter quelque chose : 59 % contre 47 % ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). « Marcher tous les jours » marche mieux que « rester moins assis ».'],
      },
      {
        title: 'Traduisez-la en chiffre et en date',
        body: ['« Me remettre en forme » est un souhait. « 150 entraînements d’ici le {date:12-31} » est un objectif que l’on peut vérifier. La valeur cible vous dit quand c’est gagné, et la date à quel rythme avancer.'],
      },
      {
        title: 'Calculez le rythme',
        body: ['Divisez la valeur cible par les semaines ou les jours dont vous disposez. Épargner {money:5000} en un an, c’est environ {money:96} par semaine, et lire 24 livres, environ 20 pages par jour. Un chiffre quotidien ou hebdomadaire est bien plus facile à tenir qu’un chiffre annuel. Progrès fait le calcul pour vous et le met à jour à chaque enregistrement.'],
      },
      {
        title: 'Suivez vos progrès',
        body: ['Une synthèse de 138 études a montré que les personnes qui suivaient leurs progrès atteignaient plus souvent leurs objectifs, et que l’effet était plus fort quand elles les notaient ou les partageaient ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Enregistrez chaque progrès sur le moment, tant qu’il est frais.'],
      },
      {
        title: 'Prévoyez quand et où',
        body: ['Décidez exactement quand vous passerez à l’action : « Après le dîner, je lis 20 minutes. » Une synthèse de 94 études a montré que ces plans « si… alors » ont un effet moyen à fort sur l’atteinte des objectifs ([Gollwitzer et Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Un rappel à cette heure-là aide aussi.'],
      },
      {
        title: 'Gardez-la sous les yeux',
        body: ['Loin des yeux, loin du cœur. Placez vos suivis dans un widget sur l’écran d’accueil ou l’écran verrouillé, pour voir où vous en êtes chaque fois que vous prenez votre téléphone.'],
      },
      {
        title: 'Attendez-vous aux écarts et préparez le retour',
        body: ['Tout le monde rate un jour. Ce qui compte, c’est la suite : essayez de ne jamais rater deux fois de suite. Si vous prenez du retard, votre rythme vous montre exactement ce qu’il faut pour le rattraper. Et si l’objectif ne correspond plus à votre vie, changez la valeur cible ou la date plutôt que d’abandonner.'],
      },
    ],
    templatesTitle: 'Partez d’un modèle',
  },

  templates: {
    savings: {
      meta: {
        title: 'Objectif d’épargne : économiser {money:5000} en {year} | Progrès',
        description: 'Un modèle de résolution d’épargne : économisez {money:5000} en {year}, environ {money:96} par semaine. Le plan, la configuration dans Progrès et une épargne qui grandit.',
      },
      name: 'Économiser',
      card: 'Mettre {money:5000} de côté d’ici la fin de l’année',
      h1: 'Économiser {money:5000} en {year}',
      intro: 'Un objectif d’épargne est l’une des résolutions les plus faciles à suivre, puisque chaque versement est un chiffre. Voici comment le configurer, et ce qu’il faut chaque mois, chaque semaine et chaque jour.',
      setup: 'Ajoutez un suivi dans votre devise avec une valeur cible de {money:5000} et le {date:12-31} comme date limite. Progrès vous montre alors combien mettre de côté chaque jour pour y arriver, et deux actions rapides enregistrent un versement d’un seul toucher.',
      pace: [
        { label: 'Chaque mois', value: '{money:417}' },
        { label: 'Chaque semaine', value: '{money:96}' },
        { label: 'Chaque jour', value: '{money:14}' },
      ],
      paceNote: 'Vous commencez après le {date:01-01} ? Progrès calcule le rythme sur les jours qui restent.',
      tips: [
        { title: 'Payez-vous en premier', body: 'Programmez un virement automatique le jour de la paie, puis enregistrez-le dans Progrès le jour même.' },
        { title: 'Comptez aussi les petites victoires', body: 'L’argent gardé en renonçant à un achat sur un coup de tête compte. Mettez-le de côté et enregistrez-le.' },
        { title: 'Nommez-le d’après sa raison', body: 'Donnez au suivi le nom de son but, comme Épargne de précaution ou Voyage d’été. Un objectif qui a un sens se tient plus facilement.' },
      ],
      variant: { title: 'Essayez le défi des 52 semaines', body: 'Mettez {money:1} de côté la première semaine, {money:2} la deuxième, et ainsi de suite jusqu’à {money:52} la 52e semaine. Réglez la valeur cible sur le total, {money:1378}, et enregistrez le montant de chaque semaine.' },
    },
    debt: {
      meta: {
        title: 'Suivi de dette : rembourser {money:6000} en {year} | Progrès',
        description: 'Un modèle de résolution pour vos dettes : remboursez {money:6000} en {year}, soit {money:500} par mois. Suivez chaque paiement et voyez le jour où vous serez libre.',
      },
      name: 'Rembourser ses dettes',
      card: 'Rembourser {money:6000} de dettes en un an',
      h1: 'Rembourser {money:6000} de dettes en {year}',
      intro: 'Voir un solde fondre est l’une des meilleures motivations qui soient. Suivez ce que vous avez déjà remboursé, et chaque paiement fait avancer votre progression.',
      setup: 'Ajoutez un suivi qui monte de {money:0} jusqu’au montant à rembourser, avec le {date:12-31} comme date limite, et enregistrez chaque paiement au moment où vous le faites. Vous préférez voir le solde baisser ? Réglez la valeur initiale sur ce que vous devez et la valeur cible sur {money:0}.',
      pace: [
        { label: 'Chaque mois', value: '{money:500}' },
        { label: 'Chaque semaine', value: '{money:115}' },
        { label: 'Chaque jour', value: '{money:16}' },
      ],
      paceNote: 'Vous payez plus que le minimum ? Enregistrez aussi le supplément, et regardez votre date d’arrivée se rapprocher.',
      tips: [
        { title: 'Choisissez une méthode', body: 'Remboursez d’abord le plus petit solde pour des victoires rapides (la méthode boule de neige), ou le taux le plus élevé pour payer moins au total (la méthode avalanche).' },
        { title: 'Un suivi par dette', body: 'Suivez chaque carte ou prêt séparément, et regroupez-les dans une catégorie pour les voir tous ensemble.' },
        { title: 'Enregistrez les paiements le jour de la paie', body: 'Un rappel mensuel le jour de la paie entretient l’habitude.' },
      ],
      variant: { title: 'Sans dettes avant une date', body: 'Vous avez une date en tête, comme avant un déménagement ou un mariage ? Faites-en la date limite, et Progrès vous montre combien rembourser chaque jour pour y arriver.' },
    },
    reading: {
      meta: {
        title: 'Défi lecture : lire 24 livres en {year} | Progrès',
        description: 'Un modèle de résolution lecture : 24 livres en {year}, deux par mois. Suivez chaque livre, voyez votre rythme et sachez si vous êtes en avance sur votre défi lecture.',
      },
      name: 'Lire plus',
      card: 'Lire 24 livres cette année',
      h1: 'Lire 24 livres en {year}',
      intro: 'Deux livres par mois, cela fait 24 à la fin de l’année. Enregistrez chaque livre terminé, et voyez si vous êtes en avance sur votre objectif de lecture ou s’il faut accélérer.',
      setup: 'Ajoutez un suivi avec Livres comme unité, une valeur cible de 24 et le {date:12-31} comme date limite. Touchez l’action rapide à chaque livre terminé. Vous préférez compter les pages ? Choisissez Pages comme unité.',
      pace: [
        { label: 'Chaque mois', value: '2 livres' },
        { label: 'Chaque semaine', value: 'Environ 140 pages' },
        { label: 'Chaque jour', value: 'Environ 20 pages' },
      ],
      paceNote: 'Les pages sont calculées pour des livres d’environ 300 pages.',
      tips: [
        { title: 'Lisez chaque jour à la même heure', body: 'Dix pages avec le café du matin ou avant de dormir, cela fait un livre par mois.' },
        { title: 'Gardez le prochain livre à portée', body: 'Choisissez votre prochaine lecture avant de finir la précédente, pour ne pas laisser de trou entre deux livres.' },
        { title: 'Les livres audio comptent', body: 'Écouter compte. Un livre court qui vous remet dans le bain aussi.' },
      ],
      variant: { title: 'Faites-en une habitude quotidienne', body: 'Choisissez Pages comme unité, une valeur cible de 20, et réglez le suivi pour qu’il se réinitialise chaque jour. Il repart de zéro chaque matin.' },
    },
    running: {
      meta: {
        title: 'Course à pied : {distance:1000} en {year} | Progrès',
        description: 'Un modèle de résolution course à pied : {distance:1000} en {year}, environ {distance:19.2} par semaine. Enregistrez chaque sortie et voyez quand vous y arriverez.',
      },
      name: 'Courir plus',
      card: 'Courir {distance:1000} en un an',
      h1: 'Courir {distance:1000} en {year}',
      intro: '{distance:1000} en un an, cela paraît beaucoup. Découpé, c’est environ {distance:19.2} par semaine, soit trois ou quatre sorties tranquilles. Voici comment le suivre.',
      setup: 'Ajoutez un suivi pour votre distance avec une valeur cible de {distance:1000} et le {date:12-31} comme date limite. Enregistrez chaque sortie avec une action rapide pour votre distance habituelle, ou saisissez le chiffre exact.',
      pace: [
        { label: 'Chaque mois', value: '{distance:83.3}' },
        { label: 'Chaque semaine', value: '{distance:19.2}' },
        { label: 'Chaque jour', value: '{distance:2.7}' },
      ],
      paceNote: 'Rares sont ceux qui courent tous les jours : surveillez plutôt le chiffre de la semaine, et laissez votre prévision vous dire si vous êtes dans les temps.',
      tips: [
        { title: 'Progressez doucement', body: 'Beaucoup d’entraîneurs conseillent de ne pas augmenter votre distance hebdomadaire de plus de 10 % environ à la fois.' },
        { title: 'Décidez de ce qui compte', body: 'Marches, randonnées et tapis de course peuvent tous compter pour un objectif de distance. Décidez dès le départ de ce que vous incluez.' },
        { title: 'Prévoyez les semaines creuses', body: 'Vacances et rhumes arrivent. Un peu plus pendant les bonnes semaines vous laisse de l’avance quand vous avez besoin d’une pause.' },
      ],
      variant: { title: 'Comptez les sorties plutôt que la distance', body: 'Vous débutez ? Comptez les sorties, pas les kilomètres : choisissez Entraînements comme unité, avec une valeur cible de 150, environ trois par semaine.' },
    },
    water: {
      meta: {
        title: 'Suivi d’hydratation : boire 8 verres d’eau par jour | Progrès',
        description: 'Un modèle de résolution pour boire plus d’eau : 8 verres par jour, avec un suivi qui repart de zéro chaque matin. Un verre s’enregistre d’un toucher sur un widget.',
      },
      name: 'Boire plus d’eau',
      card: '8 verres par jour, tous les jours',
      h1: 'Boire 8 verres d’eau par jour',
      intro: 'Boire plus d’eau est une résolution que vous pouvez gagner chaque jour. Un suivi qui se réinitialise chaque matin vous donne un nouvel objectif, et un toucher enregistre chaque verre.',
      setup: 'Ajoutez un suivi avec Verres comme unité et une valeur cible de 8, et réglez-le pour qu’il se réinitialise chaque jour. Avec des actions rapides pour un et deux verres et un widget sur l’écran d’accueil, enregistrer ne prend qu’un toucher.',
      pace: [
        { label: 'Chaque jour', value: '8 verres' },
        { label: 'Chaque semaine', value: '56 verres' },
        { label: 'En un an', value: '{n:2920} verres' },
      ],
      paceNote: 'Huit verres est un objectif courant, pas une règle. Vos besoins dépendent de vous : choisissez le chiffre qui vous convient.',
      tips: [
        { title: 'Gardez une bouteille en vue', body: 'Une bouteille pleine sur votre bureau est le rappel le plus simple qui soit.' },
        { title: 'Associez-le à vos habitudes', body: 'Un verre au réveil, un à chaque repas et un en rentrant chez vous, et vous y êtes presque.' },
        { title: 'Programmez un rappel', body: 'Un rappel l’après-midi rattrape les jours où vous oubliez.' },
      ],
      variant: { title: 'Comptez les bouteilles plutôt que les verres', body: 'Vous buvez à la bouteille ? Créez votre propre unité, comme Bouteilles, et réglez la valeur cible sur le nombre que vous visez chaque jour.' },
    },
    weight: {
      meta: {
        title: 'Suivi de poids : perdre {weight:15|7} en six mois | Progrès',
        description: 'Un modèle de résolution minceur : perdez {weight:15|7} d’ici le {date:06-30} à un rythme régulier. Enregistrez votre poids et voyez si vous êtes dans les temps.',
      },
      name: 'Perdre du poids',
      card: 'Perdre {weight:15|7} en six mois',
      h1: 'Perdre {weight:15|7} en six mois',
      intro: 'Un objectif de poids fonctionne mieux à un rythme régulier. Enregistrez votre poids une fois par semaine, et Progrès vous montre le chemin parcouru et si vous êtes dans les temps pour votre date.',
      setup: 'Réglez la valeur initiale sur votre poids d’aujourd’hui et la valeur cible sur le poids visé. La cible est plus basse, donc le suivi compte à rebours. Donnez-lui le {date:06-30} comme date limite, et enregistrez chaque pesée avec « Mettre à jour la valeur ».',
      pace: [
        { label: 'En six mois', value: '{weight:15|7}' },
        { label: 'Chaque mois', value: '{weight:2.5|1.2}' },
        { label: 'Chaque semaine', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Des services de santé comme le NHS britannique et les CDC américains conseillent un rythme progressif d’environ 0,5 à 1 kg par semaine. Parlez à votre médecin de l’objectif qui vous convient.',
      tips: [
        { title: 'Pesez-vous le même jour chaque semaine', body: 'Le poids varie d’un jour à l’autre. Une pesée par semaine, à la même heure, montre la vraie tendance.' },
        { title: 'Regardez la tendance, pas le jour', body: 'Le graphique de la page du suivi montre la direction que vous prenez, ce qui compte plus que n’importe quelle entrée.' },
        { title: 'Suivez aussi les habitudes', body: 'Ajoutez des suivis pour ce qui vous fait avancer, comme les séances de sport par semaine ou les pas par jour.' },
      ],
      variant: { title: 'Suivez plutôt ce que vous faites', body: 'Si la balance ne vous motive pas, suivez vos habitudes : séances de sport par semaine, pas par jour ou repas faits maison par semaine, chacune avec sa propre réinitialisation.' },
    },
    habits: {
      meta: {
        title: 'Suivi d’habitudes : 3 séances de sport par semaine | Progrès',
        description: 'Un modèle de résolution pour prendre une habitude : trois séances de sport par semaine, avec un suivi qui repart de zéro chaque semaine. Pour toute habitude.',
      },
      name: 'Prendre une habitude',
      card: 'Faire du sport trois fois par semaine',
      h1: 'Faire du sport trois fois par semaine',
      intro: 'Les habitudes se construisent semaine après semaine. Un suivi qui se réinitialise chaque semaine vous donne un objectif petit et clair, et son historique montre chaque semaine réussie.',
      setup: 'Ajoutez un suivi avec Entraînements comme unité et une valeur cible de 3, et réglez-le pour qu’il se réinitialise chaque semaine. Avec une action rapide qui ajoute un, enregistrer une séance ne prend qu’un toucher.',
      pace: [
        { label: 'Chaque semaine', value: '3 séances' },
        { label: 'Chaque mois', value: 'Environ 13 séances' },
        { label: 'En un an', value: '156 séances' },
      ],
      paceNote: 'Le total de chaque semaine reste dans l’historique du suivi : vous pouvez revoir une année entière de semaines.',
      tips: [
        { title: 'Commencez plus petit que prévu', body: 'Deux séances par semaine que vous ne ratez jamais valent mieux que cinq que vous ne tenez pas. Augmentez la cible quand cela devient facile.' },
        { title: 'Inscrivez-le dans votre agenda', body: 'Choisissez les jours et l’heure, et programmez un rappel.' },
        { title: 'Ne ratez jamais deux fois', body: 'Une séance manquée n’est qu’un accroc. Faites la suivante, et l’habitude reste sur les rails.' },
      ],
      variant: { title: 'Toutes les habitudes marchent pareil', body: 'Pratiquez un instrument 150 minutes par semaine, méditez 10 minutes par jour ou étudiez une langue 5 jours par semaine. Choisissez l’unité, la valeur cible et la fréquence de réinitialisation.' },
    },
  },

  labels: {
    kicker: 'Modèle de résolution',
    setupTitle: 'Configurez-le dans Progrès',
    paceTitle: 'Ce qu’il faut',
    tipsTitle: 'Conseils pour tenir',
    moreTitle: 'Autres modèles de résolutions',
    guideLink: 'Comment tenir ses résolutions',
  },

  app: {
    addTracker: 'Ajouter un suivi',
    name: 'Nom',
    unit: 'Unité',
    initialValue: 'Valeur initiale',
    targetValue: 'Valeur cible',
    dueDate: 'Date limite',
    start: 'Début',
    resets: 'Réinitialisation',
    daily: 'Quotidienne',
    weekly: 'Hebdomadaire',
    quickActions: 'Actions rapides',
    addAmount: 'Ajouter {amount}',
    units: { books: 'Livres', glasses: 'Verres', workouts: 'Entraînements', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Épargne', debt: 'Dette remboursée', books: 'Livres lus', water: 'Eau', workouts: 'Entraînements' },
  },
};

export default content;
