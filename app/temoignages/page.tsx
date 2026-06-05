import {
  ArrowRight,
  BadgeCheck,
  Clapperboard,
  Mic2,
  Music2,
  Quote,
  Sparkles,
  Star,
  TrendingUp,
  Video
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Temoignages",
  description: "Avis d'apprenants ARTIS ACADEMY."
};

const stories = [
  {
    name: "Camille D.",
    training: "Strategie reseaux sociaux",
    result: "Audience structuree et calendrier editorial lance.",
    quote: "J'avais beaucoup d'idees mais aucune organisation. Le parcours m'a aidee a transformer mon univers en plan clair.",
    icon: TrendingUp
  },
  {
    name: "Nadia M.",
    training: "Doublage",
    result: "Bande demo prete et premiers castings obtenus.",
    quote: "Les retours etaient precis et directement applicables. J'ai compris comment presenter ma voix de facon professionnelle.",
    icon: Mic2
  },
  {
    name: "Hugo L.",
    training: "Court metrage",
    result: "Projet tourne et dossier festival finalise.",
    quote: "La formation m'a force a passer de l'idee au tournage. Chaque semaine avait un objectif concret.",
    icon: Clapperboard
  },
  {
    name: "Sarah B.",
    training: "IA audiovisuelle",
    result: "Prototype visuel produit en moins d'un mois.",
    quote: "J'ai appris a utiliser l'IA comme un vrai outil de preproduction, sans perdre ma direction artistique.",
    icon: Sparkles
  },
  {
    name: "Mehdi R.",
    training: "Production EP",
    result: "EP finalise avec plan de sortie complet.",
    quote: "Le plus utile a ete la structure : finir les titres, preparer les visuels et organiser la sortie.",
    icon: Music2
  },
  {
    name: "Claire T.",
    training: "Gestion de production",
    result: "Budget, planning et equipe mieux structures.",
    quote: "Je suis repartie avec des outils simples pour piloter un projet sans tout garder dans ma tete.",
    icon: Video
  }
];

const stats = [
  ["4,8/5", "Avis apprenants"],
  ["95%", "Satisfaction"],
  ["+200", "Projets accompagnes"],
  ["85%", "Reussite certification"]
];

export default function TemoignagesPage() {
  const featured = stories[0];

  return (
    <main className="bg-academy-light pt-20">
      <section className="bg-white py-20">
        <div className="container-pad grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-academy-gold">
              Temoignages
            </p>
            <h1 className="text-5xl font-black leading-tight text-academy-text sm:text-6xl">
              Des apprenants qui passent de l'idee a l'action.
            </h1>
          </div>
          <div className="rounded border border-slate-200 bg-academy-light p-7">
            <Quote className="text-academy-gold" size={38} />
            <p className="mt-5 text-2xl font-black leading-tight text-academy-text">
              "{featured.quote}"
            </p>
            <div className="mt-6 flex items-center justify-between gap-4">
              <div>
                <p className="font-black text-academy-text">{featured.name}</p>
                <p className="text-sm font-bold text-academy-gold">{featured.training}</p>
              </div>
              <div className="flex gap-1 text-academy-gold">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={17} fill="currentColor" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="dark-noise py-10 text-white">
        <div className="container-pad grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded border border-white/10 bg-white/7 p-5 text-center">
              <p className="text-4xl font-black text-academy-gold">{value}</p>
              <p className="mt-2 text-sm font-black uppercase tracking-[0.12em] text-white/72">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container-pad">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-academy-gold">
                Retours d'experience
              </p>
              <h2 className="mt-3 text-4xl font-black text-academy-text">Parcours accompagnes</h2>
            </div>
            <p className="max-w-md leading-7 text-slate-600">
              Chaque temoignage met l'accent sur un resultat concret : production, audience,
              dossier, castings ou plan de sortie.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {stories.map(({ name, training, result, quote, icon: Icon }) => (
              <article key={name} className="flex min-h-[360px] flex-col rounded border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded bg-academy-gold/15 text-academy-gold">
                    <Icon size={24} />
                  </span>
                  <BadgeCheck className="text-academy-gold" size={22} />
                </div>
                <div className="mt-5 flex gap-1 text-academy-gold">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-5 leading-7 text-slate-600">"{quote}"</p>
                <div className="mt-auto pt-6">
                  <p className="text-lg font-black text-academy-text">{name}</p>
                  <p className="mt-1 text-sm font-bold text-academy-gold">{training}</p>
                  <p className="mt-3 rounded bg-academy-light px-4 py-3 text-sm font-bold leading-6 text-slate-700">
                    Resultat : {result}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-pad grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-academy-gold">
              Votre projet
            </p>
            <h2 className="mt-3 text-4xl font-black leading-tight text-academy-text">
              Le prochain retour d'experience peut etre le votre.
            </h2>
          </div>
          <div className="rounded border border-slate-200 bg-academy-light p-7">
            <p className="text-lg leading-8 text-slate-600">
              Si vous avez une idee, un projet en cours ou une activite creative a structurer,
              un entretien permet de verifier le bon parcours et les financements possibles.
            </p>
            <Link
              href="/contact"
              className="button-glow mt-6 inline-flex items-center gap-2 rounded bg-academy-dark px-5 py-3 text-sm font-black text-white"
            >
              Demander un entretien <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
