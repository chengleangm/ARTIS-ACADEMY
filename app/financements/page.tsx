import ContactForm from "@/components/ContactForm";
import SectionTitle from "@/components/SectionTitle";
import {
  ArrowRight,
  BadgeEuro,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardList,
  FileSearch,
  HandCoins,
  Landmark,
  ShieldCheck
} from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Financements",
  description: "CPF, AFDAS, OPCO et financements combines pour les formations ARTIS ACADEMY."
};

const fundingOptions = [
  {
    title: "CPF",
    subtitle: "Compte Personnel de Formation",
    text: "Mobilisez vos droits formation personnels selon votre projet professionnel et le parcours choisi.",
    icon: BadgeEuro,
    percent: "100%"
  },
  {
    title: "AFDAS",
    subtitle: "Culture & audiovisuel",
    text: "Une option adaptee aux artistes-auteurs, intermittents et professionnels de la culture selon criteres.",
    icon: ShieldCheck,
    percent: "80%"
  },
  {
    title: "OPCO",
    subtitle: "Entreprise & salaries",
    text: "Prise en charge possible pour les salaries, entreprises et structures rattachees a un operateur.",
    icon: BriefcaseBusiness,
    percent: "70%"
  },
  {
    title: "CPF + AFDAS",
    subtitle: "Financement combine",
    text: "Combinez plusieurs dispositifs lorsque les droits disponibles ne couvrent pas tout le budget.",
    icon: HandCoins,
    percent: "95%"
  }
];

const steps = [
  {
    title: "Diagnostic",
    text: "On verifie votre statut, votre projet et les dispositifs possibles.",
    icon: FileSearch
  },
  {
    title: "Montage",
    text: "On prepare les justificatifs, plateformes et pieces attendues.",
    icon: ClipboardList
  },
  {
    title: "Validation",
    text: "Vous confirmez le parcours, le calendrier et le financement mobilise.",
    icon: CheckCircle2
  }
];

export default function FinancementsPage() {
  return (
    <main className="bg-academy-light pt-20">
      <section className="dark-noise overflow-hidden py-20 text-white">
        <div className="container-pad grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-academy-gold">
              Financements
            </p>
            <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Trouvez le bon montage pour financer votre formation
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-academy-muted">
              CPF, AFDAS, OPCO ou financement combine : ARTIS ACADEMY vous aide a
              identifier la meilleure option et a construire un dossier clair.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["CPF", "AFDAS", "OPCO", "Financement combine"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/12 bg-white/7 px-4 py-2 text-sm font-black text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded border border-white/12 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=80"
                alt="Documents de financement et calcul de budget"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-academy-dark/88 via-academy-dark/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <div className="rounded border border-white/14 bg-academy-dark/78 p-5 backdrop-blur-xl">
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded bg-academy-gold text-academy-dark">
                      <Landmark size={28} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white/70">Accompagnement dossier</p>
                      <p className="text-3xl font-black text-academy-gold">CPF / AFDAS / OPCO</p>
                    </div>
                  </div>
                  <p className="mt-4 leading-7 text-white/82">
                    Notre equipe vous aide a choisir le dispositif coherent avec votre statut,
                    vos droits et votre calendrier.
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
            title="Options de financement"
            subtitle="Chaque profil est different. Ces dispositifs peuvent etre mobilises seuls ou combines selon votre situation."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {fundingOptions.map(({ title, subtitle, text, icon: Icon, percent }) => (
              <article key={title} className="rounded border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded bg-academy-gold/15 text-academy-gold">
                    <Icon size={25} />
                  </span>
                  <span className="rounded-full bg-academy-light px-3 py-1 text-xs font-black text-academy-gold">
                    {percent}
                  </span>
                </div>
                <h2 className="mt-5 text-2xl font-black text-academy-text">{title}</h2>
                <p className="mt-1 text-sm font-bold uppercase tracking-[0.14em] text-slate-500">
                  {subtitle}
                </p>
                <p className="mt-4 min-h-28 leading-7 text-slate-600">{text}</p>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-academy-gold"
                    style={{ width: percent }}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-pad grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <div>
            <SectionTitle
              align="left"
              title="Comment le dossier avance"
              subtitle="Un parcours simple pour eviter les blocages administratifs et presenter un dossier propre."
            />
            <a
              href="#financement-form"
              className="button-glow mt-8 inline-flex items-center gap-2 rounded bg-academy-dark px-5 py-3 text-sm font-black text-white"
            >
              Faire verifier mon financement <ArrowRight size={17} />
            </a>
          </div>

          <div className="grid gap-5">
            {steps.map(({ title, text, icon: Icon }, index) => (
              <div key={title} className="relative rounded border border-slate-200 bg-academy-light p-6">
                <div className="flex gap-5">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded bg-academy-gold text-academy-dark">
                    <Icon size={26} />
                  </span>
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-academy-gold">
                      Etape {index + 1}
                    </p>
                    <h3 className="mt-1 text-2xl font-black text-academy-text">{title}</h3>
                    <p className="mt-2 leading-7 text-slate-600">{text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="financement-form" className="dark-noise py-20 text-white">
        <div className="container-pad grid gap-10 lg:grid-cols-2">
          <SectionTitle
            align="left"
            light
            title="Faire verifier mon financement"
            subtitle="Envoyez votre situation et nous vous aidons a identifier les options possibles avant de demarrer."
          />
          <div className="rounded border border-white/10 bg-white/7 p-6">
            <ContactForm dark />
          </div>
        </div>
      </section>
    </main>
  );
}
