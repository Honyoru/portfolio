export type CvLang = 'fr' | 'en'
export type CvVersion = 'design' | 'ats'

export const contactInfo = {
  phone: '07 82 45 19 08',
  email: 'romain.vialapro@gmail.com',
  city: 'Montpellier',
  github: { url: 'https://github.com/Honyoru', label: 'github.com/Honyoru' },
  linkedin: {
    url: 'https://www.linkedin.com/in/romain-viala-44006632a/',
    label: 'linkedin.com/in/romain-viala-44006632a',
  },
  portfolio: {
    url: 'https://portfolio-romain-viala.vercel.app/',
    label: 'portfolio-romain-viala.vercel.app',
  },
}

// Compétences classées par niveau réel de maîtrise
export const masteredTags = ['C', 'Java', 'Python', 'JavaScript', 'Git']
export const practicedTags = ['Rust', 'Next.js', 'React', 'HTML/CSS', 'Tailwind', 'SQL']
export const systemTags = ['Linux', 'Bash']

interface CvExperience {
  title: string
  date: string
  org: string
  description: string
}

interface CvProject {
  title: string
  description: string
  // ligne « Ma part : … » (absente pour un projet personnel)
  contribution?: string
  // remplace « Ma part » (ex. projet réalisé seul)
  contributionLabel?: string
}

interface CvEducation {
  title: string
  date: string
  org?: string
}

export interface CvContent {
  lookingFor: string
  rhythm: string
  duration: string
  headings: {
    contact: string
    dev: string
    mastered: string
    practiced: string
    contribution: string
    systems: string
    links: string
    esport: string
    softSkills: string
    languages: string
    experiences: string
    projects: string
    education: string
  }
  esport: {
    text: string
    coaching: string
    // lien vers le profil de compétiteur (résultats de tournois)
    profile: { label: string; url: string; text: string }
    // mini encadrés récapitulatifs (colonne de droite)
    stats: { value: string; label?: string; detail?: string; href?: string }[]
  }
  // atout + exemple vécu qui le prouve
  softSkills: { label: string; proof?: string }[]
  languages: string[]
  rncpTitle: string
  jobTitle: string
  subtitle: string
  summary: string
  experiences: CvExperience[]
  projects: CvProject[]
  education: CvEducation[]
}

export const cvContent: Record<CvLang, CvContent> = {
  fr: {
    lookingFor: 'Alternance dès janvier 2027',
    rhythm: '4 sem. entreprise / 2 sem. école',
    duration: 'Durée : 33 mois',
    headings: {
      contact: 'Contact',
      dev: 'Langages & Dev',
      mastered: 'Bonne maîtrise',
      practiced: 'Utilisés en projet',
      contribution: 'Ma part',
      systems: 'Systèmes',
      links: 'Liens',
      esport: 'Compétition esport',
      softSkills: 'Atouts',
      languages: 'Langues',
      experiences: 'Expériences',
      projects: 'Projets',
      education: 'Diplômes & Formations',
    },
    esport: {
      profile: { label: 'Profil joueur :', url: 'https://www.supermajor.gg/ultimate/player/Honyoru?id=S1531740', text: 'supermajor.gg/Honyoru' },
      text: "Joueur de Falco sur Super Smash Bros. Ultimate (SSBU) depuis 2019, j'ai su progresser et me hisser parmi les meilleurs joueurs grâce à ma soif d'apprendre et à ma capacité à analyser mes adversaires.",
      coaching:
        "En coaching, j'ai accompagné une vingtaine de nouveaux joueurs : techniques de base, concepts fondamentaux, lecture des situations, et surtout analyser leurs propres matchs pour comprendre le pourquoi de chaque action, avec un suivi régulier de leur progression.",
      stats: [
        { value: 'Top 200–500', label: 'FR', detail: 'Semestre 2 2024', href: 'https://www.smashultimate.fr/rankings#fr_s2_24_4' },
        { value: '3', label: 'équipes', detail: 'AESE | Creator | MUC' },
        { value: '400+', label: 'tournois joués', detail: 'France & international' },
        { value: 'Coaching', detail: '~20 joueurs' },
      ],
    },
    softSkills: [
      { label: 'Curiosité', proof: 'Rust appris en autodidacte' },
      { label: 'Remise en question', proof: 'revue de matchs' },
      { label: 'Adaptabilité', proof: 'imprévus en tournoi' },
      { label: 'Gestion de la pression', proof: 'phases finales' },
      { label: 'Gestion de projet', proof: '30 à 50 tournois' },
      { label: 'Permis B – Véhiculé' },
    ],
    languages: ['Français – langue maternelle', 'Anglais – C1'],
    rncpTitle: "Titre RNCP Architecte de Systèmes d'Information",
    jobTitle: 'Développeur logiciel',
    subtitle: 'Progresser, et faire progresser les autres.',
    summary:
      "Je crois qu'on progresse en comprenant comment les choses fonctionnent et en affrontant plus fort que soi, et qu'on grandit encore en aidant les autres à progresser. En compétition comme en code, je revois mes erreurs et j'essaie de nouvelles approches. Organisateur de tournois depuis 2020 et titulaire d'une licence d'informatique, je cherche une alternance en développement logiciel dans une entreprise qui partage cette culture de la progression.",
    experiences: [
      {
        title: 'Organisateur de tournois esport',
        date: '2020 – 2026',
        org: 'AESE / Creator / UpsetFactory / MUC',
        description:
          "J'ai organisé 30 à 50 tournois (jusqu'à une centaine de participants) en tant que TO : déroulement, stream et logistique, avec une dizaine de personnes et 10 à 20 setups. J'y ai appris à gérer les imprévus : panne d'internet, joueurs ou installation en retard…",
      },
      {
        title: "Animateur socioculturel et créateur d'événements esport",
        date: '2024 – 2025',
        org: 'Francas du Gard',
        description:
          "J'ai animé des sessions esport régulières pour une dizaine de jeunes sur deux communes et lors d'événements familiaux (ex. Monumet). En fin de contrat, j'ai créé presque seul un événement pour 20 à 25 jeunes (communication, logistique, stream, déroulement). J'ai aussi animé des ateliers jeu vidéo pour seniors (4 à 5 par séance).",
      },
    ],
    projects: [
      {
        title: 'Depth Diablo',
        description:
          "Roguelite 2D en Java/LibGDX, réalisé en trinôme en 3 semaines. Objectif : une architecture solide pour ajouter facilement les fonctionnalités du jeu par la suite. Pour le démontrer : plusieurs vues (hitbox, affichage des événements…), environ 1 000 tests unitaires et l'utilisation de design patterns.",
        contribution: 'Création des objets, gestion des hitbox, intégration de la musique…',
      },
      {
        title: 'Simulateur de particules',
        description:
          "Projet personnel réalisé pour apprendre Rust. Le but est de créer des particules et des modes qui changent les interactions entre elles (collisions classiques, règles selon les couleurs, reproduction des nuées d'oiseaux (Boids)…).",
      },
      {
        title: 'Bubbles',
        description: 'Site de job dating en Next.js, réalisé en duo en 2 semaines.',
        contribution:
          "Base de données, gestion des types d'utilisateurs et des comptes (création, suppression…), design responsive et agréable pour l'utilisateur.",
      },
    ],
    education: [
      {
        title: "Pré-MSc / MSc – Titre RNCP Architecte de Systèmes d'Information",
        date: '2026 – 2029',
        org: 'Epitech – Gestion de projet et apprentissage web',
      },
      { title: 'TFP Animateur Esport', date: '2024 – 2025' },
      { title: "Licence d'informatique", date: '2017 – 2020', org: 'Université Jean Monnet – Saint-Étienne' },
    ],
  },

  en: {
    lookingFor: 'Work-study from January 2027',
    rhythm: '4 weeks company / 2 weeks school',
    duration: 'Duration: 33 months',
    headings: {
      contact: 'Contact',
      dev: 'Languages & Dev',
      mastered: 'Proficient',
      practiced: 'Used in projects',
      contribution: 'My part',
      systems: 'Systems',
      links: 'Links',
      esport: 'Competitive esports',
      softSkills: 'Strengths',
      languages: 'Languages',
      experiences: 'Experience',
      projects: 'Projects',
      education: 'Education',
    },
    esport: {
      profile: { label: 'Player profile:', url: 'https://www.supermajor.gg/ultimate/player/Honyoru?id=S1531740', text: 'supermajor.gg/Honyoru' },
      text: 'A Falco player in Super Smash Bros. Ultimate (SSBU) since 2019, I worked my way up among the top players thanks to my thirst for learning and my ability to analyze my opponents.',
      coaching:
        'As a coach, I have helped about twenty new players learn the basic techniques and fundamental concepts, read situations, and above all analyze their own matches to understand the reasoning behind each action, while regularly following up on their progress.',
      stats: [
        { value: 'Top 200–500', label: 'FR', detail: 'H2 2024', href: 'https://www.smashultimate.fr/rankings#fr_s2_24_4' },
        { value: '3', label: 'teams', detail: 'AESE | Creator | MUC' },
        { value: '400+', label: 'tournaments played', detail: 'France & abroad' },
        { value: 'Coaching', detail: '~20 players' },
      ],
    },
    softSkills: [
      { label: 'Curiosity', proof: 'self-taught Rust' },
      { label: 'Self-review', proof: 'rewatching my matches' },
      { label: 'Adaptability', proof: 'live tournament issues' },
      { label: 'Composure', proof: 'tournament finals' },
      { label: 'Project management', proof: '30–50 tournaments' },
      { label: "Driver's license – Own car" },
    ],
    languages: ['French – native', 'English – C1'],
    rncpTitle: 'RNCP-certified Information Systems Architect',
    jobTitle: 'Software Developer',
    subtitle: 'Improve, and help others improve.',
    summary:
      'I believe we improve by understanding how things work and by facing stronger opponents, and that we grow even more by helping others improve. In competition as in code, I review my mistakes and try new approaches. A tournament organizer since 2020 with a Bachelor’s degree in Computer Science, I am looking for a software development work-study position in a company that shares this culture of continuous improvement.',
    experiences: [
      {
        title: 'Esports tournament organizer',
        date: '2020 – 2026',
        org: 'AESE / Creator / UpsetFactory / MUC',
        description:
          'I organized 30 to 50 tournaments (up to around 100 participants) as TO: running the event, streaming and logistics, with about ten people and 10 to 20 setups. It taught me to handle the unexpected: internet outages, late players or setup delays…',
      },
      {
        title: 'Youth worker and esports event creator',
        date: '2024 – 2025',
        org: 'Francas du Gard',
        description:
          'I ran regular esports sessions with about ten young people across two towns, as well as activities at family events such as Monumet. Toward the end of my contract, I created an event for 20 to 25 young people almost single-handedly (communication, logistics, streaming, running the day). I also led video game discovery workshops for seniors (4 to 5 per session).',
      },
    ],
    projects: [
      {
        title: 'Depth Diablo',
        description:
          'A 2D roguelite in Java/LibGDX, built by a team of 3 in 3 weeks. Goal: a solid architecture so that game features could easily be added later on. To demonstrate it, we built several views (hitboxes, event display…), set up around 1,000 unit tests and used design patterns.',
        contribution: 'Items, hitbox handling, music integration…',
      },
      {
        title: 'Particle Simulator',
        description:
          'Personal project built to learn Rust. The goal is to create particles and modes that change how they interact (classic collisions, color-based rules, bird flocking (Boids)…).',
      },
      {
        title: 'Bubbles',
        description: 'Job dating website in Next.js, built as a duo in 2 weeks.',
        contribution:
          'Database management, different user types, account creation and deletion… Built a responsive, user-friendly design.',
      },
    ],
    education: [
      {
        title: 'Pre-MSc / MSc – Information Systems Architect (RNCP certified)',
        date: '2026 – 2029',
        org: 'Epitech – Project management and web development',
      },
      { title: 'Esports Facilitator Certification (TFP)', date: '2024 – 2025' },
      { title: "Bachelor's Degree in Computer Science", date: '2017 – 2020', org: 'Jean Monnet University – Saint-Étienne, France' },
    ],
  },
}
