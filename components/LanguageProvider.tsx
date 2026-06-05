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
  "Préparer son projet certifiant": "Prepare your certification project",
  "A propos": "About",
  "Temoignages": "Testimonials",
  "Telephone": "Phone",
  "Pret a commencer ?": "Ready to start?",
  "Une bibliotheque pour avancer entre deux sessions.": "A library to move forward between sessions.",
  "Guides, checklists et methodes pour clarifier votre strategie, preparer votre financement et rendre votre projet plus professionnel.": "Guides, checklists and methods to clarify your strategy, prepare your funding and make your project more professional.",
  "Rechercher un guide, un financement, une strategie...": "Search for a guide, funding, a strategy...",
  "Appuyez sur Entree pour ouvrir le premier resultat. La recherche filtre par titre, categorie et description.": "Press Enter to open the first result. Search filters by title, category and description.",
  "Lire le guide": "Read guide",
  "Guides recents": "Recent guides",
  "resultats": "results",
  "Aucun guide trouve": "No guide found",
  "Essayez avec un autre mot-cle comme CPF, audience ou portfolio.": "Try another keyword like CPF, audience or portfolio.",
  "Besoin d'un plan clair ?": "Need a clear plan?",
  "Passez des ressources a l'action.": "Turn resources into action.",
  "Construire une strategie de contenu claire en 7 jours": "Build a clear content strategy in 7 days",
  "Un guide rapide pour clarifier votre positionnement, organiser vos idees et transformer votre projet artistique en calendrier editorial.": "A quick guide to clarify your positioning, organize your ideas and turn your artistic project into an editorial calendar.",
  "Guide pratique": "Practical guide",
  "Comment developper son audience artistique": "How to develop an artistic audience",
  "Methodes concretes pour clarifier son positionnement et creer une audience engagee.": "Concrete methods to clarify your positioning and build an engaged audience.",
  "Les etapes essentielles pour verifier ses droits et preparer son dossier de formation.": "The essential steps to check your rights and prepare your training application.",
  "Selectionner, presenter et defendre ses projets avec une approche claire.": "Select, present and defend your projects with a clear approach.",
  "Utiliser l'IA dans la creation audiovisuelle": "Use AI in audiovisual creation",
  "Cas d'usage pratiques pour gagner du temps sans perdre sa direction artistique.": "Practical use cases to save time without losing your artistic direction.",
  "Reussir sa strategie de contenu": "Build a successful content strategy",
  "Formats, calendrier editorial et indicateurs pour progresser durablement.": "Formats, editorial calendar and indicators to make sustainable progress.",
  "Preparer son projet certifiant": "Prepare your certification project",
  "Comment organiser ses preuves, son pitch et son plan d'action avant l'evaluation.": "How to organize your evidence, pitch and action plan before assessment.",
  "IA creative": "Creative AI",
  "Strategie": "Strategy",
  "Validez vos competences en marketing de contenu et reseaux sociaux": "Validate your skills in content marketing and social media",
  "Une certification enregistree par France Competences pour structurer votre activite, developper votre audience et presenter un projet professionnel solide.": "A certification registered by France Competences to structure your activity, grow your audience and present a solid professional project.",
  "Certification visee": "Target certification",
  "Enregistrement": "Registration",
  "Echeance": "Expiry",
  "Developper son activite professionnelle grace au marketing de contenu et aux reseaux sociaux.": "Develop your professional activity through content marketing and social media.",
  "Competences evaluees": "Assessed skills",
  "Les blocs ci-dessous structurent les preuves attendues pendant le parcours certifiant.": "The blocks below structure the evidence expected during the certification pathway.",
  "Un parcours certifiant clair": "A clear certification pathway",
  "Chaque etape vous aide a transformer vos competences en preuves concretes, lisibles et defendables devant jury.": "Each step helps you turn your skills into concrete, readable evidence you can defend before the jury.",
  "Preparer votre parcours certifiant": "Prepare your certification pathway",
  "Verifiez votre eligibilite, votre projet et votre calendrier avec l'equipe pedagogique.": "Check your eligibility, project and schedule with the teaching team.",
  "Evaluation": "Assessment",
  "Validite": "Validity",
  "Trouvez le bon montage pour financer votre formation": "Find the right funding setup for your training",
  "CPF, AFDAS, OPCO ou financement combine : ARTIS ACADEMY vous aide a identifier la meilleure option et a construire un dossier clair.": "CPF, AFDAS, OPCO or combined funding: ARTIS ACADEMY helps you identify the best option and build a clear application.",
  "Financement combine": "Combined funding",
  "Accompagnement dossier": "Application support",
  "Notre equipe vous aide a choisir le dispositif coherent avec votre statut, vos droits et votre calendrier.": "Our team helps you choose the scheme that fits your status, rights and schedule.",
  "Options de financement": "Funding options",
  "Chaque profil est different. Ces dispositifs peuvent etre mobilises seuls ou combines selon votre situation.": "Every profile is different. These schemes can be used alone or combined depending on your situation.",
  "Comment le dossier avance": "How the application moves forward",
  "Un parcours simple pour eviter les blocages administratifs et presenter un dossier propre.": "A simple path to avoid administrative blockers and present a clean application.",
  "Faire verifier mon financement": "Check my funding",
  "Envoyez votre situation et nous vous aidons a identifier les options possibles avant de demarrer.": "Send your situation and we will help identify possible options before you start.",
  "Une academie pour transformer les talents creatifs en projets professionnels.": "An academy that turns creative talent into professional projects.",
  "Former des createurs capables de produire, diffuser et defendre leurs projets avec methode.": "Train creators who can produce, share and defend their projects with method.",
  "Permettre aux artistes de construire une carriere durable grace au contenu et au digital.": "Help artists build a sustainable career through content and digital tools.",
  "Artistes, createurs, independants, intermittents, professionnels et profils en reconversion.": "Artists, creators, freelancers, intermittent workers, professionals and career changers.",
  "Notre difference": "Our difference",
  "Une methode construite pour avancer, pas seulement apprendre": "A method built to move forward, not just learn",
  "L'objectif n'est pas d'empiler des cours. L'objectif est de rendre votre projet clair, credible et pret a etre presente.": "The goal is not to stack courses. The goal is to make your project clear, credible and ready to present.",
  "Voir les formations": "View training programs",
  "Comment nous accompagnons un projet": "How we support a project",
  "Une progression simple, du diagnostic au projet presente devant un interlocuteur professionnel.": "A simple progression from diagnosis to a project presented to a professional contact.",
  "Une equipe autour du parcours": "A team around the pathway",
  "Les roles sont organises pour couvrir les besoins pedagogiques, administratifs et professionnels du projet.": "Roles are organized to cover the educational, administrative and professional needs of the project.",
  "Un point de contact clair pour faire avancer le parcours avec methode.": "A clear point of contact to move the pathway forward with method.",
  "Prochaine etape": "Next step",
  "Parlons de votre projet artistique.": "Let's talk about your artistic project.",
  "Des apprenants qui passent de l'idee a l'action.": "Learners who move from idea to action.",
  "Retours d'experience": "Experience feedback",
  "Parcours accompagnes": "Supported pathways",
  "Chaque temoignage met l'accent sur un resultat concret : production, audience, dossier, castings ou plan de sortie.": "Each testimonial focuses on a concrete result: production, audience, application, castings or release plan.",
  "Resultat :": "Outcome:",
  "Votre projet": "Your project",
  "Le prochain retour d'experience peut etre le votre.": "The next success story can be yours.",
  "Si vous avez une idee, un projet en cours ou une activite creative a structurer, un entretien permet de verifier le bon parcours et les financements possibles.": "If you have an idea, a project in progress or a creative activity to structure, an interview helps check the right pathway and possible funding.",
  "Parlez-nous de votre projet artistique.": "Tell us about your artistic project.",
  "Demandez un entretien pour valider votre profil, comprendre vos options de financement et choisir le parcours le plus coherent.": "Request an interview to validate your profile, understand your funding options and choose the most coherent pathway.",
  "Reponse rapide": "Fast response",
  "Une premiere orientation apres lecture de votre demande.": "An initial orientation after reviewing your request.",
  "Dossier clair": "Clear application",
  "Nous vous indiquons les informations utiles a preparer.": "We tell you which useful information to prepare.",
  "Demande d'entretien": "Interview request",
  "Envoyer ma demande": "Send my request",
  "Pour une question generale ou un dossier en cours.": "For a general question or an application in progress.",
  "Disponible pour orienter votre demande.": "Available to direct your request.",
  "Entretiens d'admission sur rendez-vous.": "Admission interviews by appointment.",
  "Comment ca se passe": "How it works",
  "Trois etapes simples pour passer d'une demande floue a un parcours possible.": "Three simple steps to move from an unclear request to a possible pathway.",
  "Questions frequentes avant un entretien.": "Common questions before an interview.",
  "Envoyez votre demande aujourd'hui.": "Send your request today.",
  "Remonter au formulaire": "Back to the form",
  "Parcours intensifs": "Intensive pathways",
  "Choisissez un parcours, repartez avec un projet defendable.": "Choose a pathway and leave with a defensible project.",
  "Les formations melangent atelier, production, strategie et preparation du dossier. L'objectif est de faire avancer votre projet, pas seulement suivre des cours.": "The training programs combine workshops, production, strategy and application preparation. The goal is to move your project forward, not just attend classes.",
  "Formation mise en avant": "Featured training",
  "Explorer les formations": "Explore training programs",
  "Parcours": "Pathway",
  "Un dossier clair avant de commencer.": "A clear application before you start.",
  "CPF, AFDAS, OPCO ou financement combine : l'equipe vous aide a comprendre les options possibles et les pieces utiles.": "CPF, AFDAS, OPCO or combined funding: the team helps you understand possible options and useful documents.",
  "Verifier les financements": "Check funding options",
  "Methode": "Method",
  "Une progression simple, semaine apres semaine.": "Simple progress, week after week.",
  "Diagnostiquer": "Diagnose",
  "Profil, statut, projet, objectifs et financement possible.": "Profile, status, project, goals and possible funding.",
  "Produire": "Produce",
  "Ateliers pratiques, contenus, livrables et retours de l'equipe.": "Practical workshops, content, deliverables and team feedback.",
  "Presenter": "Present",
  "Dossier, pitch, preuves et prochaines actions professionnelles.": "Application, pitch, evidence and next professional actions.",
  "Public": "Audience",
  "Des profils differents, un meme besoin : clarifier le projet.": "Different profiles, one same need: clarify the project.",
  "Les parcours s'adaptent aux artistes, createurs, independants et professionnels qui veulent rendre leur activite plus lisible.": "The pathways adapt to artists, creators, freelancers and professionals who want to make their activity clearer.",
  "Resultats": "Results",
  "Des preuves simples, pas du discours.": "Simple proof, not empty claims.",
  "Les chiffres donnent un apercu du volume accompagne et de la satisfaction des apprenants.": "The numbers give a view of the supported volume and learner satisfaction.",
  "Entretien gratuit": "Free interview",
  "Pret a developper votre projet artistique ?": "Ready to develop your artistic project?",
  "Demandez un entretien gratuit pour verifier votre profil, votre projet et vos possibilites de financement.": "Request a free interview to check your profile, your project and your funding options.",
  "Profil": "Profile",
  "Projet": "Project",
  "Financement": "Funding"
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
