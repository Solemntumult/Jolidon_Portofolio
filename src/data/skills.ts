import type { Bilingual } from './profile';

export interface SkillItem {
  name: string | Bilingual;
  description: Bilingual;
}

export interface SkillCategory {
  id: string;
  icon: 'network' | 'code' | 'cpu' | 'database' | 'wrench';
  title: Bilingual;
  subtitle: Bilingual;
  items: SkillItem[];
}

/**
 * Compétences techniques mobilisées en formation, travaux pratiques et projets.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'telecom',
    icon: 'network',
    title: { fr: 'Réseaux & Télécommunications', en: 'Networks & Telecommunications' },
    subtitle: { fr: 'Fibre optique, PON & transmission', en: 'Optical fibre, PON & transmission' },
    items: [
      {
        name: 'GPON / FTTH',
        description: {
          fr: 'Étude, dimensionnement et architectures PON (APON, BPON, GPON).',
          en: 'Design, dimensioning and PON architectures (APON, BPON, GPON).',
        },
      },
      {
        name: 'OptiSystem',
        description: {
          fr: 'Simulation de chaînes optiques et de réseaux d’accès FTTH / GPON.',
          en: 'Simulation of optical links and FTTH / GPON access networks.',
        },
      },
      {
        name: 'OTDR & VFL',
        description: {
          fr: 'Réflectométrie optique, bilan de liaison au wattmètre et localisation de défauts.',
          en: 'Optical reflectometry, power meter link budgets and fault localization.',
        },
      },
      {
        name: { fr: 'Épissurage par fusion', en: 'Fusion splicing' },
        description: {
          fr: 'Dénudage, clivage, soudure et contrôle des pertes d’épissure.',
          en: 'Stripping, cleaving, fusion splicing and splice loss evaluation.',
        },
      },
      {
        name: 'Emona Datex',
        description: {
          fr: 'Modulations analogiques (AM/FM) et numériques (ASK, BPSK, QPSK, 8PSK).',
          en: 'Analog (AM/FM) and digital modulations (ASK, BPSK, QPSK, 8PSK).',
        },
      },
    ],
  },
  {
    id: 'dev',
    icon: 'code',
    title: { fr: 'Génie logiciel & Web', en: 'Software & Web Engineering' },
    subtitle: { fr: 'Langages, frameworks & API', en: 'Languages, frameworks & APIs' },
    items: [
      {
        name: 'Python · Django · Flask',
        description: {
          fr: 'Applications web complètes, services backend légers et automatisation.',
          en: 'Full web applications, lightweight backend services and automation.',
        },
      },
      {
        name: 'React · HTML / CSS',
        description: {
          fr: 'Interfaces web structurées, maintenables et adaptatives.',
          en: 'Structured, maintainable and responsive web interfaces.',
        },
      },
      {
        name: 'C / C++ · Java · PHP',
        description: {
          fr: 'Programmation impérative et objet, interfaces desktop et développement web.',
          en: 'Systems and object-oriented programming, desktop interfaces and web apps.',
        },
      },
      {
        name: 'API REST',
        description: {
          fr: 'Consommation et intégration d’API métier (dont Dolibarr ERP/CRM).',
          en: 'Integration of business APIs (including Dolibarr ERP/CRM).',
        },
      },
    ],
  },
  {
    id: 'ai',
    icon: 'cpu',
    title: { fr: 'IA & Traitement du signal', en: 'AI & Signal Processing' },
    subtitle: { fr: 'Agents IA, ML & biométrie', en: 'AI agents, ML & biometrics' },
    items: [
      {
        name: { fr: 'Agents IA (OpenAI)', en: 'AI Agents (OpenAI)' },
        description: {
          fr: 'Function-calling et exécution d’actions structurées sur systèmes tiers.',
          en: 'Function-calling and structured action execution on external systems.',
        },
      },
      {
        name: 'Machine Learning',
        description: {
          fr: 'Classification supervisée sur données structurées (Kaggle).',
          en: 'Supervised classification on structured datasets (Kaggle).',
        },
      },
      {
        name: { fr: 'Traitement d’image', en: 'Image processing' },
        description: {
          fr: 'Filtrage et extraction de minuties biométriques sous MATLAB.',
          en: 'Image filtering and biometric minutiae extraction in MATLAB.',
        },
      },
    ],
  },
  {
    id: 'data',
    icon: 'database',
    title: { fr: 'Bases de données', en: 'Databases' },
    subtitle: { fr: 'Modélisation relationnelle', en: 'Relational modeling' },
    items: [
      {
        name: 'SQL & MySQL',
        description: {
          fr: 'Conception de schémas relationnels et persistance pour applications web.',
          en: 'Relational schema design and persistence for web applications.',
        },
      },
    ],
  },
  {
    id: 'tools',
    icon: 'wrench',
    title: { fr: 'Outils d’ingénierie', en: 'Engineering Tools' },
    subtitle: { fr: 'Simulation, réseau & documentation', en: 'Simulation, networking & documentation' },
    items: [
      {
        name: 'MATLAB & Simulink',
        description: {
          fr: 'Calcul scientifique et modélisation système (certifié Onramp).',
          en: 'Scientific computing and system modeling (Onramp certified).',
        },
      },
      {
        name: 'Cisco Packet Tracer',
        description: {
          fr: 'Simulation et validation de topologies réseaux.',
          en: 'Network topology simulation and validation.',
        },
      },
      {
        name: 'LaTeX',
        description: {
          fr: 'Rédaction technique de rapports d’ingénierie et mémoires.',
          en: 'Technical authoring of engineering reports and theses.',
        },
      },
    ],
  },
];
