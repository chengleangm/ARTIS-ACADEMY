import {
  Award,
  BadgeEuro,
  BarChart3,
  BookOpen,
  BrainCircuit,
  Briefcase,
  Camera,
  CheckCircle2,
  Clapperboard,
  Edit3,
  Film,
  Lightbulb,
  Megaphone,
  Mic2,
  Music2,
  PenTool,
  PlayCircle,
  Radio,
  Sparkles,
  Star,
  Users,
  Video
} from "lucide-react";

export const navLinks = [
  { href: "/formations", label: "Formations" },
  { href: "/certification-rs6702", label: "Certification RS6702" },
  { href: "/financements", label: "Financements" },
  { href: "/a-propos", label: "À propos" },
  { href: "/ressources", label: "Ressources" },
  { href: "/temoignages", label: "Témoignages" },
  { href: "/contact", label: "Contact" }
];

export const trainingPrograms = [
  {
    title: "Écriture & réalisation de court métrage",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80",
    icon: Film,
    description:
      "Passez de l'idée au tournage avec une méthode complète d'écriture, découpage, direction et postproduction.",
    objectives: ["Scénariser un court métrage", "Diriger une équipe", "Préparer un dossier de diffusion"]
  },
  {
    title: "Écriture & réalisation de long métrage",
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
    icon: Clapperboard,
    description:
      "Structurez un projet ambitieux, son univers narratif, son plan de production et sa stratégie de présentation.",
    objectives: ["Construire une arche narrative", "Élaborer un traitement", "Pitcher un projet long format"]
  },
  {
    title: "Création de série télévisée",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
    icon: Video,
    description:
      "Développez une bible, des personnages récurrents et une mécanique d'épisodes solide.",
    objectives: ["Écrire une bible de série", "Définir un concept vendable", "Concevoir un pilote"]
  },
  {
    title: "Création de web-série",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    icon: PlayCircle,
    description:
      "Créez un format agile conçu pour les plateformes sociales, avec une ligne éditoriale claire.",
    objectives: ["Écrire court et récurrent", "Adapter au mobile", "Planifier la diffusion"]
  },
  {
    title: "Doublage",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80",
    icon: Mic2,
    description:
      "Travaillez voix, intention, synchronisation et présence micro dans des conditions studio.",
    objectives: ["Maîtriser la synchro", "Interpréter différents registres", "Préparer une bande démo"]
  },
  {
    title: "Stratégie réseaux sociaux",
    image:
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=1200&q=80",
    icon: Megaphone,
    description:
      "Construisez une audience qualifiée avec une stratégie éditoriale, des formats et des indicateurs fiables.",
    objectives: ["Définir un positionnement", "Créer un calendrier éditorial", "Mesurer les KPI"]
  },
  {
    title: "IA pour création audiovisuelle",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    icon: BrainCircuit,
    description:
      "Intégrez l'IA dans l'idéation, la préproduction, le prototypage visuel et l'optimisation des contenus.",
    objectives: ["Créer des prompts utiles", "Prototyper des concepts", "Automatiser des tâches créatives"]
  },
  {
    title: "Acting",
    image:
      "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80",
    icon: Star,
    description:
      "Affinez votre jeu caméra, votre présence, votre écoute et votre capacité à incarner un rôle.",
    objectives: ["Préparer une scène", "Jouer face caméra", "Construire un portfolio acteur"]
  },
  {
    title: "Gestion de production",
    image:
      "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1200&q=80",
    icon: Briefcase,
    description:
      "Pilotez budget, planning, autorisations, équipe et livrables avec des outils professionnels.",
    objectives: ["Budgéter un projet", "Planifier un tournage", "Suivre les livrables"]
  },
  {
    title: "Production d'un EP musical en 35 jours",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80",
    icon: Music2,
    description:
      "Passez de la direction artistique à la sortie d'un EP avec une stratégie de contenu cohérente.",
    objectives: ["Finaliser les titres", "Préparer la sortie", "Créer les contenus de promotion"]
  }
];

export const fundingItems = [
  {
    title: "CPF",
    subtitle: "Compte Personnel de Formation",
    icon: BadgeEuro
  },
  {
    title: "AFDAS",
    subtitle: "Pour les professionnels de la culture",
    icon: Award
  },
  {
    title: "OPCO",
    subtitle: "Opérateurs de Compétences",
    icon: Briefcase
  },
  {
    title: "CPF + AFDAS",
    subtitle: "Financement combiné possible",
    icon: CheckCircle2
  }
];

export const audienceCards = [
  { title: "Artistes", text: "Musiciens, comédiens, réalisateurs", icon: Sparkles },
  { title: "Créateurs de contenu", text: "YouTubers, influenceurs, créateurs", icon: Camera },
  { title: "Professionnels", text: "Producteurs, chargés de production", icon: Briefcase },
  { title: "Indépendants", text: "Auto-entrepreneurs, freelances", icon: PenTool },
  { title: "Reconversion", text: "Changez de voie, réalisez vos projets", icon: Lightbulb }
];

export const stats = [
  ["+500", "Stagiaires formés"],
  ["95%", "Taux de satisfaction"],
  ["85%", "Taux de réussite à la certification"],
  ["+200", "Projets accompagnés"],
  ["4,8/5", "Avis apprenants"]
];

export const resources = [
  ["Comment développer son audience artistique", "Méthodes concrètes pour clarifier son positionnement et créer une audience engagée."],
  ["Comprendre le financement CPF", "Les étapes essentielles pour vérifier ses droits et préparer son dossier de formation."],
  ["Construire son portfolio professionnel", "Sélectionner, présenter et défendre ses projets avec une approche claire."],
  ["Utiliser l'IA dans la création audiovisuelle", "Cas d'usage pratiques pour gagner du temps sans perdre sa direction artistique."],
  ["Réussir sa stratégie de contenu", "Formats, calendrier éditorial et indicateurs pour progresser durablement."],
  ["Préparer son projet certifiant", "Comment organiser ses preuves, son pitch et son plan d'action avant l'évaluation."]
];

export const competencies = [
  "Positionnement professionnel et branding",
  "Stratégie éditoriale",
  "Création de contenu photo, vidéo et social media",
  "Développement d'audience",
  "Création assistée par IA",
  "Analyse des performances et KPI",
  "Génération de leads",
  "Monétisation d'audience",
  "Marketing d'influence",
  "Campagnes publicitaires payantes"
];

export const featureItems = [
  {
    title: "Formations intensives",
    text: "280 heures de formation en 35 jours.",
    icon: BookOpen
  },
  {
    title: "Certification reconnue",
    text: "Certification RS6702 enregistrée par France Compétences.",
    icon: Award
  },
  {
    title: "Financements possibles",
    text: "CPF, AFDAS, OPCO : cumulez vos financements.",
    icon: BadgeEuro
  },
  {
    title: "Pour tous les profils",
    text: "Artistes, intermittents, indépendants, porteurs de projets, reconversion.",
    icon: Users
  }
];

export const pageHeroImage =
  "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1600&q=80";

export const analyticsIcon = BarChart3;
export const radioIcon = Radio;
export const editIcon = Edit3;
