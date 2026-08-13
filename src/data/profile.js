export const profile = {
  name: 'Soumayya Zaidi',
  brand: 'CODER SM',
  role: 'Full Stack Developer (Junior)',
  taglineWords: ['Full Stack Developer', 'React Enthusiast', 'Laravel Learner', 'Junior Developer'],
  location: 'Jouamaa Fahs Anjra, Tanger, Maroc',
  email: 'soumayyzaidi@gmail.com',
  phone: '+212 652 45 69 29',
  whatsapp: 'https://wa.me/212652456929',
  linkedin: 'https://www.linkedin.com/in/soumayya-zaidi',
  github:   'https://github.com/zaidisoumayya',
  instagram: 'https://instagram.com/coder.sm.dev',
  intro:
    "Jeune développeuse web passionnée, actuellement en formation Développement Digital – Full Stack. J'aime transformer des idées simples en interfaces propres, rapides et agréables à utiliser.",
  story:
    "Mon parcours a commencé par la curiosité de comprendre comment fonctionne un site web, et s'est vite transformé en une vraie passion pour le développement. Je maîtrise les bases du Front-end (HTML, CSS, JavaScript, React, Bootstrap) et je progresse en Back-end (PHP, Python, Laravel), avec l'envie constante d'apprendre et de mieux faire à chaque projet.",
  goals:
    "Mon objectif est de décrocher mon premier poste de développeuse Full Stack, de continuer à monter en compétences aux côtés d'une équipe expérimentée, et de contribuer à des projets professionnels concrets tout en développant mon expertise en React et Laravel.",
}

export const education = [
  {
    school: 'OFPPT — Institut Spécialisé de Technologie Appliquée, Tanger',
    degree: 'Technicien Spécialisé — Développement Digital (Full Stack Web Development)',
    period: '2024 — 2027',
    details: "Formation spécialisée en développement web Full Stack : front-end, back-end, bases de données et bonnes pratiques de développement.",
  },
  {
    school: 'Institut Spécialisé de Technologie Appliquée Ibn Marhal',
    degree: 'Certificat de formation qualifiante — Pâtisserie',
    period: '2024',
    details: 'Formation qualifiante complémentaire en pâtisserie.',
  },
  {
    school: 'Lycée Jouamaa Fahs Anjra',
    degree: 'Baccalauréat — Sciences de la Vie et de la Terre (Mention Bien)',
    period: '2022',
    details: 'Diplôme du baccalauréat obtenu avec mention Bien.',
  },
]

export const skills = [
  { name: 'HTML5', level: 90, icon: 'html' },
  { name: 'CSS3', level: 88, icon: 'css' },
  { name: 'JavaScript', level: 82, icon: 'js' },
  { name: 'React', level: 78, icon: 'react' },
  { name: 'Bootstrap', level: 85, icon: 'responsive' },
  { name: 'PHP', level: 70, icon: 'php' },
  { name: 'Laravel', level: 68, icon: 'laravel' },
  { name: 'Python', level: 65, icon: 'api' },
  { name: 'MySQL', level: 75, icon: 'mysql' },
  { name: 'Git & GitHub', level: 80, icon: 'git' },
]

export const tools = [
  { name: 'Figma', level: 75 },
  { name: 'Canva', level: 85 },
  { name: 'UML', level: 65 },
  { name: 'Agile', level: 70 },
]

export const projects = [
  {
    title: 'Horaires de Prière — API Maroc',
    description:
      'Application React qui affiche les horaires de prière des villes du Maroc en temps réel grâce à une API externe.',
    image: "/portfolio/images/prayer.png" ,
    tech: ['React', 'API', 'CSS3'],
    live: '#',
    github: '',
  },
  {
    title: 'Enterprise Contract & Risk Management System (ECRM)',
    description:
      'Plateforme complète de gestion des contrats et des risques : évaluation des risques, workflows d\'approbation, conformité et tableaux de bord par rôle avec notifications en temps réel.',
    image: "/portfolio/images/ecrm.png" ,
    tech: ['React', 'Laravel', 'MySQL', 'REST API', 'Tailwind CSS'],
    live: '#',
    github: '#',
  },
  {
    title: 'Dental Clinic Website',
    description:
      'Site web moderne pour une clinique dentaire avec présentation des services, formulaire de prise de rendez-vous en ligne et design rassurant qui inspire confiance.',
    image: '/portfolio/images/dental.png',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    live: '#',
    github: '#',
  },
  {
    title: 'Clinic ERP',
    description:
      "Système ERP interne pour la gestion d'une clinique : patients, rendez-vous, facturation et planning du personnel, avec un panneau d'administration sécurisé par rôle.",
    image: "/portfolio/images/ecrm.png" ,
    tech: ['Laravel', 'MySQL', 'Bootstrap', 'REST API'],
    live: '#',
    github: '#',
  },
  {
    title: 'Pastry Shop Website',
    description:
      'Vitrine élégante façon e-commerce pour une pâtisserie artisanale, avec catalogue de produits, panier d\'achat et micro-interactions soignées.',
    image: "/portfolio/images/patasre.jpeg" ,
    tech: ['React', 'JavaScript', 'CSS3'],
    live: '#',
    github: '#',
  },
]

export const experience = [
  {
    title: 'Stagiaire — Département Informatique (IT)',
    company: 'Delta Nord Afrique (DNA)',
    period: '2025 — Durée : 1 mois',
    type: 'Stage',
    points: [
      "Participation au développement d'un système de gestion de la production.",
      "Acquisition d'une expérience pratique en développement web et en travail d'équipe.",
    ],
  },
  {
    title: 'Stagiaire',
    company: 'Marjane — Attestation de stage (2 jours / semaine)',
    period: '2024',
    type: 'Stage',
    points: [
      'Découverte du monde professionnel et de son organisation.',
      'Développement du sens des responsabilités et du travail en équipe.',
    ],
  },
  {
    title: 'Opérateur de Production',
    company: 'Plastic Omnium',
    period: '2023',
    type: 'Expérience',
    points: [
      'Travail en production et contrôle qualité.',
      'Respect strict des consignes et travail en équipe.',
      'Développement de la discipline et de la rigueur professionnelle.',
    ],
  },
]

export const certificates = [
  { title: 'Technicien Spécialisé — Développement Digital', issuer: 'OFPPT, Tanger', year: '2024–2027' },
  { title: 'Formation qualifiante — Pâtisserie', issuer: 'Institut Ibn Marhal', year: '2024' },
  { title: 'Attestation de stage', issuer: 'Marjane', year: '2024' },
  { title: 'Baccalauréat — Sciences de la Vie et de la Terre', issuer: 'Lycée Jouamaa Fahs Anjra', year: '2022' },
]

export const languages = [
  { name: 'Arabe', level: 'Langue maternelle' },
  { name: 'Français', level: 'Niveau moyen' },
  { name: 'Anglais', level: 'Niveau moyen' },
]

export const interests = ['Travail en équipe', 'Gestion du temps et organisation', 'Cuisine', 'Voyage', 'Lecture']
