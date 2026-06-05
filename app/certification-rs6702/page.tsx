import ContactForm from "@/components/ContactForm";
import SectionTitle from "@/components/SectionTitle";
import { competencies } from "@/components/data";
import {
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  ShieldCheck
} from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certification RS6702",
  description: "Certification RS6702 : competences, evaluation, processus et dates de validite."
};

const pathway = [
  {
    title: "Processus",
    text: "Diagnostic, formation, production du projet, preparation du dossier et passage devant jury.",
    icon: ClipboardCheck
  },
  {
    title: "Evaluation",
    text: "Mise en situation professionnelle, dossier de preuves, presentation orale et analyse de resultats.",
    icon: FileCheck2
  },
  {
    title: "Validite",
    text: "Certification enregistree le 19/07/2024, echeance d'enregistrement au 19/07/2026.",
    icon: CalendarDays
  }
];

export default function CertificationPage() {
  return (
    <main className="bg-academy-light pt-20">
      <section className="dark-noise overflow-hidden py-20 text-white">
        <div className="container-pad grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-academy-gold">
              Certification RS6702
            </p>
            <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Validez vos competences en marketing de contenu et reseaux sociaux
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-academy-muted">
              Une certification enregistree par France Competences pour structurer votre activite,
              developper votre audience et presenter un projet professionnel solide.
            </p>

            <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
              {[
                ["RS6702", "Certification visee"],
                ["19/07/2024", "Enregistrement"],
                ["19/07/2026", "Echeance"]
              ].map(([value, label]) => (
                <div key={label} className="rounded border border-white/10 bg-white/7 p-4 backdrop-blur">
                  <p className="text-lg font-black text-academy-gold">{value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-white/68">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded border border-white/12 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80"
                alt="Equipe travaillant sur une strategie digitale"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-academy-dark/88 via-academy-dark/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <div className="max-w-md rounded border border-white/14 bg-academy-dark/78 p-5 backdrop-blur-xl">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-white/70">Certification visee</p>
                      <p className="mt-1 text-5xl font-black text-academy-gold">RS6702</p>
                    </div>
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded bg-academy-gold/15 text-academy-gold">
                      <ShieldCheck size={28} />
                    </span>
                  </div>
                  <p className="mt-4 leading-7 text-white/82">
                    Developper son activite professionnelle grace au marketing de contenu et aux
                    reseaux sociaux.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-pad">
          <SectionTitle
            title="Competences evaluees"
            subtitle="Les blocs ci-dessous structurent les preuves attendues pendant le parcours certifiant."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {competencies.map((item) => (
              <div key={item} className="flex gap-3 rounded border border-slate-200 bg-white p-5">
                <CheckCircle2 className="mt-1 shrink-0 text-academy-gold" size={20} />
                <p className="font-semibold leading-6 text-academy-text">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-pad">
          <SectionTitle
            title="Un parcours certifiant clair"
            subtitle="Chaque etape vous aide a transformer vos competences en preuves concretes, lisibles et defendables devant jury."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pathway.map(({ title, text, icon: Icon }) => (
              <div key={title} className="rounded border border-slate-200 bg-academy-light p-7">
                <span className="mb-5 grid h-12 w-12 place-items-center rounded bg-academy-gold/15 text-academy-gold">
                  <Icon size={26} />
                </span>
                <h2 className="text-xl font-black">{title}</h2>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-noise py-20 text-white">
        <div className="container-pad grid gap-10 lg:grid-cols-2">
          <SectionTitle
            align="left"
            light
            title="Preparer votre parcours certifiant"
            subtitle="Verifiez votre eligibilite, votre projet et votre calendrier avec l'equipe pedagogique."
          />
          <div className="rounded border border-white/10 bg-white/7 p-6">
            <ContactForm dark />
          </div>
        </div>
      </section>
    </main>
  );
}
