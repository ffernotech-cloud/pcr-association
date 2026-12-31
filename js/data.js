/* ==========================================================================
   Données centralisées du site PCR
   Modifiez ce fichier pour mettre à jour les domaines, actualités,
   coordonnées et niveaux d'organisation sans toucher au code HTML.
   ========================================================================== */

window.PCR_DATA = {
  contact: {
    adresse: 'Bangui, 2e arrondissement, quartier Sapéké, à 400 m du pont Langbassi',
    telephone: '', // À renseigner ex. '+236 7X XX XX XX'
    email: '',     // À renseigner ex. 'contact@pcr-centrafrique.org'
    formEndpoint: '' // Optionnel : URL Formspree / Getform pour l'envoi direct
  },

  domaines: [
    {
      id: 'education',
      num: '01',
      titre: 'Éducation',
      categorie: 'social',
      categorieLabel: 'Social & Citoyenneté',
      image: 'images/domaine-education.jpg',
      alt: 'Soutien scolaire et accompagnement éducatif des jeunes à Bangui',
      resume: 'Promouvoir l’éducation des enfants et des jeunes.',
      description: 'L’accès à une éducation de qualité est le socle de l’émancipation citoyenne. PCR encourage la scolarisation, l’entraide scolaire et le mentorat des jeunes au sein des quartiers.',
      actions: [
        'Sensibilisation des familles à l’importance de la scolarisation des filles et des garçons',
        'Séances de soutien scolaire et d’entraide communautaire',
        'Orientation et accompagnement des jeunes vers les parcours d’études et de formation'
      ]
    },
    {
      id: 'sante',
      num: '02',
      titre: 'Santé',
      categorie: 'social',
      categorieLabel: 'Social & Citoyenneté',
      image: 'images/domaine-sante.jpg',
      alt: 'Session de sensibilisation à la santé communautaire sous les arbres',
      resume: 'Sensibiliser et promouvoir la santé des familles.',
      description: 'Une communauté forte repose sur des familles informées et en bonne santé. PCR mène des campagnes de prévention de proximité en lien avec les acteurs locaux.',
      actions: [
        'Causeries éducatives sur l’hygiène, la prévention et la santé maternelle et infantile',
        'Relais d’information communautaire dans les quartiers et antennes locales',
        'Mobilisation solidaire autour des initiatives locales de salubrité'
      ]
    },
    {
      id: 'civisme',
      num: '03',
      titre: 'Civisme et éducation civique',
      categorie: 'social',
      categorieLabel: 'Social & Citoyenneté',
      image: 'images/domaine-civisme.jpg',
      alt: 'Atelier de formation et de dialogue civique entre jeunes citoyens',
      resume: 'Former des citoyens conscients de leurs droits et devoirs.',
      description: 'La prise de conscience citoyenne passe par la connaissance des droits fondamentaux, du respect du bien commun et de la participation pacifique à la vie de la cité.',
      actions: [
        'Ateliers d’éducation civique et de culture démocratique pour la jeunesse',
        'Promotion du respect de la loi, des institutions et des biens publics',
        'Espaces de dialogue citoyen apaisé dans les cellules de quartier'
      ]
    },
    {
      id: 'culture',
      num: '04',
      titre: 'Culture et vivre-ensemble',
      categorie: 'social',
      categorieLabel: 'Social & Citoyenneté',
      image: 'images/domaine-culture.jpg',
      alt: 'Rassemblement culturel communautaire favorisant la cohésion sociale',
      resume: 'Renforcer la cohésion sociale et la solidarité.',
      description: 'La richesse culturelle et le dialogue intergénérationnel cimentent la paix sociale. PCR valorise les initiatives qui rapprochent les communautés et consolident le vivre-ensemble.',
      actions: [
        'Rencontres culturelles, musicales et citoyennes ouvertes à toutes les générations',
        'Initiatives de médiation communautaire et de réconciliation locale',
        'Actions de solidarité de proximité au profit des ménages vulnérables'
      ]
    },
    {
      id: 'agriculture',
      num: '05',
      titre: 'Agriculture, maraîchage et pisciculture',
      categorie: 'economie',
      categorieLabel: 'Économie & Emploi',
      image: 'images/domaine-agriculture.jpg',
      alt: 'Coopérative de maraîchage et bassin de pisciculture en zone tropicale',
      resume: 'Soutenir les activités agricoles génératrices de revenus.',
      description: 'Le développement local s’appuie sur la souveraineté alimentaire et l’initiative collective. PCR encourage le maraîchage urbain et périurbain ainsi que la pisciculture artisanale.',
      actions: [
        'Appui à l’organisation de groupements de maraîchage et de pisciculture',
        'Partage de bonnes pratiques culturales respectueuses des sols et de l’eau',
        'Valorisation des circuits locaux pour générer des revenus durables'
      ]
    },
    {
      id: 'formation',
      num: '06',
      titre: 'Formation et insertion',
      categorie: 'economie',
      categorieLabel: 'Économie & Emploi',
      image: 'images/domaine-formation.jpg',
      alt: 'Atelier de formation professionnelle pour l’insertion des jeunes',
      resume: 'Accompagner l’insertion socioprofessionnelle des jeunes.',
      description: 'L’autonomisation de la jeunesse exige des compétences pratiques adaptées aux réalités locales. PCR soutient l’apprentissage de métiers et l’accompagnement vers l’emploi.',
      actions: [
        'Ateliers d’initiation aux métiers manuels, techniques et numériques',
        'Mentorat et préparation des jeunes à l’insertion professionnelle',
        'Mise en réseau avec les artisans, formateurs et partenaires locaux'
      ]
    },
    {
      id: 'entreprenariat',
      num: '07',
      titre: 'Entreprenariat et AGR',
      categorie: 'economie',
      categorieLabel: 'Économie & Emploi',
      image: 'images/domaine-entreprenariat.jpg',
      alt: 'Jeunes entrepreneurs travaillant ensemble sur un projet coopératif local',
      resume: 'Promouvoir l’autonomisation par l’entreprenariat.',
      description: 'Les activités génératrices de revenus (AGR) permettent aux jeunes et aux femmes de bâtir une autonomie durable tout en dynamisant l’économie des quartiers.',
      actions: [
        'Sensibilisation à la gestion simplifiée, à l’épargne et à l’esprit d’entreprise',
        'Accompagnement de micro-projets collectifs et coopératives locales',
        'Valorisation des savoir-faire et produits locaux'
      ]
    },
    {
      id: 'environnement',
      num: '08',
      titre: 'Environnement',
      categorie: 'environnement',
      categorieLabel: 'Environnement & Paix',
      image: 'images/domaine-environnement.jpg',
      alt: 'Jeunes plantant ensemble un jeune arbre pour protéger l’environnement',
      resume: 'Sensibiliser au changement climatique et à sa protection.',
      description: 'Protéger l’environnement, c’est préserver l’avenir des générations futures. PCR mobilise les citoyens autour du reboisement, de la salubrité et de l’adaptation au climat.',
      actions: [
        'Campagnes citoyennes de plantation d’arbres et de préservation des espaces verts',
        'Sensibilisation aux enjeux climatiques et à la gestion responsable des déchets',
        'Actions d’assainissement communautaire dans les quartiers'
      ]
    },
    {
      id: 'veille',
      num: '09',
      titre: 'Veille citoyenne et armes',
      categorie: 'environnement',
      categorieLabel: 'Environnement & Paix',
      image: 'images/domaine-veille-citoyenne.jpg',
      alt: 'Forum de dialogue citoyen pacifique sur la gouvernance locale',
      resume: 'Dénoncer la mauvaise gouvernance sans violence ; lutter contre la prolifération des armes.',
      description: 'Fidèle à son engagement non-violent, PCR exerce une veille citoyenne constructive en faveur de la bonne gouvernance, de la transparence et de la paix durable.',
      actions: [
        'Plaidoyer citoyen pacifique pour la redevabilité et l’intérêt général',
        'Sensibilisation des jeunes contre la violence et la prolifération des armes',
        'Forums d’écoute et d’alerte citoyenne au service de la cohésion'
      ]
    }
  ],

  actualites: [
    {
      id: 'actu-agriculture',
      featured: true,
      categorie: 'Activités',
      tagLabel: 'Activité · Axe 05',
      dateLabel: 'Publication éditoriale',
      titre: 'Maraîchage et pisciculture : un levier concret d’autonomie locale',
      resume: 'Découvrez comment l’organisation de groupements agricoles et piscicoles accompagne la souveraineté alimentaire et la création de revenus durables.',
      image: 'images/domaine-agriculture.jpg',
      alt: 'Jeunes cultivateurs arrosant un potager près d’un étang piscicole',
      corps: [
        'Dans le cadre de son cinquième domaine d’action, l’association Prise de conscience et Révolution (PCR) met l’accent sur le développement d’activités agricoles, maraîchères et piscicoles génératrices de revenus.',
        'L’objectif est de favoriser l’organisation collective autour de parcelles vivrières et de bassins adaptés aux réalités locales, afin d’offrir aux jeunes et aux familles des débouchés durables.',
        'Cette fiche éditoriale est prête à être enrichie avec vos prochains comptes rendus de terrain, dates et témoignages directement dans le fichier js/data.js.'
      ]
    },
    {
      id: 'actu-education',
      categorie: 'Activités',
      tagLabel: 'Activité · Axe 01',
      dateLabel: 'Publication éditoriale',
      titre: 'Soutien à l’éducation : mobiliser les quartiers autour des jeunes',
      resume: 'L’accompagnement scolaire et le mentorat citoyen renforcent les chances de réussite des enfants et des adolescents.',
      image: 'images/domaine-education.jpg',
      alt: 'Jeune formateur accompagnant des élèves autour d’une table',
      corps: [
        'L’éducation figure au premier rang des priorités statutaires de PCR. L’association encourage la mobilisation des parents, des éducateurs et des bénévoles autour de la réussite scolaire.',
        'À travers les cellules de quartier, des espaces d’entraide et de sensibilisation permettent d’accompagner les élèves dans la durée.',
        'Remplacez ce texte dans js/data.js par le compte rendu de votre prochaine action éducative.'
      ]
    },
    {
      id: 'actu-sante',
      categorie: 'Activités',
      tagLabel: 'Activité · Axe 02',
      dateLabel: 'Publication éditoriale',
      titre: 'Santé communautaire : la prévention au cœur des familles',
      resume: 'Informer avec clarté sur l’hygiène, la prévention et la salubrité permet de protéger durablement l’ensemble du quartier.',
      image: 'images/domaine-sante.jpg',
      alt: 'Causerie de sensibilisation à la santé communautaire avec des familles',
      corps: [
        'PCR considère la sensibilisation sanitaire de proximité comme un pilier du bien-être collectif. Les échanges ouverts permettent de diffuser des réflexes simples et utiles.',
        'En lien avec les initiatives locales, les bénévoles relaient les messages de prévention auprès des ménages.',
        'Cette actualité peut être complétée par vos dates de campagne et vos partenaires santé dans js/data.js.'
      ]
    },
    {
      id: 'actu-civisme',
      categorie: 'Communiqués',
      tagLabel: 'Communiqué · Axe 03',
      dateLabel: 'Note d’orientation',
      titre: 'Éducation civique et engagement non-violent de la jeunesse',
      resume: 'Rappel des principes apolitiques et non-violents qui guident l’action citoyenne de PCR à Bangui et sur l’ensemble du territoire.',
      image: 'images/domaine-civisme.jpg',
      alt: 'Jeunes réunis en cercle lors d’un atelier d’éducation civique',
      corps: [
        'Association citoyenne et apolitique, PCR fonde son action sur la prise de conscience citoyenne, le respect de la dignité humaine et la non-violence.',
        'Chaque membre s’engage à promouvoir la cohésion sociale, le respect des biens publics et la résolution pacifique des différends.',
        'Publiez ici vos communiqués officiels signés du Bureau de la Fondation ou de la Coordination Nationale.'
      ]
    },
    {
      id: 'actu-environnement',
      categorie: 'Activités',
      tagLabel: 'Activité · Axe 08',
      dateLabel: 'Publication éditoriale',
      titre: 'Reboisement et pépinières citoyennes face au changement climatique',
      resume: 'Planter et entretenir des jeunes pousses mobilise concrètement la jeunesse en faveur d’un cadre de vie sain et résilient.',
      image: 'images/domaine-environnement-atelier.jpg',
      alt: 'Bénévoles transplantant de jeunes plants en pépinière communautaire',
      corps: [
        'La protection de l’environnement passe par des gestes concrets et collectifs : préparation de pépinières, plantation d’arbres et sensibilisation des riverains.',
        'Les antennes et cellules de quartier constituent le maillon idéal pour assurer le suivi durable de chaque arbre planté.',
        'Complétez cette page avec le bilan de vos journées de reboisement dans js/data.js.'
      ]
    },
    {
      id: 'actu-formation',
      categorie: 'Rapports',
      tagLabel: 'Rapport · Axe 06',
      dateLabel: 'Cadre de suivi',
      titre: 'Insertion socioprofessionnelle : priorités pour la jeunesse',
      resume: 'Panorama des axes de formation pratique, de mentorat et d’accompagnement vers les activités génératrices de revenus.',
      image: 'images/domaine-formation.jpg',
      alt: 'Atelier de couture et d’initiation numérique pour les jeunes',
      corps: [
        'Pour répondre aux défis d’emploi des jeunes, PCR articule formation pratique (artisanat, couture, numérique) et accompagnement entrepreneurial.',
        'Les rapports périodiques permettent de suivre les besoins identifiés dans les quartiers et de mobiliser les partenaires techniques.',
        'Intégrez ici vos rapports annuels ou comptes rendus d’ateliers.'
      ]
    },
    {
      id: 'actu-entreprenariat',
      categorie: 'Rapports',
      tagLabel: 'Rapport · Axe 07',
      dateLabel: 'Cadre de suivi',
      titre: 'Entreprenariat local et initiatives coopératives des jeunes et des femmes',
      resume: 'Encourager la mutualisation des compétences, la gestion rigoureuse et la valorisation des produits locaux.',
      image: 'images/domaine-entreprenariat.jpg',
      alt: 'Jeunes entrepreneurs échangeant autour de produits locaux',
      corps: [
        'L’entreprenariat collectif renforce la résilience économique des ménages et stimule l’initiative au niveau local.',
        'PCR promeut une approche inclusive respectueuse de la dignité humaine et de l’égalité de genre, en cohérence avec les Objectifs de Développement Durable (ODD).',
        'Modifiez cette fiche dans js/data.js pour publier vos bilans de projets.'
      ]
    }
  ],

  organigramme: [
    {
      id: 'fondation',
      titre: 'Bureau de la Fondation',
      badge: 'Niveau 1 · Orientation stratégique',
      description: 'Organe garant de la vision originelle, de l’éthique et des statuts de l’association Prise de conscience et Révolution.',
      missions: [
        'Veiller au respect des valeurs : Solidarité – Travail – Progrès',
        'Définir les grandes orientations stratégiques et statutaires',
        'Assurer la pérennité morale et institutionnelle de PCR'
      ],
      width: '100%'
    },
    {
      id: 'nationale',
      titre: 'Coordination Nationale',
      badge: 'Niveau 2 · Pilotage exécutif',
      description: 'Instance chargée de la mise en œuvre quotidienne du programme d’actions et de la coordination de l’ensemble des structures territoriales.',
      missions: [
        'Coordonner les projets nationaux et les partenariats techniques',
        'Assurer la gestion administrative, financière et juridique',
        'Piloter la communication officielle et la veille citoyenne'
      ],
      width: '92%'
    },
    {
      id: 'regionales',
      titre: 'Coordinations régionales',
      badge: 'Niveau 3 · Relais régional',
      description: 'Relais intermédiaires assurant l’harmonisation des activités entre la Coordination Nationale et les différentes préfectures.',
      missions: [
        'Accompagner et évaluer les coordinations préfectorales',
        'Favoriser le partage d’expériences entre zones voisines',
        'Remonter les besoins prioritaires des populations locales'
      ],
      width: '84%'
    },
    {
      id: 'prefectorales',
      titre: 'Coordinations préfectorales',
      badge: 'Niveau 4 · Ancrage préfectoral',
      description: 'Structures de pilotage à l’échelle de chaque préfecture pour adapter les neuf domaines d’action aux réalités du terrain.',
      missions: [
        'Organiser les campagnes de sensibilisation et forums citoyens',
        'Encadrer les antennes locales et suivre les projets locaux',
        'Représenter PCR auprès des acteurs communautaires de la préfecture'
      ],
      width: '76%'
    },
    {
      id: 'antennes',
      titre: 'Antennes',
      badge: 'Niveau 5 · Proximité locale',
      description: 'Points d’appui opérationnels rapprochant l’association des communes, arrondissements et localités.',
      missions: [
        'Animer la vie associative au niveau local',
        'Coordonner le travail des cellules de quartier rattachées',
        'Recueillir les candidatures d’adhésion et orienter les bénévoles'
      ],
      width: '68%'
    },
    {
      id: 'cellules',
      titre: 'Cellules de quartier',
      badge: 'Niveau 6 · Action de terrain',
      description: 'Cœur vivant de PCR au contact direct des citoyens : lieu d’écoute, de solidarité et de réalisation concrète des actions.',
      missions: [
        'Mobiliser les jeunes et les habitants pour les actions de terrain',
        'Relayer les campagnes d’éducation, de santé, d’environnement et de civisme',
        'Faire vivre au quotidien le slogan « Ensemble : nous vaincrons »'
      ],
      width: '60%'
    }
  ]
};
