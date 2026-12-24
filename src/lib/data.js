export const CV = '/assets/cv/haitam-tedbir-cv-fr.pdf'

export const nav = [
  { id: 'home', label: 'Accueil', icon: 'home' },
  { id: 'apropos', label: 'À propos', icon: 'user' },
  { id: 'services', label: 'Services', icon: 'layers' },
  { id: 'experience', label: 'Expérience', icon: 'briefcase' },
  { id: 'projets', label: 'Projets', icon: 'folder' },
  { id: 'education', label: 'Formation', icon: 'cap' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
]

export const rows = [
  {
    cat: 'HealthTech & IA clinique · en production',
    tags: ['healthtech', 'web'],
    screens: true,
    gallery: [
      { type: 'video', src: '/assets/medinote/demo.mp4', poster: '/assets/medinote/poster.jpg', label: 'Démo vidéo' },
      { type: 'image', src: '/assets/medinote/accueil.jpg', label: 'Accueil' },
      { type: 'image', src: '/assets/medinote/consultation.jpg', label: 'Nouvelle consultation' },
      { type: 'image', src: '/assets/medinote/workspace.jpg', label: 'Workspace IA' },
    ],
    images: [
      '/assets/medinote/poster.jpg',
      '/assets/medinote/accueil.jpg',
      '/assets/medinote/consultation.jpg',
    ],
    bullets: [
      'Transcription intelligente de consultations médicales audio en notes cliniques structurées',
      'Interface web & mobile réactive conçue pour réduire la charge administrative des praticiens',
      'Documentation technique complète et architecture déployée en production',
      'Stack : HTML5, CSS3, JavaScript, modèles IA audio-vers-texte',
    ],
    cta: 'Visiter medinoteai.netlify.app',
  },
  {
    cat: 'Portail hospitalier & triage intelligent',
    tags: ['healthtech', 'web'],
    screens: true,
    gallery: [
      { type: 'video', src: '/assets/caresync/demo.mp4', preview: '/assets/caresync/apercu.mp4', poster: '/assets/caresync/poster.jpg', label: 'Démo vidéo' },
      { type: 'image', src: '/assets/caresync/dashboard.jpg', label: "Vue d'ensemble & KPI" },
      { type: 'image', src: '/assets/caresync/portail-patient.jpg', label: 'Portail Patient Externe' },
      { type: 'image', src: '/assets/caresync/stock-medicaments.jpg', label: 'Stock médicaments' },
      { type: 'image', src: '/assets/caresync/kanban.jpg', label: 'Tableau Kanban' },
      { type: 'image', src: '/assets/caresync/messages.png', label: 'Messagerie interne' },
      { type: 'image', src: '/assets/caresync/utilisateurs.png', label: 'Utilisateurs & rôles' },
    ],
    images: [
      '/assets/caresync/dashboard.jpg',
      '/assets/caresync/portail-patient.jpg',
      '/assets/caresync/stock-medicaments.jpg',
    ],
    bullets: [
      "Portail patient externe connecté au secrétariat pour l'assignation dynamique aux médecins",
      'Gestion des stocks pharmaceutiques intégrée au référentiel médicament Maroc',
      "Assistant de discussion patient pour l'orientation et le triage",
      'Gestion multi-rôles : patient, secrétaire, médecin, gestionnaire de stock',
    ],
    cta: 'Explorer le système CareSync',
  },
  {
    cat: 'Imagerie médicale & traitement d’images',
    tags: ['data', 'healthtech'],
    screens: true,
    gallery: [
      { type: 'image', src: '/projects/segmentation-irm/assets/img/carte.png', label: 'Segmentation colorée sur IRM' },
      { type: 'image', src: '/projects/segmentation-irm/assets/img/reseau.png', label: 'Réseau MeVisLab' },
      { type: 'image', src: '/projects/segmentation-irm/assets/img/otsu.png', label: 'Otsu multiple' },
      { type: 'image', src: '/projects/segmentation-irm/assets/img/kmeans.png', label: 'K-means' },
      { type: 'image', src: '/projects/segmentation-irm/assets/img/masque2.png', label: 'Masque cérébral retenu' },
      { type: 'image', src: '/projects/segmentation-irm/assets/img/histo.png', label: 'Histogramme IRM' },
      { type: 'image', src: '/projects/segmentation-irm/assets/img/it_lcr.png', label: 'Segmentation LCR' },
      { type: 'image', src: '/projects/segmentation-irm/assets/img/it_sg.png', label: 'Segmentation substance grise' },
      { type: 'image', src: '/projects/segmentation-irm/assets/img/it_sb.png', label: 'Segmentation substance blanche' },
    ],
    images: [
      '/projects/segmentation-irm/assets/img/carte.png',
      '/projects/segmentation-irm/assets/img/reseau.png',
      '/projects/segmentation-irm/assets/img/otsu.png',
    ],
    bullets: [
      'Segmentation d’une IRM T1 en LCR, substance grise et substance blanche',
      'Comparaison des méthodes par seuils, Otsu multiple et k-moyennes',
      'Réseau de traitement d’images conçu dans MeVisLab',
      'Évaluation des résultats avec le coefficient Dice et une référence manuelle',
    ],
    cta: 'Explorer la segmentation IRM',
  },
  {
    cat: 'Robotique, marque & expérience digitale',
    tags: ['web'],
    screens: true,
    gallery: [
      { type: 'video', src: '/assets/maxis/film.mp4', preview: '/assets/maxis/apercu.mp4', poster: '/assets/maxis/poster.jpg', label: 'Film MAXIS' },
      { type: 'image', src: '/assets/maxis/site.webp', label: 'Site web' },
      { type: 'image', src: '/assets/maxis/application.png', label: 'Application mobile', portrait: true },
      { type: 'image', src: '/assets/maxis/gamme.webp', label: 'La gamme de robots' },
      { type: 'video', src: '/assets/maxis/film-complet.mp4', poster: '/assets/maxis/poster-complet.jpg', label: 'Présentation complète (10 min)' },
    ],
    bullets: [
      'Stratégie marketing et repositionnement d’une marque marocaine vers la robotique',
      'Site web immersif et application de pilotage en français, arabe et anglais',
      'Film de présentation en motion design',
    ],
    cta: 'Découvrir MAXIS',
  },
]

export const filters = [
  { id: 'all', label: 'Tous' },
  { id: 'healthtech', label: 'HealthTech & IA' },
  { id: 'data', label: 'Data & Logique' },
  { id: 'web', label: 'Web & Produit' },
]

export const stack = [
  {
    code: 'IA & Data',
    title: 'Intelligence artificielle & data',
    text: 'Prétraitement de jeux de données, modélisation prédictive et moteurs d’inférence logique.',
    tags: ['Python', 'Pandas', 'Machine Learning', 'Prolog', 'Data Preprocessing', 'LLM / Prompting'],
  },
  {
    code: 'Web & UI',
    title: 'Développement full-stack',
    text: 'Applications web rapides, accessibles et pensées pour l’expérience utilisateur.',
    tags: ['React', 'Tailwind', 'JavaScript ES6+', 'HTML5 / CSS3', 'API REST', 'Netlify / Git'],
  },
  {
    code: 'Data & Biomed',
    title: 'Bases de données & signaux',
    text: 'Architecture relationnelle, requêtes complexes et traitement numérique de signaux capteurs.',
    tags: ['MySQL', 'SQL avancé', 'Modélisation MCD/MLD', 'Capteurs & numérisation', 'Diagnostic IT'],
  },
]

export const process = [
  {
    title: 'Analyse & data',
    items: [
      'Compréhension des contraintes métier et des flux utilisateurs',
      'Modélisation des bases de données relationnelles (SQL / MySQL)',
      'Nettoyage et structuration des jeux de données sous Python',
    ],
  },
  {
    title: 'Architecture & IA',
    items: [
      "Conception d'interfaces sobres, rapides et accessibles",
      "Intégration de briques d'intelligence artificielle et d'automatisation",
      'Développement modulaire (React, JavaScript, Python)',
    ],
  },
  {
    title: 'Tests & déploiement',
    items: [
      'Validation fonctionnelle et optimisation des performances',
      'Documentation claire et maintenable',
      'Mise en ligne continue et suivi des retours utilisateurs',
    ],
  },
]

export const modes = {
  stage: {
    label: 'Stage / IA',
    title: 'Opportunités stage & PFE',
    desc: 'À la recherche de défis techniques en intelligence artificielle, data science ou développement d’applications de santé.',
    items: [
      'Développement Python, Pandas & ML',
      'Bases de données SQL / MySQL',
      'Interfaces web modernes (React, Tailwind)',
      'Double compétence santé & digital',
      'Esprit analytique & résolution IT',
      'Documentation technique rigoureuse',
    ],
  },
  web: {
    label: 'Projet web',
    title: 'Création web & prototypage',
    desc: 'Sites vitrines modernes, tableaux de bord interactifs et intégration d’outils IA sur mesure.',
    items: [
      'Design éditorial & UI responsive',
      'Intégration React / Tailwind / Framer Motion',
      'Connexion API & assistants IA',
      'Déploiement rapide (Netlify / GitHub)',
      'Optimisation SEO & performance',
      'Architecture propre et évolutive',
    ],
  },
}
