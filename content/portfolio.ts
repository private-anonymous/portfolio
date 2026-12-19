export const portfolio = {
  name: "Alex Martin",
  title: "Communicant Digital & Créatif",
  tagline: "Des histoires qui convertissent, à la vitesse de l'IA.",
  email: "alex.martin@email.com",
  location: "Paris, France",
  headline: "De l'hypothèse au KPI, à la vitesse de l'IA.",
  role: "Communicant Digital · Lean UX, Growth, IA",
  about: {
    heading: "Bonjour, moi c'est Alex.",
    paragraphs: [
      "Passionné par la communication digitale depuis plus de 5 ans, je conçois des stratégies de contenu qui créent du lien entre les marques et leur audience.",
      "Mon approche : simple, authentique et impactante. Je crois qu'une bonne communication ne crie pas, elle résonne."
    ]
  },
  socials: [
    { name: "LinkedIn", url: "https://linkedin.com/in/alexmartin" },
    { name: "Instagram", url: "https://instagram.com/alexmartin" },
    { name: "Behance", url: "https://behance.net/alexmartin" }
  ],
  projects: [
    {
      title: "Café Luna",
      type: "B2C · Startup",
      kpi: "+180%",
      kpiLabel: "d'engagement en 3 mois",
      description: "Refonte de l'identité visuelle et stratégie social media pour le lancement d'une gamme de cafés bio. Discovery hebdomadaire, segment clair, zéro feature creep.",
      image: "/images/project-1.jpg",
      tags: ["Branding", "Social Media", "Stratégie"]
    },
    {
      title: "EcoStart",
      type: "B2E",
      kpi: "50K",
      kpiLabel: "impressions en 1 mois",
      description: "Campagne 100% digitale pour une startup green tech : landing page, ads et contenu vidéo. KYC optimisé dès le premier sprint.",
      image: "/images/project-2.jpg",
      tags: ["Campagne", "Content", "Ads"]
    },
    {
      title: "NovaCorp",
      type: "B2B · B2E",
      kpi: "+95%",
      kpiLabel: "de satisfaction collaborateurs",
      description: "Communication interne : newsletter, intranet et événements. J'ai trouvé pourquoi les gens partaient, puis lancé une dynamique qui reste.",
      image: "/images/project-3.jpg",
      tags: ["Interne", "Newsletter", "Événementiel"]
    }
  ],
  skills: [
    { category: "Stratégie", items: ["Stratégie de communication", "Branding", "Positionnement", "Études de marché"] },
    { category: "Création", items: ["Copywriting", "Direction artistique", "Vidéo / Motion", "Photographie"] },
    { category: "Digital", items: ["Social Media", "SEO / SEA", "Email marketing", "Analytics"] }
  ],
  superpower: {
    heading: "Mon super-pouvoir",
    kpi: "Discovery rapide propulsée par l'IA",
    description: "Je coupe ce qui ne fait pas bouger les métriques et je trouve ce qui marche, vite.",
    tools: ["Claude, ChatGPT", "Figma", "Notion, Miro", "Tally, Typeform", "Tableau, Amplitude", "Linear, Jira"]
  },
  life: {
    heading: "Quelques faits sur moi",
    facts: [
      "📍 Vit à Paris, France",
      "💼 5 ans d'expérience en agence et startup",
      "☕ Accro au café filtre",
      "🎯 Fan de chiffres et de beaux tableaux de bord"
    ]
  },
  experiences: [
    {
      role: "Responsable Communication",
      company: "Agence Nova (fictive)",
      period: "2022 — Aujourd'hui",
      description: "Pilotage de la communication de 8 marques clientes. Gestion d'équipe de 4 personnes."
    },
    {
      role: "Chargé de communication digitale",
      company: "Startup EcoStart (fictive)",
      period: "2020 — 2022",
      description: "Création de contenu et gestion des réseaux sociaux. Croissance de 0 à 30K abonnés."
    },
    {
      role: "Stage communication",
      company: "Café Luna (fictif)",
      period: "2019 — 2020",
      description: "Participation à la refonte de l'identité visuelle et au lancement digital de la marque."
    }
  ]
};
