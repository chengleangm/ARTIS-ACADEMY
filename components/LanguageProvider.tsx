"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";

type Language = "fr" | "en";

type LanguageContextValue = {
  language: Language;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const translations: Record<string, string> = {
  "Formations": "Training",
  "Certification RS6702": "RS6702 Certification",
  "Financements": "Funding",
  "À propos": "About",
  "Ressources": "Resources",
  "Témoignages": "Testimonials",
  "Contact": "Contact",
  "Se connecter": "Login",
  "Demander un entretien": "Request an interview",
  "Formations professionnelles pour artistes & créateurs": "Professional training for artists & creators",
  "Développez votre carrière artistique grâce au": "Develop your artistic career through",
  "contenu": "content",
  "et aux": "and",
  "réseaux sociaux": "social media",
  "Formations intensives de 35 jours (280h) pour artistes, créateurs et professionnels de l'audiovisuel. Préparez la certification RS6702, développez votre audience et structurez votre activité.": "Intensive 35-day training programs (280h) for artists, creators and audiovisual professionals. Prepare for RS6702 certification, grow your audience and structure your activity.",
  "Découvrir les formations": "Discover training programs",
  "Voir la vidéo": "Watch the video",
  "Certification visée": "Target certification",
  "Développer son activité professionnelle grâce au marketing de contenu et aux réseaux sociaux.": "Develop a professional activity through content marketing and social media.",
  "Enregistrée par France Compétences": "Registered by France Compétences",
  "Enregistrement : 19/07/2024": "Registration: 19/07/2024",
  "Échéance : 19/07/2026": "Expiry: 19/07/2026",
  "En savoir plus sur la certification": "Learn more about the certification",
  "Formations intensives": "Intensive training",
  "280 heures de formation en 35 jours.": "280 hours of training over 35 days.",
  "Certification reconnue": "Recognized certification",
  "Certification RS6702 enregistrée par France Compétences.": "RS6702 certification registered by France Compétences.",
  "Financements possibles": "Funding available",
  "CPF, AFDAS, OPCO : cumulez vos financements.": "CPF, AFDAS, OPCO: combine your funding options.",
  "Pour tous les profils": "For every profile",
  "Artistes, intermittents, indépendants, porteurs de projets, reconversion.": "Artists, intermittent workers, freelancers, project holders and career changers.",
  "Nos formations": "Our training programs",
  "Des parcours professionnalisants de 35 jours (280h) construits autour de votre projet artistique.": "Professional 35-day programs (280h) built around your artistic project.",
  "Voir toutes les formations": "View all training programs",
  "Nos formations sont éligibles à plusieurs dispositifs.": "Our training programs are eligible for several funding schemes.",
  "Nous vous accompagnons dans l'identification du bon financement et la préparation de votre dossier.": "We help you identify the right funding option and prepare your application.",
  "En savoir plus sur les financements": "Learn more about funding",
  "À qui s'adressent nos formations ?": "Who are our training programs for?",
  "Artistes": "Artists",
  "Musiciens, comédiens, réalisateurs": "Musicians, actors, directors",
  "Créateurs de contenu": "Content creators",
  "YouTubers, influenceurs, créateurs": "YouTubers, influencers, creators",
  "Professionnels": "Professionals",
  "Producteurs, chargés de production": "Producers, production managers",
  "Indépendants": "Freelancers",
  "Auto-entrepreneurs, freelances": "Self-employed professionals and freelancers",
  "Reconversion": "Career change",
  "Changez de voie, réalisez vos projets": "Change direction and bring your projects to life",
  "+500 Stagiaires formés": "+500 trainees trained",
  "95% Taux de satisfaction": "95% satisfaction rate",
  "85% Taux de réussite à la certification": "85% certification success rate",
  "+200 Projets accompagnés": "+200 projects supported",
  "4,8/5 Avis apprenants": "4.8/5 learner reviews",
  "Prêt à développer votre projet artistique ?": "Ready to develop your artistic project?",
  "Demandez un entretien gratuit pour vérifier votre profil, votre projet et vos possibilités de financement.": "Request a free interview to review your profile, your project and your funding options.",
  "Nom complet": "Full name",
  "Email": "Email",
  "Téléphone": "Phone",
  "Formation souhaitée": "Desired training",
  "Financement souhaité": "Desired funding",
  "Message": "Message",
  "Faire vérifier mon financement": "Check my funding options",
  "Objectifs": "Objectives",
  "35 jours": "35 days",
  "Un format intensif pour avancer vite, avec une progression claire chaque semaine.": "An intensive format to move fast, with clear weekly progress.",
  "280h": "280h",
  "Des ateliers pratiques, du coaching, de la production et des revues de projet.": "Practical workshops, coaching, production work and project reviews.",
  "Projet certifiant": "Certification project",
  "Vous repartez avec un livrable défendable et une stratégie de développement.": "You leave with a defensible deliverable and a development strategy.",
  "Trouvez la formation adaptée à votre projet": "Find the training program that fits your project",
  "Une certification enregistrée par France Compétences, avec une échéance au 19/07/2026.": "A certification registered by France Compétences, valid until 19/07/2026.",
  "Compétences évaluées": "Assessed skills",
  "Processus": "Process",
  "Diagnostic, formation, production du projet, préparation du dossier et passage devant jury.": "Diagnosis, training, project production, application preparation and jury presentation.",
  "Méthode d'évaluation": "Assessment method",
  "Mise en situation professionnelle, dossier de preuves, présentation orale et analyse de résultats.": "Professional simulation, evidence portfolio, oral presentation and results analysis.",
  "Validité": "Validity",
  "Certification enregistrée le 19/07/2024, échéance d'enregistrement au 19/07/2026.": "Certification registered on 19/07/2024, registration expiry on 19/07/2026.",
  "Préparer votre parcours certifiant": "Prepare your certification pathway",
  "Activez les bons dispositifs pour financer votre formation": "Activate the right funding schemes for your training",
  "CPF, AFDAS, OPCO ou financement combiné : notre équipe vous aide à constituer un dossier clair.": "CPF, AFDAS, OPCO or combined funding: our team helps you build a clear application.",
  "Critères d'éligibilité": "Eligibility criteria",
  "Comment candidater": "How to apply",
  "Accompagnement": "Support",
  "Une académie pour professionnaliser les artistes et créateurs": "An academy to professionalize artists and creators",
  "Mission": "Mission",
  "Vision": "Vision",
  "Qui nous aidons": "Who we help",
  "Pourquoi ARTIS ACADEMY ?": "Why ARTIS ACADEMY?",
  "Notre équipe": "Our team",
  "Guides pratiques pour créateurs ambitieux": "Practical guides for ambitious creators",
  "Lire l'article": "Read article",
  "Des apprenants passés à l'action": "Learners who took action",
  "Déposez votre candidature ou demandez un entretien": "Submit your application or request an interview",
  "Adresse": "Address",
  "FAQ": "FAQ",
  "Combien dure une formation ?": "How long does a training program last?",
  "Puis-je financer ma formation ?": "Can I fund my training?",
  "L'entretien est-il obligatoire ?": "Is the interview required?",
  "Accédez à votre espace apprenant.": "Access your learner area.",
  "Mot de passe": "Password",
  "Connexion": "Sign in",
  "Mot de passe oublié ?": "Forgot password?",
  "Écriture & réalisation de court métrage": "Short film writing & directing",
  "Passez de l'idée au tournage avec une méthode complète d'écriture, découpage, direction et postproduction.": "Move from idea to shoot with a complete method for writing, shot breakdown, directing and post-production.",
  "Écriture & réalisation de long métrage": "Feature film writing & directing",
  "Structurez un projet ambitieux, son univers narratif, son plan de production et sa stratégie de présentation.": "Structure an ambitious project, its narrative world, production plan and presentation strategy.",
  "Création de série télévisée": "TV series creation",
  "Développez une bible, des personnages récurrents et une mécanique d'épisodes solide.": "Develop a series bible, recurring characters and a strong episode engine.",
  "Création de web-série": "Web series creation",
  "Créez un format agile conçu pour les plateformes sociales, avec une ligne éditoriale claire.": "Create an agile format designed for social platforms with a clear editorial line.",
  "Doublage": "Dubbing",
  "Travaillez voix, intention, synchronisation et présence micro dans des conditions studio.": "Work on voice, intention, synchronization and microphone presence in studio conditions.",
  "Stratégie réseaux sociaux": "Social media strategy",
  "Construisez une audience qualifiée avec une stratégie éditoriale, des formats et des indicateurs fiables.": "Build a qualified audience with an editorial strategy, strong formats and reliable metrics.",
  "IA pour création audiovisuelle": "AI for audiovisual creation",
  "Intégrez l'IA dans l'idéation, la préproduction, le prototypage visuel et l'optimisation des contenus.": "Integrate AI into ideation, pre-production, visual prototyping and content optimization.",
  "Affinez votre jeu caméra, votre présence, votre écoute et votre capacité à incarner un rôle.": "Refine your camera acting, presence, listening skills and ability to embody a role.",
  "Gestion de production": "Production management",
  "Pilotez budget, planning, autorisations, équipe et livrables avec des outils professionnels.": "Manage budgets, schedules, permissions, teams and deliverables with professional tools.",
  "Production d'un EP musical en 35 jours": "Produce a music EP in 35 days",
  "Passez de la direction artistique à la sortie d'un EP avec une stratégie de contenu cohérente.": "Move from artistic direction to EP release with a coherent content strategy.",
  "Compte Personnel de Formation": "Personal Training Account",
  "Pour les professionnels de la culture": "For culture professionals",
  "Opérateurs de Compétences": "Skills operators",
  "Financement combiné possible": "Combined funding available",
  "Stagiaires formés": "Trainees trained",
  "Taux de satisfaction": "Satisfaction rate",
  "Taux de réussite à la certification": "Certification success rate",
  "Projets accompagnés": "Projects supported",
  "Avis apprenants": "Learner reviews",
  "À définir": "To be defined",
  "Formations professionnelles pour artistes, créateurs et professionnels de l'audiovisuel.": "Professional training for artists, creators and audiovisual professionals.",
  "Navigation": "Navigation",
  "Entretiens d'admission sur rendez-vous": "Admission interviews by appointment",
  "Tous droits réservés.": "All rights reserved.",
  "CPF — Compte Personnel de Formation": "CPF - Personal Training Account",
  "AFDAS — Pour les professionnels de la culture": "AFDAS - For culture professionals",
  "OPCO — Opérateurs de Compétences": "OPCO - Skills operators",
  "CPF + AFDAS — Financement combiné possible": "CPF + AFDAS - Combined funding available",
  "Positionnement professionnel et branding": "Professional positioning and branding",
  "Stratégie éditoriale": "Editorial strategy",
  "Création de contenu photo, vidéo et social media": "Photo, video and social media content creation",
  "Développement d'audience": "Audience development",
  "Création assistée par IA": "AI-assisted creation",
  "Analyse des performances et KPI": "Performance and KPI analysis",
  "Génération de leads": "Lead generation",
  "Monétisation d'audience": "Audience monetization",
  "Marketing d'influence": "Influencer marketing",
  "Campagnes publicitaires payantes": "Paid advertising campaigns",
  "Comment développer son audience artistique": "How to develop an artistic audience",
  "Comprendre le financement CPF": "Understanding CPF funding",
  "Construire son portfolio professionnel": "Build a professional portfolio",
  "Utiliser l'IA dans la création audiovisuelle": "Use AI in audiovisual creation",
  "Réussir sa stratégie de contenu": "Build a successful content strategy",
  "Préparer son projet certifiant": "Prepare your certification project"
};

const reverseTranslations = Object.fromEntries(
  Object.entries(translations).map(([fr, en]) => [en, fr])
);

const ignoredTags = new Set(["SCRIPT", "STYLE", "NOSCRIPT"]);

function translateText(text: string, dictionary: Record<string, string>) {
  let nextText = text;
  const entries = Object.entries(dictionary).sort((a, b) => b[0].length - a[0].length);

  for (const [source, target] of entries) {
    if (/^[A-Za-z]+$/.test(source) && source.length <= 3) {
      const escapedSource = source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      nextText = nextText.replace(
        new RegExp(`(^|[^A-Za-z0-9])(${escapedSource})(?=$|[^A-Za-z0-9])`, "g"),
        (_, prefix) => `${prefix}${target}`
      );
    } else {
      nextText = nextText.replaceAll(source, target);
    }
  }

  return nextText;
}

function translatePage(language: Language) {
  const dictionary = language === "en" ? translations : reverseTranslations;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];

  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const parent = node.parentElement;

    if (!parent || ignoredTags.has(parent.tagName)) {
      continue;
    }

    textNodes.push(node);
  }

  textNodes.forEach((node) => {
    const translated = translateText(node.nodeValue ?? "", dictionary);

    if (translated !== node.nodeValue) {
      node.nodeValue = translated;
    }
  });

  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
    "input[placeholder], textarea[placeholder]"
  ).forEach((field) => {
    field.placeholder = translateText(field.placeholder, dictionary);
  });

  document.querySelectorAll<HTMLOptionElement>("option").forEach((option) => {
    option.textContent = translateText(option.textContent ?? "", dictionary);
  });
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr");
  const pathname = usePathname();

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("artis-language");

    if (savedLanguage === "en" || savedLanguage === "fr") {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("artis-language", language);

    const timer = window.setTimeout(() => translatePage(language), 60);

    return () => window.clearTimeout(timer);
  }, [language, pathname]);

  const value = useMemo(
    () => ({
      language,
      toggleLanguage: () => setLanguage((current) => (current === "fr" ? "en" : "fr"))
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
