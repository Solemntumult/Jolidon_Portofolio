export type Lang = 'fr' | 'en';

export interface Bilingual {
  fr: string;
  en: string;
}

export const PROFILE = {
  name: 'Jolidon Lissanon',
  fullName: 'LISSANON Mahuton Jolidon Boniface',
  initials: 'JL',
  email: 'lissanonjomah@gmail.com',
  phone: '0151455745',
  phoneHref: 'tel:+2290151455745',
  githubUrl: 'https://github.com/Solemntumult',
  githubLabel: 'github.com/Solemntumult',
  linkedinUrl: 'https://www.linkedin.com/in/jolidon-lissanon-a0aa5631b',
  linkedinLabel: 'linkedin.com/in/jolidon-lissanon',
  cvUrl: '', // Déposer le PDF dans /public puis renseigner par ex. '/cv-jolidon-lissanon.pdf'
  location: {
    fr: 'Cotonou / Abomey-Calavi, Bénin',
    en: 'Cotonou / Abomey-Calavi, Benin',
  },
  institution: {
    fr: 'EPAC — Université d’Abomey-Calavi',
    en: 'EPAC — University of Abomey-Calavi',
  },
  nav: [
    { id: 'accueil', label: { fr: 'Accueil', en: 'Home' } },
    { id: 'apropos', label: { fr: 'Profil', en: 'Profile' } },
    { id: 'competences', label: { fr: 'Compétences', en: 'Skills' } },
    { id: 'projets', label: { fr: 'Projets', en: 'Projects' } },
    { id: 'parcours', label: { fr: 'Parcours', en: 'Background' } },
    { id: 'contact', label: { fr: 'Contact', en: 'Contact' } },
  ],
  hero: {
    status: {
      fr: 'Recherche de stage · Fin de formation (6 mois)',
      en: 'Seeking internship · Final-year engineering (6 months)',
    },
    role: {
      fr: 'Génie Informatique & Télécommunications · EPAC',
      en: 'Computer Engineering & Telecommunications · EPAC',
    },
    headline: {
      fr: ['Réseaux optiques,', 'génie logiciel', 'et IA appliquée.'],
      en: ['Optical networks,', 'software engineering', 'and applied AI.'],
    },
    accentLine: {
      fr: 'Concevoir, modéliser et déployer des systèmes fiables.',
      en: 'Designing, modeling and deploying reliable systems.',
    },
    description: {
      fr: 'Élève-ingénieur en 5ᵉ année à l’École Polytechnique d’Abomey-Calavi (Bénin). Travaux axés sur l’architecture et le diagnostic des réseaux optiques GPON/FTTH, le développement d’applications web et l’intégration d’agents IA sur des systèmes métier.',
      en: 'Final-year (5th year) engineering student at the Polytechnic School of Abomey-Calavi (Benin). Work focused on GPON/FTTH optical network architecture and diagnostics, web application engineering and AI agent integration into business systems.',
    },
    primaryCta: { fr: 'Consulter les projets', en: 'View projects' },
    secondaryCta: { fr: 'Prendre contact', en: 'Contact' },
    scrollCue: { fr: 'Suite', en: 'Scroll' },
    stats: [
      { label: { fr: 'Formation', en: 'Program' }, value: { fr: 'EPAC · 5ᵉ année', en: 'EPAC · 5th year' } },
      { label: { fr: 'Spécialité', en: 'Track' }, value: { fr: 'Télécom & Réseaux', en: 'Telecom & Networks' } },
      { label: { fr: 'Mémoire', en: 'Thesis' }, value: { fr: 'IA appliquée au GPON', en: 'AI for GPON fibre' } },
    ],
  },
  about: {
    index: '01',
    eyebrow: { fr: 'Profil d’ingénieur', en: 'Engineering profile' },
    title: {
      fr: 'De l’infrastructure optique à la couche logicielle.',
      en: 'From optical infrastructure to the software layer.',
    },
    paragraphs: {
      fr: [
        'Je suis LISSANON Mahuton Jolidon Boniface, élève-ingénieur en 5ᵉ année de Génie Informatique et Télécommunications à l’EPAC, option Télécom et Réseaux de Télécommunication.',
        'Ma formation et mes stages me permettent d’intervenir sur deux plans complémentaires : la couche physique des télécommunications (dimensionnement PON, simulation sous OptiSystem, épissurage par fusion, réflectométrie OTDR et détection VFL) et l’ingénierie logicielle (applications web, API REST, bases de données relationnelles et agents IA connectés à l’ERP Dolibarr).',
        'Méthodique et orienté résolution de problèmes, je recherche un stage de fin de formation de 6 mois au sein d’une équipe technique en télécommunications, réseaux, développement logiciel ou intelligence artificielle.',
      ],
      en: [
        'I am LISSANON Mahuton Jolidon Boniface, a 5th-year Computer Engineering and Telecommunications student at EPAC, specializing in Telecom and Telecommunication Networks.',
        'My coursework and internships span two complementary layers: telecommunications physical infrastructure (PON dimensioning, OptiSystem simulation, fusion splicing, OTDR reflectometry and VFL fault detection) and software engineering (web applications, REST APIs, relational databases and AI agents integrated with Dolibarr ERP).',
        'Methodical and problem-driven, I am seeking a 6-month end-of-studies internship with an engineering team in telecommunications, networking, software development or applied AI.',
      ],
    },
    pillars: [
      {
        title: { fr: 'Ingénierie optique', en: 'Optical engineering' },
        text: {
          fr: 'Dimensionnement APON/BPON/GPON, simulation OptiSystem, banc Emona Datex, fusion et métrologie OTDR / VFL.',
          en: 'APON/BPON/GPON dimensioning, OptiSystem simulation, Emona Datex lab work, splicing and OTDR / VFL metrology.',
        },
      },
      {
        title: { fr: 'Développement systèmes & web', en: 'Software & web systems' },
        text: {
          fr: 'Conception d’applications et d’API REST avec Python, Django, Flask, React, Java, PHP et SQL / MySQL.',
          en: 'Applications and REST APIs built with Python, Django, Flask, React, Java, PHP and SQL / MySQL.',
        },
      },
      {
        title: { fr: 'IA & traitement du signal', en: 'AI & signal processing' },
        text: {
          fr: 'Orchestration d’agents IA (function-calling), classification supervisée et diagnostic de pannes GPON.',
          en: 'AI agent orchestration (function-calling), supervised classification and GPON fault diagnostics.',
        },
      },
    ],
    opticalCard: {
      title: { fr: 'Chaîne optique · Architecture GPON / FTTH', en: 'Optical chain · GPON / FTTH Architecture' },
      note: {
        fr: 'Travaux pratiques et simulations conduits au laboratoire de l’EPAC.',
        en: 'Laboratory work and simulations conducted at EPAC.',
      },
      stages: [
        {
          id: 'design',
          label: { fr: 'Dimensionnement', en: 'Dimensioning' },
          code: 'APON · BPON · GPON',
          detail: {
            fr: 'Planification de topologie optique, sélection et bilan quantitatif des équipements, couverture de zone et respect des budgets de débit selon les normes PON (APON, BPON, GPON).',
            en: 'Optical topology planning, equipment selection and sizing, coverage analysis and throughput compliance under PON standards (APON, BPON, GPON).',
          },
        },
        {
          id: 'simulation',
          label: { fr: 'Simulation', en: 'Simulation' },
          code: 'OPTISYSTEM',
          detail: {
            fr: 'Modélisation de réseaux FTTH/GPON et de chaînes de transmission optique sous OptiSystem pour analyser l’atténuation et le comportement de la liaison.',
            en: 'Modeling of FTTH/GPON networks and optical transmission chains in OptiSystem to analyze attenuation and link behavior.',
          },
        },
        {
          id: 'splicing',
          label: { fr: 'Raccordement', en: 'Splicing' },
          code: 'FUSION',
          detail: {
            fr: 'Préparation de fibre (dénudage, clivage), épissurage par fusion, puis contrôle et évaluation des pertes d’insertion au niveau de chaque soudure.',
            en: 'Fibre preparation (stripping, cleaving), fusion splicing and measurement of insertion losses across each joint.',
          },
        },
        {
          id: 'diagnostics',
          label: { fr: 'Métrologie', en: 'Diagnostics' },
          code: 'OTDR · VFL',
          detail: {
            fr: 'Bilan de liaison au wattmètre optique, localisation d’événements par réflectométrie OTDR, repérage de fuites au VFL et contrôle d’état des connecteurs au microscope.',
            en: 'Optical power meter link budgets, event localization via OTDR reflectometry, leak tracing with VFL and connector face inspection by microscope.',
          },
        },
      ],
    },
  },
  timeline: {
    index: '04',
    eyebrow: { fr: 'Parcours & certifications', en: 'Background & certifications' },
    title: { fr: 'Formation, stages et qualifications.', en: 'Education, internships and credentials.' },
    subtitle: {
      fr: 'Progression académique en télécommunications, expériences en entreprise et certifications techniques vérifiables.',
      en: 'Academic progression in telecommunications, industry internships and verifiable technical credentials.',
    },
    items: [
      {
        id: 'ict',
        tag: { fr: 'Expérience · Stage', en: 'Experience · Internship' },
        title: { fr: 'Stagiaire ingénieur — ICT Consulting', en: 'Engineering intern — ICT Consulting' },
        org: { fr: 'Développement IA & Web', en: 'AI & Web Development' },
        description: {
          fr: 'Conception et intégration d’un agent IA interfacé avec l’API REST de l’ERP/CRM Dolibarr, et développement d’un portail web opérationnel.',
          en: 'Design and integration of an AI agent interfaced with the Dolibarr ERP/CRM REST API, alongside development of an operational web portal.',
        },
      },
      {
        id: 'hgtech',
        tag: { fr: 'Stage académique', en: 'Academic internship' },
        title: { fr: 'Stagiaire académique — HGTECH & Sarl', en: 'Academic intern — HGTECH & Sarl' },
        org: { fr: '06 août 2025 – 05 septembre 2025 · 1 mois', en: 'August 6, 2025 – September 5, 2025 · 1 month' },
        description: {
          fr: 'Conception et réalisation de solutions web et mobiles répondant aux besoins opérationnels des PME.',
          en: 'Design and implementation of web and mobile solutions tailored to the operational needs of SMEs.',
        },
      },
      {
        id: 'epac',
        tag: { fr: 'Cycle Ingénieur', en: 'Engineering degree' },
        title: { fr: 'Élève-ingénieur, 5ᵉ année — EPAC', en: 'Engineering student, 5th year — EPAC' },
        org: { fr: 'Université d’Abomey-Calavi, Bénin', en: 'University of Abomey-Calavi, Benin' },
        description: {
          fr: 'Génie Informatique et Télécommunications, option Télécom et Réseaux de Télécommunication.',
          en: 'Computer Engineering and Telecommunications, Telecom and Telecommunication Networks track.',
        },
      },
      {
        id: 'thesis',
        tag: { fr: 'Mémoire de fin de formation', en: 'Final-year thesis' },
        title: {
          fr: 'Détection et diagnostic de pannes GPON par IA',
          en: 'AI-based fault detection and diagnosis in GPON networks',
        },
        org: { fr: 'Recherche appliquée · Afrique de l’Ouest', en: 'Applied research · West Africa' },
        description: {
          fr: 'Étude de méthodes d’intelligence artificielle appliquées à la détection et au diagnostic de pannes sur les réseaux d’accès fibre optique GPON en Afrique de l’Ouest.',
          en: 'Investigation of artificial intelligence methods applied to fault detection and diagnosis on GPON optical access networks in West Africa.',
        },
      },
      {
        id: 'bac',
        tag: { fr: 'Diplôme', en: 'Diploma' },
        title: {
          fr: 'Baccalauréat Série C — Mention Bien (2022)',
          en: 'Scientific Baccalaureate (Series C) — Honors (2022)',
        },
        org: { fr: 'Collège Catholique Père Aupiais (CCPA)', en: 'Collège Catholique Père Aupiais (CCPA)' },
        description: {
          fr: 'Socle scientifique en mathématiques et sciences physiques.',
          en: 'Scientific foundation in mathematics and physics.',
        },
      },
    ],
    certificationsTitle: { fr: 'Certifications', en: 'Certifications' },
    certificationsNote: {
      fr: 'Attestations délivrées par MathWorks, disponibles sur demande.',
      en: 'Certificates issued by MathWorks, available upon request.',
    },
    certifications: [
      {
        name: 'MATLAB Onramp',
        issuer: 'MathWorks Training Services',
        date: { fr: '1ᵉʳ février 2026 · 100 %', en: 'February 1, 2026 · 100%' },
      },
      {
        name: 'Simulink Onramp',
        issuer: 'MathWorks Training Services',
        date: { fr: '2 février 2026 · 100 %', en: 'February 2, 2026 · 100%' },
      },
    ],
    languagesTitle: { fr: 'Langues', en: 'Languages' },
    languages: [
      { name: { fr: 'Français', en: 'French' }, level: { fr: 'Avancé', en: 'Advanced' } },
      { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'Intermédiaire', en: 'Intermediate' } },
      { name: { fr: 'Fon', en: 'Fon' }, level: { fr: 'Langue maternelle', en: 'Native' } },
    ],
  },
  interests: {
    index: '05',
    eyebrow: { fr: 'Veille technique', en: 'Technical watch' },
    title: { fr: 'Domaines d’approfondissement.', en: 'Areas of ongoing study.' },
    subtitle: {
      fr: 'Axes techniques suivis à travers ma recherche de mémoire, mes projets personnels et ma veille scientifique.',
      en: 'Technical areas pursued through thesis research, independent projects and ongoing study.',
    },
    items: [
      {
        id: 'genai',
        icon: 'cpu',
        title: { fr: 'Agents IA & intégration système', en: 'AI agents & systems integration' },
        text: {
          fr: 'Orchestration d’appels de fonctions, fiabilisation des sorties et connexion à des API métier.',
          en: 'Function-calling orchestration, output reliability and integration with business APIs.',
        },
      },
      {
        id: 'ml',
        icon: 'brain',
        title: { fr: 'Apprentissage automatique', en: 'Machine Learning' },
        text: {
          fr: 'Classification supervisée, exploitation de jeux de données techniques et diagnostic assisté.',
          en: 'Supervised classification, structured technical datasets and assisted diagnostics.',
        },
      },
      {
        id: 'arch',
        icon: 'layers',
        title: { fr: 'Architecture logicielle', en: 'Software architecture' },
        text: {
          fr: 'Conception modulaire d’API, structuration de bases relationnelles et maintenabilité.',
          en: 'Modular API design, relational database structuring and maintainability.',
        },
      },
      {
        id: 'pon',
        icon: 'activity',
        title: { fr: 'Réseaux d’accès optiques', en: 'Optical access networks' },
        text: {
          fr: 'Évolution des normes PON (APON, BPON, GPON, FTTH) et automatisation de l’analyse OTDR.',
          en: 'PON standards (APON, BPON, GPON, FTTH) and automated OTDR trace analysis.',
        },
      },
      {
        id: 'gamedev',
        icon: 'code',
        title: { fr: 'Systèmes interactifs & temps réel', en: 'Interactive & real-time systems' },
        text: {
          fr: 'Développement logiciel appliqué à la logique de jeu et aux boucles temps réel sur projet personnel.',
          en: 'Software engineering applied to game logic and real-time loops in a personal project.',
        },
      },
      {
        id: 'science',
        icon: 'compass',
        title: { fr: 'Recherche appliquée', en: 'Applied research' },
        text: {
          fr: 'Adaptation des outils d’ingénierie et de diagnostic aux contraintes d’infrastructure en Afrique de l’Ouest.',
          en: 'Adapting engineering and diagnostic tooling to West African infrastructure constraints.',
        },
      },
    ],
  },
  contact: {
    index: '06',
    eyebrow: { fr: 'Contact', en: 'Contact' },
    title: {
      fr: 'Disponible pour un stage d’ingénieur',
      en: 'Available for an engineering internship',
    },
    accent: { fr: 'de 6 mois.', en: '(6 months).' },
    subtitle: {
      fr: 'Ouvert aux échanges concernant des opportunités en télécommunications, fibre optique, développement logiciel ou IA appliquée, ainsi qu’aux collaborations techniques.',
      en: 'Open to discussions regarding opportunities in telecommunications, optical fibre, software engineering or applied AI, as well as technical collaborations.',
    },
    copyEmail: { fr: 'Copier', en: 'Copy' },
    copied: { fr: 'Copié', en: 'Copied' },
    cvNote: {
      fr: 'Curriculum vitæ et attestations disponibles sur demande par courriel.',
      en: 'CV and certificates available upon email request.',
    },
    form: {
      title: { fr: 'Rédiger un message', en: 'Send a message' },
      note: {
        fr: 'Ouvre un brouillon pré-rempli dans votre client de messagerie.',
        en: 'Opens a pre-filled draft in your email client.',
      },
      nameLabel: { fr: 'Nom / Organisation', en: 'Name / Organization' },
      namePlaceholder: { fr: 'Votre nom ou entreprise', en: 'Your name or company' },
      subjectLabel: { fr: 'Objet', en: 'Subject' },
      subjectPlaceholder: { fr: 'Stage — Télécom / Logiciel', en: 'Internship — Telecom / Software' },
      messageLabel: { fr: 'Message', en: 'Message' },
      messagePlaceholder: { fr: 'Précisez brièvement le poste, l’équipe ou le sujet...', en: 'Briefly describe the role, team or topic...' },
      submit: { fr: 'Préparer le courriel', en: 'Compose email' },
    },
  },
  footer: {
    text: {
      fr: 'LISSANON Mahuton Jolidon Boniface — EPAC, Université d’Abomey-Calavi, Bénin.',
      en: 'LISSANON Mahuton Jolidon Boniface — EPAC, University of Abomey-Calavi, Benin.',
    },
    top: { fr: 'Haut de page', en: 'Back to top' },
  },
} as const;
