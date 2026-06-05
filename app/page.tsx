import AudienceSection from "@/components/AudienceSection";
import ContactForm from "@/components/ContactForm";
import FeatureBar from "@/components/FeatureBar";
import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import { fundingItems, trainingPrograms } from "@/components/data";
import { ArrowRight, CheckCircle2, ClipboardList } from "lucide-react";
import Link from "next/link";

const featuredPrograms = trainingPrograms.slice(0, 4);

export default function Home() {
  const leadProgram = trainingPrograms[5] ?? trainingPrograms[0];

  return (
    <main>
      <Hero />
      <FeatureBar />

      <section className="bg-academy-light py-20">
        <div className="container-pad">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
            <div>
              <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-academy-gold">
                Parcours intensifs
              </p>
              <h2 className="text-4xl font-black leading-tight text-academy-text sm:text-5xl">
                Choisissez un parcours, repartez avec un projet defendable.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              Les formations melangent atelier, production, strategie et preparation du dossier.
              L'objectif est de faire avancer votre projet, pas seulement suivre des cours.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
            <article className="overflow-hidden rounded border border-slate-200 bg-white shadow-xl">
              <div className="relative min-h-[460px]">
                <img
                  src={leadProgram.image}
                  alt={leadProgram.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-academy-dark via-academy-dark/35 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <span className="inline-flex rounded-full bg-academy-gold px-4 py-2 text-xs font-black uppercase text-academy-dark">
                    Formation mise en avant
                  </span>
                  <h3 className="mt-5 max-w-2xl text-3xl font-black leading-tight text-white sm:text-5xl">
                    {leadProgram.title}
                  </h3>
                  <p className="mt-4 max-w-xl leading-7 text-white/78">{leadProgram.description}</p>
                  <Link
                    href="/formations"
                    className="button-glow mt-6 inline-flex items-center gap-2 rounded bg-white px-5 py-3 text-sm font-black text-academy-dark"
                  >
                    Explorer les formations <ArrowRight size={17} />
                  </Link>
                </div>
              </div>
            </article>

            <div className="flex flex-col gap-4">
              {featuredPrograms.map((program, index) => {
                const Icon = program.icon;

                return (
                  <Link
                    key={program.title}
                    href="/formations"
                    className="group flex items-start gap-4 rounded border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-academy-gold hover:shadow-lg"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded bg-academy-gold/15 text-academy-gold transition group-hover:bg-academy-gold group-hover:text-academy-dark">
                      <Icon size={24} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">
                        Parcours 0{index + 1}
                      </p>
                      <h3 className="mt-1 text-xl font-black leading-snug text-academy-text">
                        {program.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                        {program.description}
                      </p>
                    </div>
                    <ArrowRight className="ml-auto mt-1 shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-academy-gold" size={18} />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="dark-noise overflow-hidden py-20 text-white">
        <div className="container-pad grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-academy-gold">
              Financements
            </p>
            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              Un dossier clair avant de commencer.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-academy-muted">
              CPF, AFDAS, OPCO ou financement combine : l'equipe vous aide a comprendre les
              options possibles et les pieces utiles.
            </p>
            <Link
              href="/financements"
              className="button-glow mt-8 inline-flex items-center gap-2 rounded bg-academy-gold px-5 py-3 text-sm font-black text-academy-dark"
            >
              Verifier les financements <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -left-8 top-8 hidden h-52 w-52 rounded-full border border-academy-gold/25 lg:block" />
            <div className="relative space-y-4">
              {fundingItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-5 rounded border border-white/10 bg-white/8 p-5 backdrop-blur"
                    style={{ marginLeft: `${index % 2 === 0 ? 0 : 36}px` }}
                  >
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded bg-academy-gold text-academy-dark">
                      <Icon size={26} />
                    </span>
                    <div>
                      <h3 className="text-2xl font-black">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-academy-muted">{item.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-pad grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-academy-gold">
              Methode
            </p>
            <h2 className="text-4xl font-black leading-tight text-academy-text sm:text-5xl">
              Une progression simple, semaine apres semaine.
            </h2>
          </div>
          <div className="space-y-4">
            {[
              ["01", "Diagnostiquer", "Profil, statut, projet, objectifs et financement possible."],
              ["02", "Produire", "Ateliers pratiques, contenus, livrables et retours de l'equipe."],
              ["03", "Presenter", "Dossier, pitch, preuves et prochaines actions professionnelles."]
            ].map(([number, title, text]) => (
              <div key={title} className="flex gap-5 border-b border-slate-200 pb-5 last:border-b-0">
                <span className="text-5xl font-black text-academy-gold">{number}</span>
                <div>
                  <h3 className="text-2xl font-black text-academy-text">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AudienceSection />
      <StatsSection />

      <section className="bg-academy-light py-20">
        <div className="container-pad">
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-xl sm:p-8 lg:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-academy-gold/15 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-academy-gold">
                  <ClipboardList size={16} />
                  Entretien gratuit
                </div>
                <h2 className="text-4xl font-black leading-tight text-academy-text sm:text-5xl">
                  Pret a developper votre projet artistique ?
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                  Demandez un entretien gratuit pour verifier votre profil, votre projet et vos
                  possibilites de financement.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {["Profil", "Projet", "Financement"].map((item) => (
                    <span key={item} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-black text-academy-text">
                      <CheckCircle2 size={16} className="text-academy-gold" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded border border-slate-200 bg-academy-light p-5 sm:p-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
