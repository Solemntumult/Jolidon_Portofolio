import type { Bilingual } from './profile';

export type ProjectCategory = 'all' | 'ai' | 'web' | 'telecom';

export interface Project {
  id: string;
  index: string;
  featured?: boolean;
  category: 'ai' | 'web' | 'telecom';
  categoryLabel: Bilingual;
  title: Bilingual;
  summary: Bilingual;
  problem: Bilingual;
  features: {
    fr: string[];
    en: string[];
  };
  stack: (string | Bilingual)[];
  githubUrl?: string;
  liveUrl?: string;
  privateNote?: Bilingual;
  motif:
    | 'agent'
    | 'energy'
    | 'guidance'
    | 'school'
    | 'doctoral'
    | 'ml'
    | 'biometrics'
    | 'transmission'
    | 'activities';
}

/**
 * Catalogue des projets documentés (CV et travaux académiques).
 */
export const PROJECTS: Project[] = [
  {
    id: 'dolibarr-ai',
    index: '01',
    featured: true,
    category: 'ai',
    categoryLabel: { fr: 'IA & Intégration ERP', en: 'AI & ERP Integration' },
    title: {
      fr: 'Agent IA pour Dolibarr',
      en: 'AI agent for Dolibarr',
    },
    summary: {
      fr: 'Interface d’orchestration en langage naturel exécutant des opérations métier dans l’ERP/CRM Dolibarr via son API REST.',
      en: 'Natural-language orchestration layer executing business operations inside the Dolibarr ERP/CRM through its REST API.',
    },
    problem: {
      fr: 'Réduire la friction d’accès aux opérations courantes de Dolibarr en traduisant des requêtes textuelles métier en appels API structurés et contrôlés.',
      en: 'Reduce operational friction in Dolibarr by translating plain-language business requests into structured, controlled REST API calls.',
    },
    features: {
      fr: [
        'Traduction d’intentions métier en appels structurés par OpenAI function-calling',
        'Exécution d’opérations directement via l’API REST de Dolibarr',
        'Architecture backend modulaire implémentée sous Python et Flask',
      ],
      en: [
        'Intent-to-action mapping via OpenAI function-calling',
        'Direct operation execution against the Dolibarr REST API',
        'Modular backend service implemented in Python and Flask',
      ],
    },
    stack: ['Python', 'Flask', 'OpenAI function-calling', 'Dolibarr REST API'],
    githubUrl: 'https://github.com/Solemntumult',
    motif: 'agent',
  },
  {
    id: 'e-doctorat-uac',
    index: '02',
    featured: true,
    category: 'web',
    categoryLabel: { fr: 'Portail institutionnel', en: 'Institutional portal' },
    title: {
      fr: 'E-Doctorat UAC',
      en: 'E-Doctorat UAC',
    },
    summary: {
      fr: 'Portail web de l’École Doctorale Sciences Exactes et Appliquées intégrant vitrine institutionnelle, dépôt de dossiers de thèse et console d’administration.',
      en: 'Web portal for the Doctoral School of Exact and Applied Sciences combining public information, thesis submission and administrative management.',
    },
    problem: {
      fr: 'Centraliser la diffusion de l’information académique et dématérialiser le processus de dépôt et de suivi des dossiers de thèse.',
      en: 'Centralize academic information and digitize thesis file submission and administrative review workflows.',
    },
    features: {
      fr: [
        'Interface institutionnelle structurée pour candidats et doctorants',
        'Parcours dédié au dépôt numérique des dossiers de thèse',
        'Espace d’administration intégré et déploiement en production',
      ],
      en: [
        'Structured institutional interface for applicants and PhD candidates',
        'Dedicated digital thesis submission workflow',
        'Integrated administration console deployed in production',
      ],
    },
    stack: ['Web', { fr: 'Portail & Administration', en: 'Portal & Admin' }],
    liveUrl: 'https://ed-sea.vercel.app/',
    motif: 'doctoral',
  },
  {
    id: 'm2j-orientation',
    index: '03',
    category: 'web',
    categoryLabel: { fr: 'Plateforme web', en: 'Web platform' },
    title: {
      fr: 'M2J Orientation',
      en: 'M2J Orientation',
    },
    summary: {
      fr: 'Plateforme web d’aide à l’orientation académique des candidats au baccalauréat au Bénin.',
      en: 'Online academic guidance platform assisting baccalaureate candidates in Benin.',
    },
    problem: {
      fr: 'Structurer l’information sur les filières afin d’accompagner les futurs bacheliers béninois dans leurs décisions d’orientation.',
      en: 'Structure program information to support Beninese high school graduates in making informed academic decisions.',
    },
    features: {
      fr: [
        'Interface web dédiée à la consultation et à l’aide à l’orientation',
        'Service accessible publiquement et hébergé sur PythonAnywhere',
        'Conception orientée clarté pour un usage étudiant',
      ],
      en: [
        'Web interface dedicated to academic program guidance',
        'Publicly accessible service hosted on PythonAnywhere',
        'Clarity-focused layout built for student usability',
      ],
    },
    stack: ['Web', 'PythonAnywhere'],
    liveUrl: 'https://m2jorientation.pythonanywhere.com',
    motif: 'guidance',
  },
  {
    id: 'iffen',
    index: '04',
    category: 'ai',
    categoryLabel: { fr: 'Web & IA', en: 'Web & AI' },
    title: {
      fr: 'iffen.fr',
      en: 'iffen.fr',
    },
    summary: {
      fr: 'Interface web d’exploitation d’un agent IA connecté à Dolibarr, développée pour un client du secteur des énergies renouvelables.',
      en: 'Web interface operating an AI agent connected to Dolibarr, developed for a renewable energy client.',
    },
    problem: {
      fr: 'Mettre à disposition des équipes métier une interface web fiable pour interagir au quotidien avec un agent IA relié à leur ERP Dolibarr.',
      en: 'Deliver a reliable web interface enabling business teams to interact daily with an AI agent connected to their Dolibarr ERP.',
    },
    features: {
      fr: [
        'Interface web conçue pour l’exploitation opérationnelle continue',
        'Interfaçage direct entre l’agent conversationnel et Dolibarr',
        'Livrable réalisé dans un contexte client (énergies renouvelables)',
      ],
      en: [
        'Web interface designed for ongoing operational use',
        'Direct bridge between the conversational agent and Dolibarr',
        'Delivered in a client engagement (renewable energy sector)',
      ],
    },
    stack: ['Web', { fr: 'Agent IA', en: 'AI Agent' }, 'Dolibarr'],
    privateNote: {
      fr: 'Déploiement client — accès restreint.',
      en: 'Client deployment — restricted access.',
    },
    motif: 'energy',
  },
  {
    id: 'diabetes-ml',
    index: '05',
    category: 'ai',
    categoryLabel: { fr: 'Machine Learning', en: 'Machine Learning' },
    title: {
      fr: 'Classification du diabète (ML)',
      en: 'Diabetes Classification (ML)',
    },
    summary: {
      fr: 'Modèle d’apprentissage supervisé exploitant 8 paramètres cliniques, entraîné et évalué sur un jeu de données Kaggle.',
      en: 'Supervised learning model leveraging 8 clinical parameters, trained and evaluated on a Kaggle dataset.',
    },
    problem: {
      fr: 'Évaluer l’apport d’une classification binaire supervisée sur un jeu de variables structurées pour l’aide au dépistage.',
      en: 'Assess supervised binary classification over structured input variables for screening support.',
    },
    features: {
      fr: [
        'Pipeline de classification reposant sur 8 variables explicatives',
        'Entraînement et validation sur un jeu de données Kaggle',
        'Mise en pratique des fondamentaux de l’apprentissage supervisé',
      ],
      en: [
        'Classification pipeline using 8 input features',
        'Training and validation on a Kaggle benchmark dataset',
        'Applied supervised learning methodology',
      ],
    },
    stack: ['Machine Learning', 'Kaggle'],
    githubUrl: 'https://github.com/Solemntumult',
    motif: 'ml',
  },
  {
    id: 'fingerprint-biometrics',
    index: '06',
    category: 'telecom',
    categoryLabel: { fr: 'Biométrie & Signal', en: 'Biometrics & Signal' },
    title: {
      fr: 'Reconnaissance d’empreintes digitales',
      en: 'Fingerprint Recognition System',
    },
    summary: {
      fr: 'Application desktop Java couplée à une chaîne de traitement d’image et d’extraction de minuties sous MATLAB.',
      en: 'Java desktop application coupled with an image processing and minutiae extraction pipeline in MATLAB.',
    },
    problem: {
      fr: 'Automatiser le prétraitement, la caractérisation par minuties et la comparaison d’empreintes digitales.',
      en: 'Automate preprocessing, minutiae characterization and biometric matching for fingerprint images.',
    },
    features: {
      fr: [
        'Interface graphique desktop développée en Java',
        'Filtrage d’image et extraction de minuties sous MATLAB',
        'Module de comparaison et d’appariement biométrique',
      ],
      en: [
        'Desktop graphical interface developed in Java',
        'Image filtering and minutiae extraction in MATLAB',
        'Biometric comparison and matching module',
      ],
    },
    stack: ['Java', 'MATLAB', { fr: 'Traitement d’image', en: 'Image Processing' }],
    githubUrl: 'https://github.com/Solemntumult',
    motif: 'biometrics',
  },
  {
    id: 'transmission-chains',
    index: '07',
    category: 'telecom',
    categoryLabel: { fr: 'Télécom & Optique', en: 'Telecom & Optics' },
    title: {
      fr: 'Modélisation de chaînes de transmission',
      en: 'Transmission Chain Modeling',
    },
    summary: {
      fr: 'Étude des modulations analogiques (AM/FM) et numériques (ASK, BPSK, QPSK, 8PSK) sur banc Emona Datex ; simulation de liaisons optiques et PON sous OptiSystem.',
      en: 'Analog (AM/FM) and digital (ASK, BPSK, QPSK, 8PSK) modulation lab work on Emona Datex; optical link and PON simulation in OptiSystem.',
    },
    problem: {
      fr: 'Vérifier expérimentalement et en simulation le comportement des schémas de modulation et des topologies optiques passives PON.',
      en: 'Validate modulation scheme behavior and passive optical network (PON) topologies through lab experiments and simulation.',
    },
    features: {
      fr: [
        'Mise en œuvre de modulations AM/FM et numériques (ASK, BPSK, QPSK, 8PSK) sous Emona Datex',
        'Simulation de chaînes de transmission optique sous OptiSystem',
        'Analyse d’architectures de réseaux optiques passifs (PON)',
      ],
      en: [
        'Implementation of AM/FM and digital modulations (ASK, BPSK, QPSK, 8PSK) on Emona Datex',
        'Optical transmission chain simulation in OptiSystem',
        'Analysis of passive optical network (PON) architectures',
      ],
    },
    stack: ['Emona Datex', 'OptiSystem', 'PON'],
    motif: 'transmission',
  },
  {
    id: 'better-choice',
    index: '08',
    category: 'web',
    categoryLabel: { fr: 'Plateforme web', en: 'Web platform' },
    title: {
      fr: 'Better Choice',
      en: 'Better Choice',
    },
    summary: {
      fr: 'Application web d’aide à l’orientation universitaire au Bénin bâtie sur Django et MySQL.',
      en: 'University guidance web application for students in Benin built with Django and MySQL.',
    },
    problem: {
      fr: 'Rendre lisibles et comparables les parcours universitaires afin d’éclairer le choix de filière des étudiants.',
      en: 'Make university tracks structured and comparable to support student program selection.',
    },
    features: {
      fr: [
        'Architecture web structurée autour du framework Django',
        'Modélisation relationnelle des filières sous MySQL',
        'Présentation orientée aide à la décision académique',
      ],
      en: [
        'Structured web architecture built with Django',
        'Relational data modeling of academic programs in MySQL',
        'Layout oriented toward academic decision support',
      ],
    },
    stack: ['Django', 'MySQL'],
    githubUrl: 'https://github.com/Solemntumult',
    motif: 'guidance',
  },
  {
    id: 'pigs',
    index: '09',
    category: 'web',
    categoryLabel: { fr: 'Système d’information', en: 'Information system' },
    title: {
      fr: 'PIGS',
      en: 'PIGS',
    },
    summary: {
      fr: 'Plateforme Intégrée de Gestion Scolaire centralisant les opérations administratives et pédagogiques.',
      en: 'Integrated school management platform centralizing administrative and academic operations.',
    },
    problem: {
      fr: 'Unifier et fiabiliser les données scolaires courantes au sein d’un outil unique structuré.',
      en: 'Unify and secure everyday school records inside a single structured information system.',
    },
    features: {
      fr: [
        'Backend modulaire développé sous Django',
        'Persistance relationnelle structurée avec MySQL',
        'Centralisation des données administratives et pédagogiques',
      ],
      en: [
        'Modular backend developed with Django',
        'Structured relational persistence with MySQL',
        'Centralization of administrative and academic records',
      ],
    },
    stack: ['Django', 'MySQL'],
    githubUrl: 'https://github.com/Solemntumult',
    motif: 'school',
  },
  {
    id: 'activity-platform',
    index: '10',
    category: 'web',
    categoryLabel: { fr: 'Application de suivi', en: 'Tracking application' },
    title: {
      fr: 'Plateforme de gestion des activités',
      en: 'Activity Management Platform',
    },
    summary: {
      fr: 'Application web dédiée à la planification et au suivi structuré d’activités.',
      en: 'Web application dedicated to structured activity planning and tracking.',
    },
    problem: {
      fr: 'Centraliser le suivi des activités courantes dans une interface unique pour assurer traçabilité et organisation.',
      en: 'Centralize ongoing activity tracking in a single interface to ensure organization and traceability.',
    },
    features: {
      fr: [
        'Suivi centralisé des activités en cours',
        'Interface de gestion structurée',
        'Conception adaptée à un usage opérationnel régulier',
      ],
      en: [
        'Centralized tracking of ongoing activities',
        'Structured management interface',
        'Designed for regular operational usage',
      ],
    },
    stack: ['Web', { fr: 'Suivi & Gestion', en: 'Tracking & Management' }],
    githubUrl: 'https://github.com/Solemntumult',
    motif: 'activities',
  },
];
