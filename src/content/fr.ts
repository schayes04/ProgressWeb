// French copy. Terms, voice ("vous") and typography (a narrow no-break space,
//  , before : ; ! ?) follow the app's TRANSLATION_GLOSSARY.md; feature wording
// follows the 9.0 App Store text. Search terms from the French listing: suivi
// d'objectifs, habitudes, compteur, épargne, lecture, tirelire, dette.
// fr-CA is derived from this copy (fr-CA.ts).

import type { SiteContent } from './types';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progrès : suivi d’objectifs et d’habitudes sur iPhone',
      description: 'Épargne, dette, lecture, sport ou habitudes : donnez une date limite à votre objectif et Progrès vous dit combien en faire chaque jour.',
    },
    heroBefore: 'Suivez vos objectifs et sachez ',
    heroAccent: 'le jour où vous les atteindrez',
    heroAfter: '',
    intro: 'Cette année, atteignez les objectifs que vous vous êtes fixés. Progrès suit tout ce qui se compte, de l’épargne aux livres lus, des kilomètres aux séances de sport, et vous montre d’un coup d’œil le chemin parcouru.',
    facts: ['Widgets sur l’écran d’accueil et l’écran verrouillé', 'Synchronisé avec iCloud', 'En 10 langues'],
    newKicker: 'Nouveau dans Progrès 9',
    newTitle: 'Sachez chaque jour si vous êtes dans les temps',
    newBody: 'Donnez une date limite à un objectif : Progrès calcule ce qu’il vous faut chaque jour. Enregistrez vos entrées au fur et à mesure, et voyez si vous êtes en avance ou en retard, et quand vous aurez terminé.',
    newPoints: [
      { title: 'Prévisions d’objectifs', body: 'Votre rythme, votre avance ou votre retard, et le jour où vous atteindrez votre objectif.' },
      { title: 'Date limite et rythme quotidien', body: 'Sachez exactement combien en faire aujourd’hui pour finir à temps.' },
      { title: 'Une nouvelle page de suivi', body: 'Vos tendances et tout votre historique au même endroit, par jour, semaine, mois, année ou depuis le début.' },
    ],
    newLink: 'Toutes les nouveautés de Progrès 9',
    trackTitle: 'Suivez tout ce qui se compte',
    trackIntro: 'Argent, temps, distance, poids, livres, pages, verres d’eau, pas ou une unité de votre choix. Si ça se compte, Progrès peut le suivre.',
    trackItems: [
      { title: 'Épargne', body: 'Remplir sa tirelire, se constituer une épargne de précaution ou financer un voyage' },
      { title: 'Dette', body: 'Rembourser sa carte avant la date de votre choix' },
      { title: 'Lecture', body: 'Lire 24 livres cette année, ou 20 pages par jour' },
      { title: 'Course et sport', body: 'Courir 800 kilomètres ou faire du sport trois fois par semaine' },
      { title: 'Eau', body: 'Boire 8 verres par jour, en repartant de zéro chaque matin' },
      { title: 'Poids', body: 'Perdre 7 kilos à un rythme régulier' },
      { title: 'Habitudes et pratique', body: 'Pratiquer la guitare ou une langue quelques heures par semaine' },
      { title: 'Tout le reste', body: 'Compter des points, des ventes, des abonnés ou des heures de révision' },
    ],
    widgetsKicker: 'Widgets et actions rapides',
    widgetsTitle: 'Enregistrez vos progrès d’un toucher',
    widgetsBody: 'Placez vos suivis sur l’écran d’accueil ou l’écran verrouillé et mettez-les à jour directement depuis le widget. Dans l’app, les actions rapides ajoutent, retirent ou terminent d’un simple toucher.',
    widgetsPoints: [
      'Des widgets pour l’écran d’accueil, l’écran verrouillé et le bureau du Mac',
      'Deux actions rapides par suivi, comme +1 livre ou +100 €',
      'Siri et Raccourcis mettent à jour un suivi sans ouvrir l’app',
    ],
    moreTitle: 'Et tout ce qu’il vous faut',
    more: [
      { title: 'Objectifs périodiques', body: 'Des objectifs quotidiens, hebdomadaires, mensuels, trimestriels ou annuels qui se réinitialisent tout seuls.' },
      { title: 'Tendances et historique', body: 'Des graphiques de toutes vos entrées, par jour, semaine, mois, année ou depuis le début.' },
      { title: 'Unités sur mesure', body: 'Devises, temps, poids, distance, livres, pages, verres, pas… ou vos propres unités.' },
      { title: 'Rappels', body: 'Un petit rappel pour enregistrer vos progrès, les jours qui vous conviennent.' },
      { title: 'À votre image', body: 'Catégories, couleurs, thèmes et icônes d’app.' },
      { title: 'iPhone, iPad et Mac', body: 'Vos suivis restent synchronisés sur tous vos appareils grâce à iCloud.' },
    ],
    faqTitle: 'Questions',
    faq: [
      { q: 'Que puis-je suivre avec Progrès ?', a: 'Tout ce qui se compte : l’argent épargné ou remboursé, les livres ou les pages lus, les kilomètres courus, les séances de sport, les verres d’eau, votre poids, vos heures de pratique ou une unité que vous nommez vous-même. Chaque suivi a une valeur actuelle et une valeur cible, et peut avoir une date limite ou se réinitialiser chaque jour, semaine, mois, trimestre ou année.' },
      { q: 'Comment fonctionnent les prévisions d’objectifs ?', a: 'Progrès calcule votre rythme récent à partir de vos entrées. Il vous montre ainsi si vous êtes en avance ou en retard, et le jour où vous atteindrez votre objectif si vous continuez ainsi. Si l’objectif a une date limite, il vous indique aussi combien en faire chaque jour pour finir à temps.' },
      { q: 'Progrès fonctionne-t-il sur iPad et Mac ?', a: 'Oui. Progrès fonctionne sur iPhone et iPad avec iOS 17 ou ultérieur, et sur Mac avec macOS 14 Sonoma ou ultérieur. Vos suivis se synchronisent entre eux grâce à iCloud.' },
      { q: 'Dans quelles langues l’app est-elle disponible ?', a: 'En français, anglais, allemand, espagnol, portugais, russe, japonais, coréen, et chinois simplifié et traditionnel.' },
    ],
    ctaTitle: 'Commencez à suivre vos objectifs',
    ctaBody: 'Progrès pour iPhone, iPad et Mac.',
  },

  features: {
    meta: {
      title: 'Fonctionnalités : prévisions, widgets et plus | Progrès',
      description: 'Prévisions d’objectifs, date limite et rythme quotidien, graphiques, widgets, actions rapides, rappels et synchronisation iCloud : tout ce que fait Progrès.',
    },
    h1: 'Tout ce que fait Progrès',
    intro: 'Progrès suit tout ce qui se compte et vous montre le chemin parcouru. Voici toutes ses fonctionnalités, à commencer par les nouveautés de Progrès 9.',
    sections: [
      {
        title: 'Prévisions d’objectifs',
        body: 'Progrès calcule votre rythme à partir de vos entrées, puis vous montre si vous êtes en avance ou en retard, et le jour où vous atteindrez votre objectif.',
        points: ['Votre rythme récent, par jour ou par semaine', 'Votre avance ou votre retard, en jours', 'Une date d’arrivée mise à jour à chaque entrée'],
        screen: 'forecast',
        isNew: true,
      },
      {
        title: 'Date limite et rythme quotidien',
        body: 'Donnez une date limite à un objectif : Progrès vous montre exactement combien en faire chaque jour pour finir à temps.',
        points: ['Une date de début et une date limite pour n’importe quel objectif', 'Le rythme quotidien directement dans votre liste de suivis', 'Déplacez la date, le rythme suit'],
        screen: 'due-date',
        isNew: true,
      },
      {
        title: 'Tendances et historique',
        body: 'La page de suivi repensée réunit vos progrès, vos tendances et toutes vos entrées au même endroit.',
        points: ['Des graphiques par jour, semaine, mois, année ou depuis le début', 'Chaque entrée, avec sa note, prête à être modifiée', 'Les réinitialisations repérées sur le graphique'],
        screen: 'debt',
        isNew: true,
      },
      {
        title: 'Actions rapides',
        body: 'Chaque suivi a deux actions rapides qui ajoutent, retirent ou terminent d’un toucher. Enregistrer ne prend que quelques secondes.',
        points: ['Ajoutez ou retirez une quantité fixe, ou saisissez-en une', 'Terminez un objectif d’un toucher', 'Touchez longuement un suivi sur iPhone et iPad, ou faites un clic droit sur Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgets',
        body: 'Retrouvez vos suivis sur l’écran d’accueil, l’écran verrouillé et le bureau du Mac, et enregistrez vos progrès directement depuis le widget.',
        points: ['Des barres ou des graphiques, pour un ou plusieurs suivis', 'Des actions rapides dans le widget', 'Des widgets pour l’écran verrouillé, pour voir où vous en êtes d’un coup d’œil'],
        screen: 'widgets',
      },
      {
        title: 'Objectifs périodiques',
        body: 'Pour les objectifs qui reviennent, un suivi peut repartir de zéro tout seul et garder chaque période passée dans son historique.',
        points: ['Réinitialisation quotidienne, hebdomadaire, mensuelle, trimestrielle ou annuelle', 'Choisissez le jour où commence votre semaine ou votre mois', 'Les périodes passées restent dans l’historique'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Et ce n’est pas tout',
    more: [
      { title: 'Unités sur mesure', body: 'Devises, temps, poids, distance, livres, pages, verres, pas, ou une unité que vous nommez vous-même.' },
      { title: 'Rappels', body: 'Un petit rappel pour enregistrer vos progrès, chaque jour, chaque semaine ou les jours qui vous conviennent.' },
      { title: 'Siri et Raccourcis', body: 'Augmentez, diminuez ou définissez un suivi, ou consultez sa progression, sans ouvrir l’app.' },
      { title: 'Catégories et archives', body: 'Rangez vos suivis par catégorie et archivez ceux que vous avez terminés.' },
      { title: 'À votre image', body: 'Des couleurs pour chaque suivi, un thème clair ou sombre et l’icône d’app de votre choix.' },
      { title: 'iPhone, iPad et Mac', body: 'Vos suivis restent synchronisés sur tous vos appareils grâce à iCloud.' },
      { title: 'Partagez vos progrès', body: 'Partagez une carte de la progression de n’importe quel suivi, avec un graphique si vous le souhaitez.' },
      { title: 'Import et export', body: 'Enregistrez vos suivis dans un fichier et récupérez-les sur n’importe quel appareil.' },
    ],
  },

  whatsNew: {
    meta: {
      title: 'Nouveautés de Progrès 9 : prévisions et date limite',
      description: 'Progrès 9 est notre plus grosse mise à jour : prévisions d’objectifs, date limite et rythme quotidien, nouvelle page de suivi, et l’app en français.',
    },
    h1: 'Les nouveautés de Progrès 9',
    intro: 'Progrès 9 est notre mise à jour la plus importante à ce jour. Elle répond à la question que pose chaque objectif : est-ce que je vais y arriver ?',
    versionLine: 'Version 9.0 pour iPhone, iPad et Mac',
    items: [
      {
        title: 'Prévisions d’objectifs',
        body: 'Votre rythme, si vous êtes dans les temps et le jour où vous aurez terminé. La prévision se met à jour à chaque entrée, pour que vous sachiez toujours où vous en êtes.',
        points: ['Votre rythme récent, par jour ou par semaine', 'Votre avance ou votre retard, en jours', 'Le jour où vous atteindrez votre objectif'],
        screen: 'forecast',
      },
      {
        title: 'Dates limites',
        body: 'Donnez une date limite à n’importe quel objectif et Progrès calcule combien en faire chaque jour pour finir à temps.',
        points: ['Choisissez une date de début et une date limite', 'Le rythme du jour dans votre liste de suivis', 'Pour les objectifs qui montent comme pour ceux qui descendent'],
        screen: 'due-date',
      },
      {
        title: 'Une page de suivi repensée',
        body: 'Vos progrès, vos tendances et tout votre historique sont désormais sur une seule page, avec des graphiques par jour, semaine, mois, année ou depuis le début.',
        points: ['Les tendances en haut, l’historique en dessous', 'Modifiez n’importe quelle entrée et sa note', 'Les réinitialisations repérées sur le graphique'],
        screen: 'debt',
      },
    ],
    languagesTitle: 'Progrès parle désormais français',
    languagesBody: 'Progrès est désormais en français, mais aussi en allemand, espagnol, portugais, russe, japonais, coréen et chinois. Ce site aussi.',
    alsoTitle: 'Également dans cette version',
    also: ['Corrections de bugs et améliorations des performances'],
  },

  support: {
    meta: {
      title: 'Centre d’aide Progrès : objectifs, widgets et iCloud',
      description: 'Réponses aux questions fréquentes sur Progrès : créer un suivi, date limite et prévisions, widgets, synchronisation iCloud, achats et contact.',
    },
    h1: 'Centre d’aide',
    intro: 'Les réponses aux questions les plus fréquentes sur Progrès. Si vous ne trouvez pas la vôtre, écrivez-nous et nous vous répondrons sous quelques jours.',
    jumpTo: 'Aller à',
    sections: [
      {
        id: 'premiers-pas',
        title: 'Premiers pas',
        faq: [
          { q: 'Comment ajouter un suivi ?', a: 'Touchez + dans l’onglet Progrès. Donnez au suivi un nom, une unité, une valeur actuelle et une valeur cible. Vous pouvez aussi ajouter une date limite, une réinitialisation, des actions rapides, une catégorie et des couleurs.' },
          { q: 'Comment enregistrer mes progrès ?', a: 'Touchez un suivi pour l’ouvrir et ajoutez une entrée qui augmente, diminue ou définit sa valeur. Pour aller plus vite, touchez longuement un suivi (ou faites un clic droit sur Mac) pour utiliser ses actions rapides, ou passez par un widget.' },
          { q: 'Un objectif peut-il diminuer au lieu d’augmenter ?', a: 'Oui. Choisissez une valeur cible inférieure à la valeur initiale, comme pour un poids à perdre ou une dette à rembourser, et Progrès suit la baisse.' },
          { q: 'Comment ranger mes suivis par catégorie ?', a: 'Modifiez un suivi et choisissez une catégorie, ou créez vos catégories dans les Réglages. Pour alléger votre liste, archivez les suivis terminés : ils restent dans les archives avec leur historique.' },
          { q: 'Sur quels appareils Progrès fonctionne-t-il ?', a: 'Sur iPhone et iPad avec iOS 17 ou ultérieur, et sur Mac avec macOS 14 Sonoma ou ultérieur.' },
        ],
      },
      {
        id: 'objectifs',
        title: 'Objectifs, dates limites et prévisions',
        faq: [
          { q: 'Comment fixer une date limite ?', a: 'Modifiez le suivi et, dans Échéance, choisissez une date de début et une date limite. Progrès vous montre alors combien en faire chaque jour pour finir à temps.' },
          { q: 'Comment le rythme quotidien est-il calculé ?', a: 'Progrès divise ce qu’il vous reste pour atteindre la valeur cible par le nombre de jours jusqu’à la date limite. Pour un objectif qui se réinitialise, il compte les jours jusqu’à la prochaine réinitialisation.' },
          { q: 'Pourquoi je ne vois pas encore de prévision ?', a: 'Pour calculer votre rythme, une prévision a besoin d’une valeur cible et d’entrées sur au moins trois jours différents. Continuez à enregistrer et elle apparaîtra sur la page du suivi.' },
          { q: 'Que se passe-t-il quand un suivi se réinitialise ?', a: 'Le jour de la réinitialisation, le suivi revient à sa valeur initiale et commence une nouvelle période. Les périodes précédentes restent dans son historique, pour voir comment chacune s’est passée.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgets et Raccourcis',
        faq: [
          { q: 'Comment ajouter un widget Progrès ?', a: 'Touchez longuement un espace vide de l’écran d’accueil, touchez Modifier, puis Ajouter un widget, et choisissez Progrès. Pour choisir ses suivis, touchez longuement le widget et choisissez Modifier le widget. Apple détaille les étapes pour [l’écran d’accueil et l’écran verrouillé de l’iPhone](https://support.apple.com/fr-fr/118610) et pour [le bureau du Mac](https://support.apple.com/fr-fr/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Progrès n’apparaît pas dans la liste des widgets', a: 'Ouvrez Progrès au moins une fois après l’avoir installé, puis redémarrez votre appareil.' },
          { q: 'Mon widget ne se met pas à jour', a: 'Redémarrez votre appareil et vérifiez que vous avez la dernière version de Progrès et d’iOS, d’iPadOS ou de macOS.' },
          { q: 'Puis-je mettre à jour un suivi avec Siri ?', a: 'Oui. Progrès ajoute à l’app Raccourcis des actions pour augmenter, diminuer ou définir la valeur d’un suivi et consulter sa progression. Lancez-les avec Siri, depuis l’écran d’accueil ou dans vos propres raccourcis.' },
        ],
      },
      {
        id: 'synchronisation',
        title: 'Synchronisation et données',
        faq: [
          { q: 'Mes suivis ne se synchronisent pas entre mes appareils', a: 'Sur chaque appareil, vérifiez que vous êtes connecté avec le même compte Apple et que Progrès est activé dans les réglages iCloud. Assurez-vous d’avoir assez d’espace iCloud, mettez à jour Progrès et votre système, puis redémarrez vos appareils.' },
          { q: 'Puis-je sauvegarder mes suivis ?', a: 'Oui. Dans les Réglages, choisissez Exporter les suivis pour les enregistrer dans un fichier, et Importer des suivis pour les récupérer sur n’importe quel appareil.' },
          { q: 'Comment supprimer toutes mes données ?', a: 'Dans les Réglages, choisissez Supprimer toutes les données. Tous les suivis et toutes les entrées sont effacés, sans retour possible : exportez d’abord une sauvegarde si vous pensez en avoir besoin plus tard.' },
          { q: 'Progrès collecte-t-il mes données ?', a: 'Progrès ne collecte aucune information personnelle identifiable. Vos suivis se synchronisent via votre propre compte iCloud. Tous les détails sont dans la [politique de confidentialité](/policies/) (en anglais).' },
        ],
      },
      {
        id: 'achats',
        title: 'Achats',
        faq: [
          { q: 'Comment restaurer un achat ?', a: 'Dans les Réglages, ouvrez Progrès Premium et touchez Restaurer. Vérifiez que vous êtes connecté à l’App Store avec le compte Apple utilisé pour l’achat.' },
          { q: 'Comment résilier un abonnement ?', a: 'C’est Apple qui gère les abonnements. Sur iPhone ou iPad, ouvrez Réglages, touchez votre nom, puis Abonnements. Résiliez au moins 24 heures avant le renouvellement pour ne pas payer la période suivante.' },
          { q: 'Le Partage familial fonctionne-t-il ?', a: 'Oui. Le Partage familial est activé pour tous les achats et abonnements.' },
          { q: 'Comment obtenir un remboursement ?', a: 'Seul Apple peut accorder un remboursement, sur [reportaproblem.apple.com](https://reportaproblem.apple.com/). Si quelque chose ne fonctionne pas, écrivez-nous d’abord : nous ferons de notre mieux pour arranger les choses.' },
        ],
      },
    ],
    contactTitle: 'Besoin d’aide ?',
    contactBody: 'Écrivez à support@shayesapps.com pour vos questions, bugs ou idées. Nous lisons chaque message et répondons sous quelques jours.',
  },

  press: {
    meta: {
      title: 'Kit presse Progrès : suivi d’objectifs et d’habitudes',
      description: 'Téléchargez le kit presse de Progrès avec l’icône et des captures d’écran, et retrouvez l’essentiel sur Progrès 9 pour iPhone, iPad et Mac.',
    },
    h1: 'Kit presse',
    intro: 'Tout ce qu’il vous faut pour parler de Progrès. Pour le reste, contactez-nous.',
    facts: [
      { label: 'Développeur', value: 'Shayes Apps' },
      { label: 'Plateformes', value: 'iPhone, iPad et Mac' },
      { label: 'Configuration requise', value: 'iOS 17 ou macOS 14' },
      { label: 'Dernière version', value: 'Progrès 9' },
      { label: 'Langues', value: '10' },
      { label: 'Catégorie', value: 'Productivité' },
    ],
    aboutTitle: 'À propos de Progrès',
    about: [
      'Progrès (Progress en anglais) est une app de suivi d’objectifs et d’habitudes pour iPhone, iPad et Mac. Elle suit tout ce qui se compte, de l’épargne aux livres, des kilomètres aux séances de sport, et montre d’un coup d’œil le chemin parcouru.',
      'Progrès 9 apporte les prévisions d’objectifs, qui indiquent votre rythme, si vous êtes dans les temps et le jour où vous aurez terminé, ainsi que des dates limites qui calculent combien en faire chaque jour. Progrès est développé par Shayes Apps, à qui l’on doit aussi Countdowns et Recurrence.',
    ],
    kitTitle: 'Télécharger le kit presse',
    kitBody: 'L’icône de l’app, une bannière et des captures d’écran, avec et sans cadre, dans un fichier zip (version anglaise de l’app).',
    kitLink: 'Télécharger le kit presse (zip)',
    contactTitle: 'Contact presse',
    contactBody: 'support@shayesapps.com',
  },

  demo: {
    savings: 'Épargne de précaution',
    debt: 'Rembourser la carte',
    books: 'Livres lus',
    distance: 'Kilomètres courus',
    water: 'Eau',
    weight: 'Poids',
    practice: 'Cours d’espagnol',
    booksProgress: '{value} / {target} livres',
    glassesProgress: '{value} / {target} verres',
    minutesProgress: '{value} / {target} minutes',
    perDay: '{amount}/jour',
    onTrack: 'Dans les temps',
    daysAhead: '14 jours d’avance',
    due: 'Date limite : {date}',
    paceByDue: 'D’ici le {date}, il vous faut {pace} pour terminer.',
    finishAtPace: 'Vous terminerez le {date} à votre rythme de {pace}.',
    recentPace: 'Rythme récent',
    scopes: ['Jour', 'Semaine', 'Mois', 'Année', 'Tout'],
    listLabel: 'Exemples de suivis dans Progrès',
  },

  screenAlt: {
    list: 'La liste des suivis de Progrès, avec des objectifs d’épargne, de lecture, de course et de poids',
    forecast: 'Un objectif d’épargne dans Progrès, avec sa prévision et sa date d’arrivée',
    'due-date': 'Un objectif avec une date limite et le rythme nécessaire chaque jour',
    debt: 'Un suivi de remboursement de dette, avec son graphique de tendance et son historique',
    'quick-actions': 'Les actions rapides d’un suivi dans Progrès',
    widgets: 'Des widgets Progrès sur l’écran d’accueil de l’iPhone',
    habits: 'Un objectif d’eau quotidien qui repart de zéro chaque jour',
  },

  labels: {
    newInVersion: 'Nouveau dans la 9',
    readMore: 'Toutes les fonctionnalités',
    lastUpdated: 'Dernière mise à jour',
    version: 'Version',
  },
};

export default content;
