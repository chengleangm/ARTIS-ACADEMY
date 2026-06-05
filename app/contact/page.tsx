import ContactForm from "@/components/ContactForm";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Demander un entretien ou contacter ARTIS ACADEMY."
};

const contactCards = [
  {
    title: "Email",
    text: "contact@artis-academy.fr",
    detail: "Pour une question generale ou un dossier en cours.",
    icon: Mail
  },
  {
    title: "Telephone",
    text: "+33 1 00 00 00 00",
    detail: "Disponible pour orienter votre demande.",
    icon: Phone
  },
  {
    title: "Adresse",
    text: "Paris, France",
    detail: "Entretiens d'admission sur rendez-vous.",
    icon: MapPin
  }
];

const steps = [
  ["01", "Vous envoyez votre demande", "Profil, projet, formation souhaitee et financement possible.", Send],
  ["02", "Nous analysons votre situation", "L'equipe verifie la coherence entre objectif, parcours et dispositif.", FileText],
  ["03", "Un entretien est planifie", "Vous repartez avec les prochaines etapes et les pieces utiles.", CalendarCheck]
];

const faqs = [
  ["Combien dure une formation ?", "Chaque parcours dure 35 jours, soit 280 heures."],
  ["Puis-je financer ma formation ?", "Oui, selon votre profil : CPF, AFDAS, OPCO ou financement combine."],
  ["L'entretien est-il obligatoire ?", "Il permet de verifier l'adequation entre votre projet, la formation et le financement."],
  ["Quand vais-je recevoir une reponse ?", "L'equipe revient vers vous avec une premiere reponse apres analyse de votre demande."]
];

export default function ContactPage() {
  return (
    <main className="bg-academy-light pt-20">
      <section id="top" className="bg-white py-20">
        <div className="container-pad grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-academy-gold">
              Contact
            </p>
            <h1 className="text-5xl font-black leading-tight text-academy-text sm:text-6xl">
              Parlez-nous de votre projet artistique.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Demandez un entretien pour valider votre profil, comprendre vos options de
              financement et choisir le parcours le plus coherent.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded border border-slate-200 bg-academy-light p-5">
                <Clock3 className="text-academy-gold" size={26} />
                <p className="mt-4 text-sm font-black uppercase tracking-[0.14em] text-academy-text">
                  Reponse rapide
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Une premiere orientation apres lecture de votre demande.
                </p>
              </div>
              <div className="rounded border border-slate-200 bg-academy-light p-5">
                <CheckCircle2 className="text-academy-gold" size={26} />
                <p className="mt-4 text-sm font-black uppercase tracking-[0.14em] text-academy-text">
                  Dossier clair
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Nous vous indiquons les informations utiles a preparer.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded border border-slate-200 bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-academy-gold">
                  Demande d'entretien
                </p>
                <h2 className="mt-2 text-2xl font-black text-academy-text">Envoyer ma demande</h2>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded bg-academy-gold/15 text-academy-gold">
                <MessageCircle size={25} />
              </span>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="dark-noise py-16 text-white">
        <div className="container-pad grid gap-5 md:grid-cols-3">
          {contactCards.map(({ title, text, detail, icon: Icon }) => (
            <article key={title} className="rounded border border-white/10 bg-white/7 p-6">
              <Icon className="text-academy-gold" size={28} />
              <h2 className="mt-5 text-xl font-black">{title}</h2>
              <p className="mt-2 font-bold text-white">{text}</p>
              <p className="mt-3 text-sm leading-6 text-academy-muted">{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container-pad">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-academy-gold">
                Processus
              </p>
              <h2 className="mt-3 text-4xl font-black text-academy-text">Comment ca se passe</h2>
            </div>
            <p className="max-w-md leading-7 text-slate-600">
              Trois etapes simples pour passer d'une demande floue a un parcours possible.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {steps.map(([number, title, text, Icon]) => (
              <article key={title as string} className="rounded border border-slate-200 bg-white p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-5xl font-black text-academy-gold">{number as string}</span>
                  <span className="grid h-12 w-12 place-items-center rounded bg-academy-gold/15 text-academy-gold">
                    <Icon size={24} />
                  </span>
                </div>
                <h3 className="mt-8 text-2xl font-black text-academy-text">{title as string}</h3>
                <p className="mt-3 leading-7 text-slate-600">{text as string}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-pad grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-academy-gold">
              FAQ
            </p>
            <h2 className="mt-3 text-4xl font-black leading-tight text-academy-text">
              Questions frequentes avant un entretien.
            </h2>
          </div>
          <div className="grid gap-4">
            {faqs.map(([question, answer]) => (
              <div key={question} className="rounded border border-slate-200 bg-academy-light p-6">
                <h3 className="font-black text-academy-text">{question}</h3>
                <p className="mt-3 leading-7 text-slate-600">{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-noise py-16 text-white">
        <div className="container-pad flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-academy-gold">
              Pret a commencer ?
            </p>
            <h2 className="mt-3 text-3xl font-black">Envoyez votre demande aujourd'hui.</h2>
          </div>
          <a
            href="#top"
            className="button-glow inline-flex items-center justify-center gap-2 rounded bg-academy-gold px-6 py-4 text-sm font-black text-academy-dark"
          >
            Remonter au formulaire <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </main>
  );
}
