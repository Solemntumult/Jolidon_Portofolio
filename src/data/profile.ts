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
    { id: 'apropos', label: { fr: 'À propos', en: 'About' } },
    { id: 'competences', label: { fr: 'Compétences', en: 'Skills' } },
    { id: 'projets', label: { fr: 'Projets', en: 'Projects' } },
    { id: 'parcours', label: { fr: 'Parcours', en: 'Background' } },
    { id: 'contact', label: { fr: 'Contact', en: 'Contact' } },
  ],
  hero: {
    status: {
      fr: 'Disponible · Stage de fin de formation (6 mois)',
      en: 'Available · 6-month end-of-studies internship',
    },
    role: {
      fr: 'Élève-ingénieur · Télécom, Réseaux & IA',
      en: 'Engineering Student · Telecom, Networks & AI',
    },
    headline: {
      fr: ['Entre ingénierie logicielle,', 'intelligence artificielle', 'et télécommunications.'],
      en: ['Where software engineering,', 'artificial intelligence', 'and telecom converge.'],
    },
    accentLine: {
      fr: 'Je conçois, comprends et bâtis des solutions concrètes.',
      en: 'I design, understand and build practical solutions.',
    },
    description: {
      fr: 'Élève-ingénieur en 5ᵉ année de Génie Informatique et Télécommunications à l’EPAC (Bénin). Spécialisé en fibre optique (GPON, FTTH), développement web et IA appliquée.',
      en: 'Final-year (5th year) Computer Engineering and Telecommunications student at EPAC (Benin). Focused on optical fibre (GPON, FTTH), web development and applied AI.',
    },
    primaryCta: { fr: 'Explorer mes projets', en: 'Explore projects' },
    secondaryCta: { fr: 'Me contacter', en: 'Get in touch' },
    scrollCue: { fr: 'Découvrir', en: 'Scroll' },
    stats: [
      { label: { fr: 'Formation', en: 'Degree track' }, value: 'EPAC · 5ᵉ' },
      { label: { fr: 'Option', en: 'Focus' }, value: { fr: 'Télécom & Réseaux', en: 'Telecom & Networks' } },
      { label: { fr: 'Mémoire', en: 'Thesis' }, value: { fr: 'IA × Fibre GPON', en: 'AI × GPON Fibre' } },
    ],
  },
  about: {
    index: '01',
    eyebrow: { fr: 'À propos', en: 'About' },
    title: {
      fr: 'Une approche d’ingénieur entre couche physique et logiciel.',
      en: 'An engineering mindset bridging physical networks and software.',
    },
    paragraphs: {
      fr: [
        'Je suis LISSANON Mahuton Jolidon Boniface, élève-ingénieur en 5ᵉ année à l’École Polytechnique d’Abomey-Calavi (EPAC), option Réseaux et Télécommunications.',
        'Curieux et polyvalent, j’associe des bases solides en fibre optique et réseaux optiques passifs (PON, simulation sous OptiSystem, diagnostic OTDR / VFL) à une pratique concrète en développement web, traitement du signal et intelligence artificielle.',
        'Adaptable, rigoureux et motivé par les défis techniques, je recherche un stage de fin de formation de 6 mois pour contribuer à des solutions utiles et exigeantes.',
      ],
      en: [
        'I am LISSANON Mahuton Jolidon Boniface, a 5th-year engineering student at the Polytechnic School of Abomey-Calavi (EPAC), specializing in Networks and Telecommunications.',
        'Curious and versatile, I pair strong foundations in optical fibre and passive optical networks (PON, OptiSystem simulation, OTDR / VFL diagnostics) with hands-on experience in web development, signal processing and artificial intelligence.',
        'Adaptable, rigorous and motivated by technical challenges, I am seeking a 6-month end-of-studies internship to contribute to meaningful engineering solutions.',
      ],
    },
    pillars: [
      {
        title: { fr: 'Rigueur terrain', en: 'Field rigor' },
        text: {
          fr: 'Étude PON, simulation OptiSystem / Emona Datex, épissurage par fusion et diagnostic OTDR / VFL.',
          en: 'PON design, OptiSystem / Emona Datex simulation, fusion splicing and OTDR / VFL diagnostics.',
        },
      },
      {
        title: { fr: 'Solutions logicielles', en: 'Software delivery' },
        text: {
          fr: 'Applications web et API conçues avec Python, Django, Flask, React, Java, PHP et SQL / MySQL.',
          en: 'Web apps and APIs built with Python, Django, Flask, React, Java, PHP and SQL / MySQL.',
        },
      },
      {
        title: { fr: 'IA & recherche', en: 'AI & research' },
        text: {
          fr: 'Agents IA orientés action, Machine Learning et recherche sur le diagnostic de pannes GPON.',
          en: 'Action-oriented AI agents, Machine Learning and research into GPON fault diagnostics.',
        },
      },
    ],
    opticalCard: {
      title: { fr: 'Fibre optique · Liaison GPON / FTTH', en: 'Optical fibre · GPON / FTTH Link' },
      note: {
        fr: 'Travaux pratiques et simulations réalisés à l’EPAC — schéma illustratif.',
        en: 'Lab work and simulations carried out at EPAC — illustrative schematic.',
      },
      stages: [
        {
          id: 'design',
          label: { fr: 'Étude & dimensionnement', en: 'Design & dimensioning' },
          code: 'APON · BPON · GPON',
          detail: {
            fr: 'Planification d’un réseau, choix et nombre d’équipements, couverture d’une zone, respect du débit selon les normes PON (APON, BPON, GPON).',
            en: 'Network planning, selection and quantity of equipment, area coverage, bit rate compliance with PON standards (APON, BPON, GPON).',
          },
        },
        {
          id: 'simulation',
          label: { fr: 'Simulation', en: 'Simulation' },
          code: 'OPTISYSTEM',
          detail: {
            fr: 'Réseaux FTTH, GPON et chaînes de transmission optique simulés avec OptiSystem.',
            en: 'FTTH, GPON networks and optical transmission chains simulated with OptiSystem.',
          },
        },
        {
          id: 'splicing',
          label: { fr: 'Raccordement', en: 'Connection' },
          code: 'FUSION',
          detail: {
            fr: 'Dénudage, clivage et épissurage par fusion. Mesure et évaluation des pertes d’épissure.',
            en: 'Stripping, cleaving and fusion splicing. Measurement and evaluation of splice losses.',
          },
        },
        {
          id: 'diagnostics',
          label: { fr: 'Mesure & diagnostic', en: 'Measurement & diagnostics' },
          code: 'OTDR · VFL',
          detail: {
            fr: 'Wattmètre optique et bilan de liaison. OTDR pour localiser les défauts. VFL pour repérer les fuites. Microscope d’inspection pour les connecteurs.',
            en: 'Optical power meter and link budget. OTDR to locate faults. VFL to spot leaks. Inspection microscope for connector condition.',
          },
        },
      ],
    },
  },
  timeline: {
    index: '04',
    eyebrow: { fr: 'Parcours & certifications', en: 'Background & certifications' },
    title: { fr: 'Formation, expériences et certifications.', en: 'Education, experience and certifications.' },
    subtitle: {
      fr: 'Un parcours construit sur des bases académiques solides en télécommunications, deux stages pratiques et une veille continue.',
      en: 'A path grounded in telecommunications engineering studies, hands-on internships and continuous learning.',
    },
    items: [
      {
        id: 'ict',
        tag: { fr: 'Stage · Expérience', en: 'Internship · Experience' },
        title: { fr: 'Stagiaire, ICT Consulting', en: 'Intern, ICT Consulting' },
        org: { fr: 'Développement IA & Web', en: 'AI & Web Development' },
        description: {
          fr: 'Développement d’un agent IA connecté à l’ERP/CRM Dolibarr et d’un portail web opérationnel.',
          en: 'Development of an AI agent connected to the Dolibarr ERP/CRM and of a web portal.',
        },
      },
      {
        id: 'hgtech',
        tag: { fr: 'Stage académique', en: 'Academic internship' },
        title: { fr: 'Stagiaire académique, HGTECH & Sarl', en: 'Academic intern, HGTECH & Sarl' },
        org: { fr: '06 août 2025 – 05 septembre 2025 · 1 mois', en: 'August 6, 2025 – September 5, 2025 · 1 month' },
        description: {
          fr: 'Stage académique centré sur la conception de solutions web et mobiles adaptées aux besoins des PME.',
          en: 'Academic internship focused on designing web and mobile solutions tailored to SME needs.',
        },
      },
      {
        id: 'epac',
        tag: { fr: 'Cycle Ingénieur', en: 'Engineering degree' },
        title: { fr: 'Élève-ingénieur, 5ᵉ année, EPAC', en: 'Engineering student, 5th year, EPAC' },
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
          fr: 'L’IA au service de la fibre GPON',
          en: 'AI for GPON optical fibre',
        },
        org: { fr: 'Recherche appliquée · Afrique de l’Ouest', en: 'Applied research · West Africa' },
        description: {
          fr: 'Étude dédiée à la détection et au diagnostic de pannes sur les réseaux optiques GPON en Afrique de l’Ouest.',
          en: 'Research focused on fault detection and diagnosis for GPON fibre networks in West Africa.',
        },
      },
      {
        id: 'bac',
        tag: { fr: 'Baccalauréat', en: 'High school diploma' },
        title: {
          fr: 'Bac Série C — Mention Bien (2022)',
          en: 'Scientific Baccalaureate (Series C) — Honors (2022)',
        },
        org: { fr: 'Collège Catholique Père Aupiais (CCPA)', en: 'Collège Catholique Père Aupiais (CCPA)' },
        description: {
          fr: 'Formation scientifique axée sur les mathématiques et les sciences physiques.',
          en: 'Scientific foundation focused on mathematics and physics.',
        },
      },
    ],
    certificationsTitle: { fr: 'Certifications', en: 'Certifications' },
    certificationsNote: {
      fr: 'Justificatifs disponibles sur demande.',
      en: 'Certificates available upon request.',
    },
    certifications: [
      {
        name: 'MATLAB Onramp',
        issuer: 'MathWorks Training Services',
        date: { fr: '1ᵉʳ février 2026 · Complété à 100 %', en: 'February 1, 2026 · 100% completed' },
      },
      {
        name: 'Simulink Onramp',
        issuer: 'MathWorks Training Services',
        date: { fr: '2 février 2026 · Complété à 100 %', en: 'February 2, 2026 · 100% completed' },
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
    eyebrow: { fr: 'Veille & exploration', en: 'Research & interests' },
    title: { fr: 'Axes d’intérêt techniques.', en: 'Technical focus areas.' },
    subtitle: {
      fr: 'Domaines que j’explore activement par curiosité scientifique, expérimentation personnelle et veille technologique.',
      en: 'Topics I actively explore through scientific curiosity, personal experimentation and continuous learning.',
    },
    items: [
      {
        id: 'genai',
        icon: 'sparkles',
        title: { fr: 'Intelligence artificielle', en: 'Artificial intelligence' },
        text: {
          fr: 'Veille et expérimentation personnelle sur les agents IA et les applications concrètes de l’IA.',
          en: 'Continuous learning and experimentation around AI agents and practical AI applications.',
        },
      },
      {
        id: 'ml',
        icon: 'brain',
        title: { fr: 'Machine Learning', en: 'Machine Learning' },
        text: {
          fr: 'Modèles de classification, analyse de données techniques et diagnostic assisté.',
          en: 'Classification models, technical data analysis and assisted diagnostics.',
        },
      },
      {
        id: 'arch',
        icon: 'layers',
        title: { fr: 'Architecture logicielle', en: 'Software architecture' },
        text: {
          fr: 'Conception modulaire d’API et d’applications web et mobiles maintenables.',
          en: 'Modular design of maintainable APIs, web and mobile applications.',
        },
      },
      {
        id: 'pon',
        icon: 'activity',
        title: { fr: 'Réseaux optiques & PON', en: 'Optical networks & PON' },
        text: {
          fr: 'Architectures APON, BPON, GPON, FTTH et automatisation du diagnostic OTDR.',
          en: 'APON, BPON, GPON, FTTH architectures and automated OTDR diagnostics.',
        },
      },
      {
        id: 'gamedev',
        icon: 'gamepad',
        title: { fr: 'Développement de jeux vidéo', en: 'Game development' },
        text: {
          fr: 'Exploration créative et technique à travers un projet personnel de jeu vidéo.',
          en: 'Creative and technical exploration through a personal game development project.',
        },
      },
      {
        id: 'science',
        icon: 'compass',
        title: { fr: 'Recherche & innovation', en: 'Research & innovation' },
        text: {
          fr: 'Veille scientifique appliquée aux enjeux numériques en Afrique de l’Ouest.',
          en: 'Applied scientific exploration tailored to West African digital challenges.',
        },
      },
    ],
  },
  contact: {
    index: '06',
    eyebrow: { fr: 'Contact', en: 'Contact' },
    title: {
      fr: 'Une idée, un projet ou une opportunité de stage ?',
      en: 'An idea, a project or an internship opportunity?',
    },
    accent: { fr: 'Échangeons.', en: 'Let’s talk.' },
    subtitle: {
      fr: 'Disponible pour un stage de fin de formation de 6 mois en télécommunications, fibre optique, développement web ou IA appliquée.',
      en: 'Available for a 6-month end-of-studies internship in telecom, optical fibre, web development or applied AI.',
    },
    copyEmail: { fr: 'Copier l’e-mail', en: 'Copy email' },
    copied: { fr: 'Copié !', en: 'Copied!' },
    cvPending: { fr: 'À ajouter (PDF)', en: 'To be added (PDF)' },
    form: {
      title: { fr: 'Écrire un message rapide', en: 'Quick message' },
      note: {
        fr: 'Prépare directement votre e-mail dans votre messagerie (aucun serveur tiers requis).',
        en: 'Prepares a draft directly in your email client (no third-party backend required).',
      },
      nameLabel: { fr: 'Votre nom', en: 'Your name' },
      namePlaceholder: { fr: 'Ex. Camille Dupont', en: 'e.g. Alex Martin' },
      subjectLabel: { fr: 'Objet', en: 'Subject' },
      subjectPlaceholder: { fr: 'Opportunité de stage / Collaboration', en: 'Internship opportunity / Collaboration' },
      messageLabel: { fr: 'Message', en: 'Message' },
      messagePlaceholder: { fr: 'Parlez-moi brièvement du contexte...', en: 'Briefly tell me about the context...' },
      submit: { fr: 'Ouvrir dans ma messagerie', en: 'Open in email client' },
    },
  },
  footer: {
    text: {
      fr: 'Jolidon Lissanon — EPAC, Université d’Abomey-Calavi, Bénin.',
      en: 'Jolidon Lissanon — EPAC, University of Abomey-Calavi, Benin.',
    },
    top: { fr: 'Haut de page', en: 'Back to top' },
  },
} as const;
