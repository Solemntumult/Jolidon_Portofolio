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
  stack: string[];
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
 * Catalogue unifié des projets réellement documentés (CV PDF + fichier HTML).
 * Facilement extensible : il suffit d'ajouter une entrée à ce tableau.
 */
export const PROJECTS: Project[] = [
  {
    id: 'dolibarr-ai',
    index: '01',
    featured: true,
    category: 'ai',
    categoryLabel: { fr: 'IA & ERP', en: 'AI & ERP' },
    title: {
      fr: 'Agent IA pour Dolibarr',
      en: 'AI agent for Dolibarr',
    },
    summary: {
      fr: 'Un agent conversationnel qui exécute des actions dans l’ERP/CRM Dolibarr à partir de requêtes en langage naturel.',
      en: 'A conversational agent that performs actions in the Dolibarr ERP/CRM from natural language requests.',
    },
    problem: {
      fr: 'Simplifier l’accès aux opérations courantes de l’ERP/CRM Dolibarr sans obliger l’utilisateur à naviguer dans plusieurs écrans techniques.',
      en: 'Simplify everyday operations inside the Dolibarr ERP/CRM without requiring users to navigate multiple technical screens.',
    },
    features: {
      fr: [
        'Compréhension des requêtes métier en langage naturel via OpenAI function-calling',
        'Exécution structurée d’actions via l’API REST de Dolibarr',
        'Backend léger et modulaire conçu avec Python et Flask',
      ],
      en: [
        'Natural language business query understanding via OpenAI function-calling',
        'Structured action execution through the Dolibarr REST API',
        'Lightweight, modular backend built with Python and Flask',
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
      fr: 'Portail de l’École Doctorale Sciences Exactes et Appliquées : vitrine, dépôt des dossiers de thèse et espace d’administration.',
      en: 'Portal of the Doctoral School of Exact and Applied Sciences: showcase site, thesis file submission and administration area.',
    },
    problem: {
      fr: 'Centraliser l’information académique et numériser le dépôt des dossiers de thèse au sein de l’École Doctorale.',
      en: 'Centralize academic information and digitize thesis file submissions for the Doctoral School.',
    },
    features: {
      fr: [
        'Site vitrine clair pour les candidats et doctorants',
        'Parcours dédié au dépôt des dossiers de thèse',
        'Espace d’administration intégré et application déployée en ligne',
      ],
      en: [
        'Clear showcase site for applicants and doctoral candidates',
        'Dedicated thesis file submission workflow',
        'Integrated administration area deployed live online',
      ],
    },
    stack: ['Web', 'Portail & Admin'],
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
      fr: 'Site web d’aide à l’orientation des candidats au baccalauréat au Bénin, accessible en ligne.',
      en: 'Online guidance platform helping baccalaureate candidates in Benin choose their academic path.',
    },
    problem: {
      fr: 'Accompagner les nouveaux bacheliers au Bénin dans la compréhension des filières et le choix d’une orientation adaptée.',
      en: 'Help high school graduates in Benin navigate university programs and choose an appropriate academic path.',
    },
    features: {
      fr: [
        'Interface web dédiée à l’aide à l’orientation académique',
        'Application accessible publiquement en ligne',
        'Pensée pour répondre à un besoin concret des étudiants béninois',
      ],
      en: [
        'Web interface dedicated to academic guidance',
        'Publicly accessible live web application',
        'Built around a practical need for Beninese students',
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
      fr: 'Interface web d’un agent IA connecté à Dolibarr, réalisée pour un client du secteur des énergies renouvelables.',
      en: 'Web interface of an AI agent connected to Dolibarr, built for a renewable energy client.',
    },
    problem: {
      fr: 'Offrir une interface web accessible aux équipes métier pour piloter un agent IA relié à leur instance Dolibarr.',
      en: 'Provide an accessible web interface enabling business teams to interact with an AI agent linked to their Dolibarr instance.',
    },
    features: {
      fr: [
        'Interface web pensée pour un usage opérationnel fluide',
        'Connexion directe entre l’agent conversationnel et Dolibarr',
        'Déploiement réalisé pour un client des énergies renouvelables',
      ],
      en: [
        'Web interface crafted for smooth operational workflows',
        'Direct connection between the conversational agent and Dolibarr',
        'Built for a renewable energy sector client',
      ],
    },
    stack: ['Web', 'AI agent', 'Dolibarr'],
    privateNote: {
      fr: 'Projet client — lien privé.',
      en: 'Client project — private deployment.',
    },
    motif: 'energy',
  },
  {
    id: 'diabetes-ml',
    index: '05',
    category: 'ai',
    categoryLabel: { fr: 'Machine Learning', en: 'Machine Learning' },
    title: {
      fr: 'Détection du diabète (ML)',
      en: 'Diabetes Detection (ML)',
    },
    summary: {
      fr: 'Modèle de classification basé sur 8 paramètres cliniques, entraîné sur un jeu de données Kaggle.',
      en: 'Classification model built on 8 parameters and trained on a Kaggle dataset.',
    },
    problem: {
      fr: 'Explorer comment un modèle supervisé peut assister la classification binaire à partir d’indicateurs structurés.',
      en: 'Explore how a supervised learning model can support binary classification using structured parameters.',
    },
    features: {
      fr: [
        'Modèle de classification exploitant 8 paramètres d’entrée',
        'Entraînement et évaluation sur un dataset Kaggle',
        'Approche expérimentale en Machine Learning appliqué',
      ],
      en: [
        'Classification model leveraging 8 input parameters',
        'Training and evaluation on a Kaggle dataset',
        'Experimental approach in applied Machine Learning',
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
      fr: 'Interface développée en Java couplée à des algorithmes de traitement d’image scientifique sous MATLAB.',
      en: 'Java interface paired with scientific image processing algorithms in MATLAB.',
    },
    problem: {
      fr: 'Automatiser le prétraitement, l’extraction de minuties et la correspondance biométrique d’empreintes digitales.',
      en: 'Automate preprocessing, minutiae extraction and biometric matching for fingerprint images.',
    },
    features: {
      fr: [
        'Interface utilisateur desktop développée en Java',
        'Filtrage d’image et extraction de minuties sous MATLAB',
        'Module de correspondance biométrique',
      ],
      en: [
        'Desktop user interface built in Java',
        'Image filtering and minutiae extraction in MATLAB',
        'Biometric matching pipeline',
      ],
    },
    stack: ['Java', 'MATLAB', 'Traitement d’image'],
    githubUrl: 'https://github.com/Solemntumult',
    motif: 'biometrics',
  },
  {
    id: 'transmission-chains',
    index: '07',
    category: 'telecom',
    categoryLabel: { fr: 'Télécom & Optique', en: 'Telecom & Optics' },
    title: {
      fr: 'Simulation de chaînes de transmission',
      en: 'Transmission Chain Simulation',
    },
    summary: {
      fr: 'Modulations AM/FM et numériques (BPSK, ASK, QPSK, 8PSK) sous Emona Datex ; chaînes optiques et architectures PON sous OptiSystem.',
      en: 'AM/FM and digital modulations (BPSK, ASK, QPSK, 8PSK) on Emona Datex; optical chains and PON architectures in OptiSystem.',
    },
    problem: {
      fr: 'Valider par simulation et travaux pratiques le comportement des modulations analogiques, numériques et des liaisons optiques PON.',
      en: 'Validate analog, digital modulation schemes and PON optical link behavior through lab work and simulation.',
    },
    features: {
      fr: [
        'Modulations AM / FM et numériques (BPSK, ASK, QPSK, 8PSK) sous Emona Datex',
        'Simulation de chaînes de transmission optique sous OptiSystem',
        'Étude des architectures de réseaux optiques passifs (PON)',
      ],
      en: [
        'AM / FM and digital modulations (BPSK, ASK, QPSK, 8PSK) with Emona Datex',
        'Optical transmission chain simulation in OptiSystem',
        'Study of passive optical network (PON) architectures',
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
      fr: 'Plateforme d’aide à l’orientation universitaire au Bénin.',
      en: 'University guidance platform for students in Benin.',
    },
    problem: {
      fr: 'Faciliter la découverte des parcours universitaires et éclairer les choix d’orientation des étudiants au Bénin.',
      en: 'Help students in Benin explore university tracks and make informed academic guidance choices.',
    },
    features: {
      fr: [
        'Application web structurée autour de Django',
        'Gestion relationnelle des filières et données sous MySQL',
        'Interface orientée lisibilité et aide à la décision',
      ],
      en: [
        'Structured web application powered by Django',
        'Relational management of programs and data with MySQL',
        'Interface focused on clarity and decision support',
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
    categoryLabel: { fr: 'Gestion scolaire', en: 'School management' },
    title: {
      fr: 'PIGS',
      en: 'PIGS',
    },
    summary: {
      fr: 'Plateforme Intégrée de Gestion Scolaire.',
      en: 'Integrated school management platform.',
    },
    problem: {
      fr: 'Unifier et fiabiliser les opérations administratives et pédagogiques d’un établissement scolaire dans un seul outil.',
      en: 'Unify and secure school administrative and academic operations within a single platform.',
    },
    features: {
      fr: [
        'Architecture backend modulaire développée avec Django',
        'Stockage relationnel structuré sous MySQL',
        'Centralisation des données scolaires courantes',
      ],
      en: [
        'Modular backend architecture built with Django',
        'Structured relational storage using MySQL',
        'Centralization of everyday school records',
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
      fr: 'Application dédiée au suivi et à la gestion structurée d’activités.',
      en: 'Application built for structured activity tracking and management.',
    },
    problem: {
      fr: 'Centraliser le suivi des activités courantes dans une interface unique pour gagner en visibilité et en organisation.',
      en: 'Centralize ongoing activity tracking in a single interface for clearer organization and visibility.',
    },
    features: {
      fr: [
        'Suivi centralisé des activités',
        'Interface de gestion claire et organisée',
        'Conception orientée usage quotidien',
      ],
      en: [
        'Centralized activity tracking',
        'Clear, organized management interface',
        'Designed for everyday usability',
      ],
    },
    stack: ['Web', 'Gestion & Suivi'],
    githubUrl: 'https://github.com/Solemntumult',
    motif: 'activities',
  },
];
