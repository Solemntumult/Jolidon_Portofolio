import type { Bilingual } from './profile';

export interface SkillItem {
  name: string;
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
 * Compétences unifiées (CV PDF + fichier HTML).
 * Aucun pourcentage artificiel.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'telecom',
    icon: 'network',
    title: { fr: 'Réseaux & Télécommunications', en: 'Networks & Telecom' },
    subtitle: { fr: 'Fibre optique, PON & simulation', en: 'Optical fibre, PON & simulation' },
    items: [
      {
        name: 'GPON / FTTH',
        description: {
          fr: 'Dimensionnement et architectures PON (APON, BPON, GPON).',
          en: 'Dimensioning and PON network architectures (APON, BPON, GPON).',
        },
      },
      {
        name: 'OptiSystem',
        description: {
          fr: 'Simulation de chaînes optiques et réseaux FTTH / GPON.',
          en: 'Simulation of optical chains and FTTH / GPON networks.',
        },
      },
      {
        name: 'OTDR & VFL',
        description: {
          fr: 'Localisation de défauts, bilan de liaison et repérage de fuites.',
          en: 'Fault localization, link budget and visual leak detection.',
        },
      },
      {
        name: 'Épissurage par fusion',
        description: {
          fr: 'Dénudage, clivage, soudure et évaluation des pertes.',
          en: 'Stripping, cleaving, fusion splicing and loss evaluation.',
        },
      },
      {
        name: 'Emona Datex',
        description: {
          fr: 'Modulations AM / FM et numériques (ASK, BPSK, QPSK, 8PSK).',
          en: 'AM / FM and digital modulations (ASK, BPSK, QPSK, 8PSK).',
        },
      },
    ],
  },
  {
    id: 'dev',
    icon: 'code',
    title: { fr: 'Développement logiciel & Web', en: 'Software & Web Development' },
    subtitle: { fr: 'Langages, frameworks & API', en: 'Languages, frameworks & APIs' },
    items: [
      {
        name: 'Python · Django · Flask',
        description: {
          fr: 'Applications web complètes, micro-services et scripts.',
          en: 'Full web applications, microservices and scripting.',
        },
      },
      {
        name: 'React · HTML / CSS',
        description: {
          fr: 'Interfaces web modernes, réactives et structurées.',
          en: 'Modern, responsive and structured web interfaces.',
        },
      },
      {
        name: 'C / C++ · Java · PHP',
        description: {
          fr: 'Programmation logicielle, interfaces desktop et développement web.',
          en: 'Software programming, desktop interfaces and web engineering.',
        },
      },
      {
        name: 'REST API',
        description: {
          fr: 'Intégration d’écosystèmes tiers dont l’API Dolibarr.',
          en: 'Integration of external ecosystems including Dolibarr API.',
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
        name: 'Agents IA (OpenAI)',
        description: {
          fr: 'Function-calling et automatisation d’actions métier.',
          en: 'Function-calling and business workflow automation.',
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
        name: 'Traitement d’image',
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
          fr: 'Conception de schémas et persistance pour applications Django et web.',
          en: 'Schema design and persistence for Django and web applications.',
        },
      },
    ],
  },
  {
    id: 'tools',
    icon: 'wrench',
    title: { fr: 'Outils & Simulation', en: 'Tools & Simulation' },
    subtitle: { fr: 'Ingénierie, réseau & rédaction', en: 'Engineering, networking & writing' },
    items: [
      {
        name: 'MATLAB & Simulink',
        description: {
          fr: 'Calcul scientifique et modélisation (certifié Onramp 100 %).',
          en: 'Scientific computing and modeling (Onramp certified 100%).',
        },
      },
      {
        name: 'Cisco Packet Tracer',
        description: {
          fr: 'Simulation et test d’architectures réseaux.',
          en: 'Network architecture simulation and testing.',
        },
      },
      {
        name: 'LaTeX',
        description: {
          fr: 'Rédaction structurée de rapports et mémoires scientifiques.',
          en: 'Structured authoring of technical reports and theses.',
        },
      },
    ],
  },
];
