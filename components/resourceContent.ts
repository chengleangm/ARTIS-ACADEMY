import {
  BrainCircuit,
  ClipboardCheck,
  FileText,
  FolderOpen,
  Lightbulb,
  Sparkles
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ResourceArticle = {
  slug: string;
  title: string;
  text: string;
  tag: string;
  readTime: string;
  icon: LucideIcon;
  sections: Array<{
    title: string;
    body: string;
  }>;
  checklist: string[];
};

export const categories: Array<{
  label: string;
  slug: string;
  icon: LucideIcon;
}> = [
  { label: "Audience", slug: "developper-audience-artistique", icon: Sparkles },
  { label: "Financement", slug: "comprendre-financement-cpf", icon: FileText },
  { label: "Portfolio", slug: "construire-portfolio-professionnel", icon: FolderOpen },
  { label: "Certification", slug: "preparer-projet-certifiant", icon: ClipboardCheck },
  { label: "IA creative", slug: "utiliser-ia-creation-audiovisuelle", icon: BrainCircuit }
];

export const featuredResource: ResourceArticle = {
  slug: "strategie-contenu-7-jours",
  title: "Construire une strategie de contenu claire en 7 jours",
  text: "Un guide rapide pour clarifier votre positionnement, organiser vos idees et transformer votre projet artistique en calendrier editorial.",
  tag: "Guide pratique",
  readTime: "12 min",
  icon: Lightbulb,
  sections: [
    {
      title: "Jour 1-2 : clarifier le message",
      body: "Commencez par definir ce que vous voulez que le public comprenne en moins de dix secondes : votre univers, votre promesse et le type de transformation que votre contenu propose."
    },
    {
      title: "Jour 3-5 : organiser les formats",
      body: "Choisissez trois formats repetables : un format pedagogique, un format preuve/projet et un format coulisses. Cette base rend la production plus simple et plus reguliere."
    },
    {
      title: "Jour 6-7 : publier et mesurer",
      body: "Preparez un calendrier simple, publiez vos premiers contenus, puis mesurez les signaux utiles : sauvegardes, messages, commentaires qualifies et prises de contact."
    }
  ],
  checklist: [
    "Une phrase claire pour presenter votre projet",
    "Trois piliers de contenu",
    "Un calendrier editorial sur deux semaines",
    "Deux indicateurs a suivre chaque semaine"
  ]
};

export const resourceArticles: ResourceArticle[] = [
  featuredResource,
  {
    slug: "developper-audience-artistique",
    title: "Comment developper son audience artistique",
    text: "Methodes concretes pour clarifier son positionnement et creer une audience engagee.",
    tag: "Audience",
    readTime: "8 min",
    icon: Sparkles,
    sections: [
      {
        title: "Partir d'un public precis",
        body: "Une audience se construit plus vite quand vous savez a qui vous parlez. Decrivez les personnes concernees, leurs attentes, leurs blocages et les plateformes ou elles passent du temps."
      },
      {
        title: "Creer une presence reconnaissable",
        body: "Repetez des formats, des themes et une tonalite. La coherence aide le public a comprendre pourquoi il doit vous suivre et revenir."
      }
    ],
    checklist: ["Public cible defini", "Trois formats recurrents", "Bio claire", "Rythme de publication realiste"]
  },
  {
    slug: "comprendre-financement-cpf",
    title: "Comprendre le financement CPF",
    text: "Les etapes essentielles pour verifier ses droits et preparer son dossier de formation.",
    tag: "Financement",
    readTime: "7 min",
    icon: FileText,
    sections: [
      {
        title: "Verifier les droits disponibles",
        body: "Avant de choisir un parcours, verifiez le montant disponible et les conditions d'eligibilite. Cela evite de construire un dossier incomplet."
      },
      {
        title: "Relier formation et projet",
        body: "Le financement fonctionne mieux quand la formation est clairement reliee a un objectif professionnel, un changement d'activite ou une montee en competence."
      }
    ],
    checklist: ["Droits consultes", "Objectif professionnel formule", "Dates possibles notees", "Pieces justificatives preparees"]
  },
  {
    slug: "construire-portfolio-professionnel",
    title: "Construire son portfolio professionnel",
    text: "Selectionner, presenter et defendre ses projets avec une approche claire.",
    tag: "Portfolio",
    readTime: "9 min",
    icon: FolderOpen,
    sections: [
      {
        title: "Selectionner moins, mais mieux",
        body: "Un portfolio efficace ne montre pas tout. Il montre les projets les plus lisibles, les plus coherents avec votre objectif et les plus faciles a expliquer."
      },
      {
        title: "Presenter le contexte",
        body: "Pour chaque projet, ajoutez le probleme, votre role, la solution, les outils et le resultat. Cette structure rend votre travail plus credible."
      }
    ],
    checklist: ["5 projets maximum", "Role precise", "Resultats visibles", "Contact facile a trouver"]
  },
  {
    slug: "utiliser-ia-creation-audiovisuelle",
    title: "Utiliser l'IA dans la creation audiovisuelle",
    text: "Cas d'usage pratiques pour gagner du temps sans perdre sa direction artistique.",
    tag: "IA creative",
    readTime: "10 min",
    icon: BrainCircuit,
    sections: [
      {
        title: "Utiliser l'IA comme assistant",
        body: "L'IA peut aider a explorer des pistes, reformuler, organiser un plan ou produire des variations. Elle ne remplace pas la direction artistique."
      },
      {
        title: "Garder une intention claire",
        body: "Chaque prompt doit contenir l'objectif, le public, le ton, les contraintes et le format attendu. Plus l'intention est claire, plus la sortie est exploitable."
      }
    ],
    checklist: ["Objectif du prompt defini", "Contraintes listees", "Resultat relu", "Direction artistique conservee"]
  },
  {
    slug: "reussir-strategie-contenu",
    title: "Reussir sa strategie de contenu",
    text: "Formats, calendrier editorial et indicateurs pour progresser durablement.",
    tag: "Strategie",
    readTime: "8 min",
    icon: Lightbulb,
    sections: [
      {
        title: "Construire des formats repetables",
        body: "Les meilleurs contenus ne dependent pas de l'inspiration permanente. Ils reposent sur des formats que vous pouvez reproduire et ameliorer."
      },
      {
        title: "Mesurer les bons signaux",
        body: "Ne regardez pas seulement les vues. Suivez les conversations, les demandes, les sauvegardes et les actions qui rapprochent votre public de votre projet."
      }
    ],
    checklist: ["Piliers editoriaux", "Formats repetables", "Calendrier simple", "Indicateurs utiles"]
  },
  {
    slug: "preparer-projet-certifiant",
    title: "Preparer son projet certifiant",
    text: "Comment organiser ses preuves, son pitch et son plan d'action avant l'evaluation.",
    tag: "Certification",
    readTime: "11 min",
    icon: ClipboardCheck,
    sections: [
      {
        title: "Organiser les preuves",
        body: "Un projet certifiant doit montrer la demarche, les choix, les resultats et l'analyse. Gardez les traces de vos decisions au fur et a mesure."
      },
      {
        title: "Preparer le pitch",
        body: "Votre presentation doit expliquer le probleme, l'objectif, la methode, les resultats et les prochaines actions. L'ordre compte autant que le contenu."
      }
    ],
    checklist: ["Dossier structure", "Preuves rangees", "Pitch repete", "Plan d'action finalise"]
  }
];

export function getResourceBySlug(slug: string) {
  return resourceArticles.find((article) => article.slug === slug);
}
