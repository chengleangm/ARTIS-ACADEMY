"use client";

import { ArrowRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

type ContactFormProps = {
  dark?: boolean;
};

type FieldLabelProps = {
  children: React.ReactNode;
  dark: boolean;
};

function FieldLabel({ children, dark }: FieldLabelProps) {
  return (
    <span
      className={`mb-2 block text-xs font-black uppercase tracking-[0.12em] ${
        dark ? "text-white/82" : "text-academy-text"
      }`}
    >
      {children}
    </span>
  );
}

const copy = {
  fr: {
    fullName: "Nom complet",
    fullNamePlaceholder: "Votre nom",
    email: "Email",
    emailPlaceholder: "vous@email.com",
    phone: "Numero de telephone",
    phonePlaceholder: "+33 6 00 00 00 00",
    training: "Formation souhaitee",
    trainingPlaceholder: "Choisir une formation",
    funding: "Financement souhaite",
    fundingPlaceholder: "Choisir un financement",
    message: "Message",
    messagePlaceholder: "Parlez-nous de votre projet artistique...",
    submit: "Demander un entretien",
    options: {
      social: "Strategie reseaux sociaux",
      writing: "Ecriture & realisation",
      ai: "IA pour creation audiovisuelle",
      music: "Production musicale",
      unknown: "A definir"
    }
  },
  en: {
    fullName: "Full name",
    fullNamePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@email.com",
    phone: "Phone number",
    phonePlaceholder: "+1 555 000 0000",
    training: "Desired training",
    trainingPlaceholder: "Choose a training program",
    funding: "Desired funding",
    fundingPlaceholder: "Choose a funding option",
    message: "Message",
    messagePlaceholder: "Tell us about your artistic project...",
    submit: "Request an interview",
    options: {
      social: "Social media strategy",
      writing: "Writing & directing",
      ai: "AI for audiovisual creation",
      music: "Music production",
      unknown: "To be defined"
    }
  }
};

export default function ContactForm({ dark = false }: ContactFormProps) {
  const { language } = useLanguage();
  const content = copy[language];
  const fieldClass = dark
    ? "w-full rounded border border-white/18 bg-white px-4 py-3 text-sm font-semibold text-academy-text outline-none transition placeholder:text-slate-400 focus:border-academy-gold"
    : "w-full rounded border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-academy-text outline-none transition placeholder:text-slate-400 focus:border-academy-gold";

  return (
    <form className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <FieldLabel dark={dark}>{content.fullName}</FieldLabel>
          <input className={fieldClass} placeholder={content.fullNamePlaceholder} />
        </label>
        <label>
          <FieldLabel dark={dark}>{content.email}</FieldLabel>
          <input className={fieldClass} placeholder={content.emailPlaceholder} type="email" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <FieldLabel dark={dark}>{content.phone}</FieldLabel>
          <input className={fieldClass} placeholder={content.phonePlaceholder} type="tel" />
        </label>
        <label>
          <FieldLabel dark={dark}>{content.training}</FieldLabel>
          <select className={fieldClass} defaultValue="">
            <option value="" disabled>
              {content.trainingPlaceholder}
            </option>
            <option>{content.options.social}</option>
            <option>{content.options.writing}</option>
            <option>{content.options.ai}</option>
            <option>{content.options.music}</option>
          </select>
        </label>
      </div>

      <label>
        <FieldLabel dark={dark}>{content.funding}</FieldLabel>
        <select className={fieldClass} defaultValue="">
          <option value="" disabled>
            {content.fundingPlaceholder}
          </option>
          <option>CPF</option>
          <option>AFDAS</option>
          <option>OPCO</option>
          <option>CPF + AFDAS</option>
          <option>{content.options.unknown}</option>
        </select>
      </label>

      <label>
        <FieldLabel dark={dark}>{content.message}</FieldLabel>
        <textarea
          className={`${fieldClass} min-h-32 resize-y`}
          placeholder={content.messagePlaceholder}
        />
      </label>

      <button className="button-glow gold-gradient inline-flex items-center justify-center gap-2 rounded px-6 py-4 text-sm font-black text-academy-dark">
        {content.submit} <ArrowRight size={18} />
      </button>
    </form>
  );
}
