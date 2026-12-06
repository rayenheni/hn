export type ArticleSection = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  quote?: string;
};

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateISO: string;
  readTime: string;
  excerpt: string;
  cover: string;
  imageAlt: string;
  featured?: boolean;
  status?: 'published' | 'draft';
  sections: ArticleSection[];
  takeaways: string[];
};

export const articles: Article[] = [
  {
    slug: 'separation-comprendre-vos-droits',
    title: 'Séparation : comprendre vos droits avant de décider',
    category: 'Droit de la famille',
    date: '12 mai 2026',
    dateISO: '2026-05-12',
    readTime: '6 min',
    excerpt: 'Les questions à se poser, les documents à réunir et les étapes à anticiper lorsqu’une séparation bouleverse l’équilibre familial.',
    cover: '/images/articles/legal-office.jpg',
    imageAlt: 'Bureau juridique avec une figurine de la justice',
    featured: true,
    sections: [
      {
        paragraphs: [
          'Une séparation est d’abord une épreuve personnelle. Elle devient aussi, très vite, une situation juridique qu’il faut appréhender avec méthode pour protéger les intérêts de chacun et, lorsqu’il y a des enfants, garantir leur stabilité.',
          'Prendre conseil tôt ne signifie pas engager immédiatement une procédure. Cela permet au contraire de comprendre les options disponibles, d’éviter certaines erreurs et de se donner le temps de décider en connaissance de cause.',
        ],
      },
      {
        heading: 'Les premières questions à clarifier',
        paragraphs: ['Avant toute démarche, il est utile de revenir aux faits et de les organiser. Le statut du couple, la date de la séparation et la situation de chacun sont déterminants pour la suite.'],
        list: [
          'Quel est le statut du couple et depuis quand la vie commune est-elle interrompue ?',
          'Quels sont les biens acquis et par qui ont-ils été financés ?',
          'Où vivent les enfants et comment s’organisent leurs besoins au quotidien ?',
          'Des échanges, des courriers ou des engagements ont-ils déjà été échangés ?',
        ],
      },
      {
        heading: 'Les documents à réunir',
        paragraphs: ['Un dossier bien préparé est un dossier dans lequel le temps et les frais inutiles sont limités. Rassemblez les pièces qui permettent de retracer votre situation familiale, patrimoniale et financière.'],
        list: [
          'Documents d’état civil et, le cas échéant, contrat de mariage.',
          'Justificatifs de revenus, de charges et de dépenses communes.',
          'Titres de propriété, relevés de comptes et contrats importants.',
          'Documents scolaires et médicaux relatifs aux enfants.',
        ],
      },
      {
        heading: 'Négocier ou saisir le juge ?',
        paragraphs: [
          'Lorsque la communication le permet, un accord peut être plus rapide, moins coûteux et plus respectueux de l’équilibre familial. La négociation assistée d’un avocat, ou la médiation, permet de discuter des points essentiels : résidence des enfants, pension, partage des biens.',
          'Lorsque le dialogue est impossible ou que l’urgence l’exige, une procédure judiciaire peut devenir nécessaire. Le juge fixera alors les mesures provisoires puis, au fond, les conséquences de la séparation. Une stratégie solide consiste souvent à alterner fermeté sur les principes et ouverture sur les modalités.',
        ],
      },
      {
        heading: 'Protéger les enfants avant tout',
        paragraphs: ['L’intérêt supérieur de l’enfant n’est pas un slogan : il structure l’essentiel des décisions. Les propositions doivent être réalistes, stables et compatibles avec l’organisation de chacun. Il est également précieux de conserver une trace des échanges importants et de l’implication de chaque parent.'],
      },
    ],
    takeaways: [
      'Comprendre ses droits ne signifie pas nécessairement agir en justice.',
      'Une chronologie claire et des justificatifs bien classés font gagner un temps précieux.',
      'Un accord réfléchi est souvent préférable à un conflit qui s’installe durablement.',
    ],
  },
  {
    slug: 'contrat-commercial-clauses-protectrices',
    title: 'Contrat commercial : les clauses qui protègent votre activité',
    category: 'Droit des affaires',
    date: '28 avril 2026',
    dateISO: '2026-04-28',
    readTime: '7 min',
    excerpt: 'Paiement, résiliation, responsabilité : les points d’attention pour transformer un contrat en véritable outil de sécurité.',
    cover: '/images/articles/legal-office.jpg',
    imageAlt: 'Ouvrage juridique et documents sur un bureau',
    sections: [
      {
        paragraphs: [
          'Un contrat n’est pas un simple document administratif. C’est le cadre dans lequel se noue et se règle une relation commerciale. Un contrat bien rédigé clarifie ce que chacun attend, réduit les zones de conflit et donne des solutions lorsque les choses ne se déroulent pas comme prévu.',
          'Le meilleur moment pour sécuriser une relation commerciale est avant sa mise en œuvre. Une fois les prestations engagées, la renégociation devient plus difficile.',
        ],
      },
      {
        heading: 'Définir précisément l’objet et les livrables',
        paragraphs: ['Les malentendus sur l’étendue de la mission figurent parmi les premières causes de litige. Le contrat doit décrire les prestations, les livrables, le calendrier et les critères d’acceptation.'],
        list: [
          'Périmètre de la mission et prestations exclues.',
          'Calendrier, étapes clés et responsabilités de chaque partie.',
          'Conditions de révision du prix ou du délai.',
          'Procédure de validation des livrables.',
        ],
      },
      {
        heading: 'Sécuriser le paiement',
        paragraphs: [
          'Un paiement régulier se prépare. Le contrat précise le prix, ses composantes, les modalités de facturation et la date d’exigibilité. Il prévoit également les conséquences du retard : intérêts, suspension des prestations et ordre des paiements.',
          'Les acomptes, les échéanciers et les garanties peuvent réduire l’exposition financière. Il convient toutefois de rester attentif à la solvabilité du cocontractant et de conserver une trace écrite de chaque engagement.',
        ],
      },
      {
        heading: 'Prévoir la sortie du contrat',
        paragraphs: [
          'La fin d’une relation commerciale doit être organisée avant même qu’elle ne soit nécessaire. Les modalités de résiliation, le délai de préavis et les effets de la rupture doivent être lisibles pour les deux parties.',
          'Une clause de résiliation mal formulée peut être source d’insécurité. La répartition des responsabilités, la confidentialité, la propriété intellectuelle et le règlement des différends méritent également une rédaction spécifique et adaptée à votre activité.',
        ],
        quote: 'Un bon contrat n’est pas celui qui prévoit tous les conflits : c’est celui qui permet de les résoudre.',
      },
      {
        heading: 'Faire relire avant de signer',
        paragraphs: ['Un contrat signé engage. Une relecture juridique ciblée, avant engagement, coûte généralement moins de temps qu’un litige après exécution. Elle permet d’identifier les clauses déséquilibrées et d’adapter le document à la réalité de votre activité.'],
      },
    ],
    takeaways: [
      'L’objet, les livrables et les délais doivent être décrits de façon vérifiable.',
      'Les modalités de paiement et de résiliation protègent la trésorerie.',
      'Une relecture en amont est un investissement, non une dépense.',
    ],
  },
  {
    slug: 'succession-etapes-cles',
    title: 'Succession : les étapes clés pour anticiper sereinement',
    category: 'Droit de la famille',
    date: '9 avril 2026',
    dateISO: '2026-04-09',
    readTime: '5 min',
    excerpt: 'Inventaire, droits des proches, partage : comment aborder une succession avec méthode et sans précipitation.',
    cover: '/images/articles/justice-scales.jpg',
    imageAlt: 'Balance de la justice et marteau de juge',
    sections: [
      {
        paragraphs: [
          'La succession est souvent abordée dans un moment de vulnérabilité. Pourtant, quelques repères simples permettent de comprendre les étapes, de poser les bonnes questions et d’éviter les décisions prises dans l’urgence.',
          'Chaque situation familiale et patrimoniale est différente. Une analyse personnalisée demeure indispensable avant toute démarche.',
        ],
      },
      {
        heading: 'Établir un état des lieux',
        paragraphs: ['La première étape consiste à identifier précisément les personnes concernées et les biens composant la succession. Cet inventaire doit être aussi complet que possible.'],
        list: [
          'Actes d’état civil et livret de famille.',
          'Testament, donation ou dispositions particulières.',
          'Biens immobiliers, comptes, parts sociales et dettes.',
          'Contrats d’assurance et documents relatifs aux droits éventuels.',
        ],
      },
      {
        heading: 'Comprendre la place de chaque héritier',
        paragraphs: [
          'La loi organise la transmission entre les proches selon le lien de parenté et la situation du défunt. Il est essentiel de vérifier les droits de chacun avant de discuter d’un partage ou de la vente d’un bien.',
          'Certaines situations appellent une attention particulière : enfants mineurs, conjoint survivant, biens indivis ou activité professionnelle détenue par le défunt. Une évaluation rapide permet de sécuriser les décisions.',
        ],
      },
      {
        heading: 'Anticiper le partage',
        paragraphs: [
          'Lorsque plusieurs héritiers sont concernés, le partage peut être négocié puis formalisé. Il est parfois préférable de traiter par étapes : liquidation de certains biens, attribution d’un logement, ou indemnisation d’un héritier qui conserve un bien.',
          'Anticiper permet de préserver les relations familiales et d’éviter des blocages coûteux. Un accompagnement permet de poser les options sur la table, d’évaluer leur équilibre et de rédiger des accords durables.',
        ],
      },
    ],
    takeaways: [
      'Un inventaire complet des biens, des dettes et des proches est la base de toute analyse.',
      'Les droits de chaque héritier doivent être clarifiés avant toute décision de partage.',
      'Anticiper facilite le dialogue et réduit les risques de blocage.',
    ],
  },
  {
    slug: 'litige-civil-premiers-reflexes',
    title: 'Un litige civil ? Les réflexes à avoir dès le premier jour',
    category: 'Contentieux',
    date: '21 mars 2026',
    dateISO: '2026-03-21',
    readTime: '8 min',
    excerpt: 'Ce que vous dites, écrivez et conservez peut influencer la suite. Les bons réflexes pour préserver vos droits.',
    cover: '/images/articles/courthouse.jpg',
    imageAlt: 'Colonnes d’un palais de justice',
    featured: true,
    sections: [
      {
        paragraphs: [
          'Un litige ne commence pas toujours par une assignation. Il naît souvent d’un désaccord, d’un impayé ou d’un dommage. Les premières semaines sont déterminantes : elles permettent de constituer les preuves, de préserver le dialogue et d’éviter les prises de position irréversibles.',
        ],
      },
      {
        heading: 'Conserver les preuves',
        paragraphs: ['La preuve ne se construit pas la veille de l’audience. Conservez les documents et les échanges dans leur état d’origine, en distinguant ce qui relève des faits de ce qui relève des opinions.'],
        list: [
          'Contrats, devis, factures et bons de livraison.',
          'Courriers recommandés, courriels et messages importants.',
          'Photographies datées et constats éventuels.',
          'Justificatifs de paiement et de relance.',
        ],
      },
      {
        heading: 'Écrire, mais avec mesure',
        paragraphs: [
          'Un courriel peut servir de preuve. Il peut aussi fragiliser votre position s’il contient une reconnaissance imprécise, une menace ou des propos excessifs. Avant d’envoyer un message important, prenez le temps de vérifier les faits, les dates et les montants.',
          'Une mise en demeure claire, factuelle et proportionnée peut suffire à débloquer une situation. À l’inverse, multiplier les échanges désordonnés peut compliquer la lecture du dossier.',
        ],
      },
      {
        heading: 'Vérifier les délais',
        paragraphs: [
          'Les actions en justice sont soumises à des délais. Certains commencent à courir dès la connaissance du préjudice ou à compter d’une échéance contractuelle. Attendre trop longtemps peut rendre toute action impossible.',
          'Même lorsqu’une négociation est engagée, il est prudent de vérifier les échéances applicables. Le temps de la discussion ne suspend pas automatiquement celui de la prescription.',
        ],
      },
      {
        heading: 'Ne pas rester seul face au conflit',
        paragraphs: ['Chaque litige a sa propre logique. Une analyse rapide permet d’identifier les options de résolution, d’évaluer les chances de succès et d’adapter la stratégie. L’objectif n’est pas toujours de plaider : il peut être de négocier dans une position solide.'],
      },
    ],
    takeaways: [
      'Conservez les pièces originales et les échanges dans un dossier chronologique.',
      'Mesurez vos écrits : ils peuvent être produits en justice.',
      'Vérifiez les délais dès la naissance du désaccord.',
    ],
  },
  {
    slug: 'divorce-mediation-ou-procedure',
    title: 'Divorce : médiation ou procédure judiciaire ?',
    category: 'Droit de la famille',
    date: '3 mars 2026',
    dateISO: '2026-03-03',
    readTime: '6 min',
    excerpt: 'Deux chemins, des objectifs différents. Comprendre ce qui distingue un accord négocié d’une décision de justice.',
    cover: '/images/hanen-cabinet.jpg',
    imageAlt: 'Maître Hanen Sayari travaillant sur un dossier au cabinet',
    sections: [
      {
        paragraphs: [
          'Lorsqu’un couple décide de se séparer, la première question est rarement juridique : elle concerne la manière de traverser cette période. La seconde consiste à décider comment organiser la séparation sur le plan juridique.',
        ],
      },
      {
        heading: 'La médiation : construire une solution commune',
        paragraphs: [
          'La médiation s’adresse aux situations où les deux parties souhaitent dialoguer. Elle permet d’aborder les questions pratiques dans un cadre structuré et confidentiel. L’accord trouvé peut conserver une dimension humaine forte.',
          'Elle n’est pas adaptée à toutes les situations. En cas de violences, de rapport de force manifeste ou de risque pour un enfant, d’autres voies doivent être envisagées.',
        ],
      },
      {
        heading: 'La procédure judiciaire : faire trancher un désaccord',
        paragraphs: [
          'Lorsque le dialogue est impossible, le juge intervient pour fixer les mesures nécessaires. La procédure peut traiter de la résidence des enfants, de la pension, du partage des intérêts patrimoniaux et des autres conséquences de la rupture.',
          'Le juge peut aussi homologuer un accord, lorsque que celui-ci préserve les intérêts de chacun. La voie judiciaire n’exclut donc pas la négociation : elle peut en être le cadre.',
        ],
      },
      {
        heading: 'Choisir en fonction de votre situation',
        paragraphs: [
          'Le choix dépend de plusieurs facteurs : le climat relationnel, la présence d’enfants, l’existence de biens communs et l’urgence de certaines mesures. Une stratégie progressive est souvent la plus efficace.',
          'Il est également important de penser au-delà du divorce : éducation des enfants, gestion des biens et rapports financiers entre les parties devront continuer à fonctionner après la décision.',
        ],
        quote: 'La meilleure solution est celle qui protège vos droits sans vous enfermer dans un conflit durable.',
      },
    ],
    takeaways: [
      'La médiation convient lorsque le dialogue et la sécurité sont réunis.',
      'La justice tranche les désaccords et peut homologuer un accord.',
      'Les mesures concernant les enfants doivent rester réalistes et stables.',
    ],
  },
  {
    slug: 'creer-son-entreprise-fondamentaux',
    title: 'Créer son entreprise : les fondamentaux juridiques',
    category: 'Droit des affaires',
    date: '14 février 2026',
    dateISO: '2026-02-14',
    readTime: '7 min',
    excerpt: 'Structure, statuts, associés : anticiper les décisions fondatrices pour construire une activité sur des bases solides.',
    cover: '/images/law-book.jpg',
    imageAlt: 'Livre de droit et documents de travail',
    sections: [
      {
        paragraphs: [
          'Créer une entreprise, c’est prendre une série de décisions qui structureront les années à venir. Certaines sont juridiques, d’autres économiques. Les deux dimensions sont liées et méritent d’être examinées ensemble.',
        ],
      },
      {
        heading: 'Choisir une forme adaptée',
        paragraphs: ['La forme juridique détermine l’organisation, les responsabilités et le régime fiscal. Il n’existe pas de modèle universel : la bonne structure dépend du projet, des associés et des risques envisagés.'],
        list: [
          'Nature et volume de l’activité.',
          'Nombre d’associés et répartition des rôles.',
          'Besoins de financement et gestion du risque.',
          'Projection de croissance et de transmission.',
        ],
      },
      {
        heading: 'Ce que les statuts doivent clarifier',
        paragraphs: [
          'Les statuts fixent les règles du jeu. Ils doivent être suffisamment précis pour éviter les ambiguïtés en cas de désaccord, mais assez souples pour accompagner le développement de l’entreprise.',
          'La répartition du capital, le fonctionnement des décisions, l’entrée et la sortie des associés sont des points clés. Un pacte d’associés peut compléter utilement les statuts sur les aspects confidentiels.',
        ],
      },
      {
        heading: 'Préparer la relation avec les tiers',
        paragraphs: [
          'L’activité se développera avec des clients, des fournisseurs, des prestataires et éventuellement des financeurs. Les conditions de vente, les contrats de prestation et les règles de propriété intellectuelle méritent une attention particulière dès le départ.',
          'Mieux vaut formaliser les engagements avant que les relations ne se tendent. Un socle contractuel bien pensé facilite la croissance et limite les mauvaises surprises.',
        ],
      },
    ],
    takeaways: [
      'La forme juridique doit être choisie en fonction du projet réel, pas dans l’urgence.',
      'Des statuts clairs et un pacte d’associés réduisent les risques de blocage.',
      'Contrats et protection de la propriété intellectuelle font partie du socle de départ.',
    ],
  },
];

export const defaultArticles = articles;
export const articleCategories = ['Tous', ...Array.from(new Set(articles.map(article => article.category)))];
