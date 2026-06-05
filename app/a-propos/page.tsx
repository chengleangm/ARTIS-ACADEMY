import SectionTitle from "@/components/SectionTitle";
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Compass,
  FileText,
  Handshake,
  Lightbulb,
  Route,
  Sparkles,
  Target,
  Users
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "A propos",
  description: "Mission, vision et valeurs d'ARTIS ACADEMY."
};

const principles = [
  {
    title: "Projet avant theorie",
    text: "Chaque apprentissage doit servir un livrable, une strategie ou une decision concrete.",
    icon: Target
  },
  {
    title: "Creativite structuree",
    text: "Nous aidons les talents a transformer une intuition artistique en activite lisible.",
    icon: Sparkles
  },
  {
    title: "Accompagnement complet",
    text: "Pedagogie, certification, financement et presentation professionnelle avancent ensemble.",
    icon: Handshake
  }
];

const timeline = [
  ["01", "Diagnostiquer", "Comprendre le profil, le projet, les contraintes et les objectifs."],
  ["02", "Structurer", "Clarifier le positionnement, le contenu, les preuves et le plan d'action."],
  ["03", "Produire", "Travailler sur des livrables defendables et adaptes au monde professionnel."],
  ["04", "Presenter", "Preparer le dossier, le pitch, la certification et les prochaines etapes."]
];

const roles: Array<[string, LucideIcon]> = [
  ["Direction pedagogique", BookOpenCheck],
  ["Referent certification", Award],
  ["Coach projet", Compass],
  ["Responsable financement", FileText]
];

export default function AboutPage() {
  return (
    <main className="bg-academy-light pt-20">
      <section className="overflow-hidden bg-white py-20">
        <div className="container-pad">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-academy-gold">
                A propos
              </p>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">
                ARTIS ACADEMY
              </p>
            </div>
            <h1 className="text-5xl font-black leading-[0.98] text-academy-text sm:text-6xl lg:text-7xl">
              Une academie pour transformer les talents creatifs en projets professionnels.
            </h1>
          </div>

          <div className="mt-12 grid gap-6 border-y border-slate-200 py-8 md:grid-cols-3">
            {[
              ["Mission", "Former des createurs capables de produire, diffuser et defendre leurs projets avec methode."],
              ["Vision", "Permettre aux artistes de construire une carriere durable grace au contenu et au digital."],
              ["Public", "Artistes, createurs, independants, intermittents, professionnels et profils en reconversion."]
            ].map(([title, text]) => (
              <div key={title}>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-academy-gold">{title}</p>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-noise py-20 text-white">
        <div className="container-pad grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionTitle
              align="left"
              light
              eyebrow="Notre difference"
              title="Une methode construite pour avancer, pas seulement apprendre"
              subtitle="L'objectif n'est pas d'empiler des cours. L'objectif est de rendre votre projet clair, credible et pret a etre presente."
            />
            <Link
              href="/formations"
              className="button-glow mt-8 inline-flex items-center gap-2 rounded bg-academy-gold px-5 py-3 text-sm font-black text-academy-dark"
            >
              Voir les formations <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-5">
            {principles.map(({ title, text, icon: Icon }, index) => (
              <article key={title} className="rounded border border-white/10 bg-white/7 p-6">
                <div className="flex gap-5">
                  <span className="text-5xl font-black text-academy-gold/40">
                    0{index + 1}
                  </span>
                  <div>
                    <Icon className="mb-4 text-academy-gold" size={28} />
                    <h2 className="text-2xl font-black">{title}</h2>
                    <p className="mt-3 leading-7 text-academy-muted">{text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-academy-light py-20">
        <div className="container-pad">
          <SectionTitle
            title="Comment nous accompagnons un projet"
            subtitle="Une progression simple, du diagnostic au projet presente devant un interlocuteur professionnel."
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-4">
            {timeline.map(([number, title, text]) => (
              <article key={title} className="relative rounded border border-slate-200 bg-white p-6">
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-5xl font-black text-academy-gold">{number}</span>
                  <Route className="text-slate-300" size={28} />
                </div>
                <h2 className="text-2xl font-black text-academy-text">{title}</h2>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-pad grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionTitle
              align="left"
              title="Une equipe autour du parcours"
              subtitle="Les roles sont organises pour couvrir les besoins pedagogiques, administratifs et professionnels du projet."
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {roles.map(([role, Icon]) => (
              <div key={role as string} className="rounded border border-slate-200 bg-academy-light p-6">
                <span className="mb-5 grid h-12 w-12 place-items-center rounded bg-academy-gold/15 text-academy-gold">
                  <Icon size={25} />
                </span>
                <h2 className="text-lg font-black text-academy-text">{role}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Un point de contact clair pour faire avancer le parcours avec methode.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-noise py-16 text-white">
        <div className="container-pad flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-academy-gold">
              Prochaine etape
            </p>
            <h2 className="mt-3 text-3xl font-black">Parlons de votre projet artistique.</h2>
          </div>
          <Link
            href="/contact"
            className="button-glow inline-flex items-center justify-center gap-2 rounded bg-academy-gold px-6 py-4 text-sm font-black text-academy-dark"
          >
            Demander un entretien <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
