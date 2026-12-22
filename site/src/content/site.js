// Données du site. Tout le texte visible vit ici pour être modifié sans toucher aux composants.

export const site = {
  name: 'Ascensia Digital',
  slogan: 'Faites monter votre business',
  // Numéro WhatsApp / téléphone au format international, chiffres seulement.
  // Indicatif +237 (Cameroun), confirmé le 20 déc. 2026.
  whatsapp: '237699598514',
  phoneDisplay: '+237 699 59 85 14',
  phoneHref: 'tel:+237699598514',
  email: 'direction@ascensia-digital.online',
  url: 'https://ascensia-digital.online',
}

export function waLink(message) {
  const text = encodeURIComponent(message)
  return site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${text}`
    : `https://wa.me/?text=${text}`
}

export const poles = [
  {
    slug: 'boost',
    name: 'Ascensia Boost',
    short: 'Boost',
    verb: 'Être vu',
    line: 'Être vu sur TikTok, Facebook, Instagram et WhatsApp, et transformer ces vues en clients.',
    forWho: 'Vous avez une idée de business ou une activité qui démarre, et vous voulez la faire grandir grâce aux réseaux sociaux.',
    pain: 'Un bon produit que personne ne voit. Des affiches faites à la hâte qui n’attirent pas d’acheteurs.',
    services: [
      {
        title: 'Suivi de l’idée jusqu’à la réalisation',
        text: 'On définit avec vous votre cible, votre offre, votre positionnement et les réseaux où vous montrer.',
      },
      {
        title: 'Affiches et visuels',
        text: 'Des affiches pour TikTok, Facebook, Instagram et vos statuts WhatsApp, pensées pour attirer des acheteurs.',
      },
      {
        title: 'Boost et gestion des publicités',
        text: 'Ciblage, budget, suivi des résultats. Le budget publicitaire reste le vôtre et se paie à part.',
      },
      {
        title: 'Suivi sur WhatsApp',
        text: 'Conseils, ajustements et réponses à vos questions, au fil de votre activité.',
      },
    ],
    honest:
      'Une publicité donne des résultats selon le produit, le budget et le temps. On vous le dit dès le départ, puis on ajuste avec vous sur WhatsApp.',
    offer: 'Premiers clients : une affiche offerte en échange d’un témoignage vidéo.',
    cta: 'Faire connaître mon business',
    message: 'Bonjour Ascensia, je voudrais faire connaître mon business (Ascensia Boost).',
  },
  {
    slug: 'solutions',
    name: 'Ascensia Solutions',
    short: 'Solutions',
    verb: 'S’équiper',
    line: 'Votre stock, vos ventes et votre argent suivis dans un logiciel fait pour vous. Vous l’essayez avant de payer.',
    forWho: 'Commerces, écoles, cabinets, associations, et particuliers qui suivent encore tout dans un cahier ou de mémoire.',
    pain: 'Des pertes, des ruptures de stock, des erreurs de caisse. Et la peur de payer un logiciel dont on ne voit pas encore l’utilité.',
    services: [
      {
        title: 'Logiciels sur mesure',
        text: 'Gestion de stock, caisse et ventes, finances (dépenses, recettes, bénéfices), et tout autre besoin de votre activité.',
      },
      {
        title: 'Essai gratuit',
        text: 'Avant de payer quoi que ce soit, vous nous décrivez vos besoins. On vous propose un logiciel adapté, que vous essayez dans votre activité pour voir comment il améliore vos tâches. Ensuite seulement, vous décidez.',
      },
      {
        title: 'Applications mobiles',
        text: 'Une application conçue pour votre activité, même pour un usage courant comme le suivi de vos dépenses.',
      },
      {
        title: 'Digitalisation complète',
        text: 'Analyse de vos besoins, choix des outils, mise en place et prise en main avec votre équipe.',
      },
      {
        title: 'Formation de vos employés',
        text: 'Une fois votre logiciel prêt, on forme vos employés à l’utiliser, en ligne ou en présentiel.',
      },
    ],
    honest: 'Pendant l’essai, on vous accompagne. Avant la fin, on fait le bilan ensemble : vous gardez l’outil seulement s’il vous sert.',
    offer: 'Essai gratuit de votre logiciel, dans votre propre activité.',
    cta: 'Essayer un logiciel gratuitement',
    message: 'Bonjour Ascensia, je voudrais essayer gratuitement un logiciel pour mon activité (Ascensia Solutions).',
  },
  {
    slug: 'masterclass',
    name: 'Ascensia Masterclass',
    short: 'Masterclass',
    verb: 'Vendre plus',
    line: 'Venez avec votre business. Repartez avec une stratégie et une communauté qui achète.',
    forWho: 'Porteurs d’idée, commerçants et vendeurs en ligne qui veulent trouver leurs premiers clients ou en trouver plus.',
    pain: 'On vend seul, sans personne pour conseiller, et sans savoir où trouver des acheteurs.',
    services: [
      {
        title: 'Vous présentez votre activité',
        text: 'Chaque participant vient avec le business qu’il mène. On travaille sur votre activité, avec vos produits et vos clients.',
      },
      {
        title: 'On construit votre stratégie marketing',
        text: 'Ensemble, en direct : qui sont vos acheteurs, quoi leur dire, où leur parler.',
      },
      {
        title: 'On vous relie à une communauté',
        text: 'On vous aide à trouver une communauté qui achètera vos produits, en propulsant votre visibilité sur internet.',
      },
    ],
    honest: 'Les masterclass ont lieu en ligne. Les dates sont annoncées sur WhatsApp.',
    offer: 'La première masterclass est gratuite.',
    cta: 'M’inscrire à la prochaine masterclass',
    message: 'Bonjour Ascensia, je veux m’inscrire à la prochaine masterclass (Ascensia Masterclass).',
  },
  {
    slug: 'academie',
    name: 'Ascensia Académie',
    short: 'Académie',
    verb: 'Se former',
    line: 'Des formations en ligne ou en présentiel, à votre niveau et à votre métier, pour vous ou pour vos employés.',
    forWho: 'Particuliers, étudiants et employés qui veulent maîtriser les outils de leur travail. Entreprises qui veulent former leur équipe.',
    pain: 'Word, Excel ou Sage mal maîtrisés, ce sont des heures perdues et des erreurs qui coûtent.',
    services: [
      {
        title: 'Bureautique',
        text: 'Word, Excel, Publisher.',
      },
      {
        title: 'Gestion et comptabilité',
        text: 'Sage Saari, autres versions de Sage, logiciels comptables.',
      },
      {
        title: 'Digital et commerce',
        text: 'E-commerce, conception d’affiches publicitaires, programmation web.',
      },
    ],
    honest: 'Pour une entreprise, on forme vos employés en ligne ou en présentiel, à partir de vos propres documents et outils.',
    offer: 'Formation adaptée à votre niveau, en ligne ou en présentiel.',
    cta: 'Choisir ma formation',
    message: 'Bonjour Ascensia, je voudrais me former (Ascensia Académie). Formation qui m’intéresse : ',
  },
]

export const steps = [
  { title: 'Vous nous découvrez', text: 'Sur TikTok, Facebook, Instagram, ou par quelqu’un qui nous connaît.' },
  { title: 'Vous écrivez sur WhatsApp', text: 'Un message suffit. Dites-nous où vous en êtes.' },
  { title: 'On fait le diagnostic', text: 'On comprend votre activité et ce qui vous freine.' },
  { title: 'Vous entrez dans le bon pôle', text: 'Visibilité, logiciel, masterclass ou formation : on commence par ce qui compte.' },
  { title: 'On vous suit', text: 'Sur WhatsApp, jusqu’aux résultats. Un nouveau besoin ? On refait le diagnostic.' },
]

export const reasons = [
  {
    title: 'Vous essayez avant de payer',
    text: 'Vous nous décrivez vos besoins, on vous propose un logiciel adapté, et vous l’essayez dans votre activité. Vous payez seulement s’il améliore vos tâches.',
  },
  {
    title: 'On vous suit, pas seulement une fois',
    text: 'De l’idée jusqu’à la réalisation, avec un suivi sur WhatsApp qui continue après la livraison.',
  },
  {
    title: 'Une communauté d’acheteurs',
    text: 'Les masterclass vous mettent en relation avec des personnes prêtes à acheter.',
  },
  {
    title: 'Tout au même endroit',
    text: 'Visibilité, outils, formations et applications. Vous entrez par un pôle et passez aux autres en grandissant.',
  },
]

export const profiles = [
  { who: 'Vous avez une idée de business', need: 'Passer de l’idée au lancement, trouver vos premiers clients.', pole: 'masterclass', entry: 'Suivi personnalisé et masterclass' },
  { who: 'Vous tenez un commerce ou vendez en ligne', need: 'Boutique, restauration, mode, cosmétiques, vente sur WhatsApp : être visible et vendre plus.', pole: 'boost', entry: 'Affiches, boost de publicités, suivi WhatsApp' },
  { who: 'Vous dirigez une PME ou une structure', need: 'Commerce, école, cabinet, association : mieux gérer le stock, les ventes et les finances.', pole: 'solutions', entry: 'Logiciel sur mesure en essai gratuit' },
  { who: 'Vous voulez maîtriser les outils', need: 'Particulier, étudiant ou employé : Word, Excel, Publisher, Sage, programmation web. Nous formons aussi vos employés sur leurs outils de travail.', pole: 'academie', entry: 'Formations en ligne ou en présentiel' },
]

export const launchOffers = [
  { title: 'Essai gratuit des logiciels', text: 'Testez votre outil dans votre activité avant de payer.', message: 'Bonjour Ascensia, je voudrais en savoir plus sur l’essai gratuit des logiciels.' },
  { title: 'Masterclass de lancement gratuite', text: 'Présentez votre business et repartez avec une stratégie.', message: 'Bonjour Ascensia, je veux m’inscrire à la masterclass gratuite de lancement.' },
  { title: 'Une affiche offerte', text: 'Pour nos premiers clients, en échange d’un témoignage vidéo.', message: 'Bonjour Ascensia, je suis intéressé(e) par l’affiche offerte contre un témoignage.' },
]
