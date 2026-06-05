"use client";

import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, CalendarDays, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export default function Hero() {
  const { language } = useLanguage();
  const copy = {
    fr: {
      eyebrow: "Formations artistes & createurs",
      lineOne: "Devenez visible.",
      lineTwo: "Structurez",
      lineThree: "votre projet.",
      intro:
        "ARTIS ACADEMY aide les artistes, createurs et professionnels de l'audiovisuel a construire une audience, produire des contenus solides et preparer la certification RS6702.",
      primary: "Voir les formations",
      secondary: "Certification RS6702",
      certLabel: "Certification visee",
      registered: "Enregistree par France Competences",
      expiry: "Echeance : 19/07/2026",
      stats: [
        ["35", "jours"],
        ["280h", "atelier"],
        ["RS6702", "certification"]
      ]
    },
    en: {
      eyebrow: "Training for artists & creators",
      lineOne: "Become visible.",
      lineTwo: "Structure",
      lineThree: "your project.",
      intro:
        "ARTIS ACADEMY helps artists, creators and audiovisual professionals build an audience, produce solid content and prepare for RS6702 certification.",
      primary: "View training programs",
      secondary: "RS6702 Certification",
      certLabel: "Target certification",
      registered: "Registered by France Competences",
      expiry: "Expiry: 19/07/2026",
      stats: [
        ["35", "days"],
        ["280h", "workshop"],
        ["RS6702", "certification"]
      ]
    }
  }[language];

  return (
    <section className="relative min-h-screen overflow-hidden bg-academy-dark pt-28 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1900&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(7,16,22,0.96)_0%,rgba(7,16,22,0.88)_42%,rgba(14,26,34,0.34)_100%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-academy-light to-transparent" />

      <div className="container-pad relative flex min-h-[calc(100vh-7rem)] flex-col justify-center py-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-4xl"
          >
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-academy-gold backdrop-blur">
              <Sparkles size={16} />
              {copy.eyebrow}
            </div>
            <h1 className="max-w-5xl text-[clamp(3rem,8vw,7.4rem)] font-black uppercase leading-[0.86]">
              {copy.lineOne}
              <span className="block text-academy-gold">{copy.lineTwo}</span>
              {copy.lineThree}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/76 sm:text-xl">
              {copy.intro}
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/formations"
                className="button-glow gold-gradient inline-flex items-center justify-center gap-2 rounded px-6 py-4 text-sm font-black text-academy-dark"
              >
                {copy.primary} <ArrowRight size={18} />
              </Link>
              <Link
                href="/certification-rs6702"
                className="inline-flex items-center justify-center gap-2 rounded border border-white/22 bg-white/8 px-6 py-4 text-sm font-black text-white backdrop-blur transition hover:border-academy-gold hover:text-academy-gold"
              >
                {copy.secondary} <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.72, delay: 0.1 }}
            className="relative mx-auto w-full max-w-xl lg:mx-0"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/18 shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=85"
                alt="Atelier audiovisuel ARTIS ACADEMY"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-academy-dark/84 via-transparent to-transparent" />
            </motion.div>

            <div className="absolute -bottom-5 left-4 right-4 rounded border border-white/16 bg-academy-dark/86 p-5 shadow-2xl backdrop-blur-xl sm:left-8 sm:right-auto sm:w-[360px]">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded bg-academy-gold text-academy-dark">
                  <ShieldCheck size={25} />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-white/58">
                    {copy.certLabel}
                  </p>
                  <p className="text-3xl font-black text-academy-gold">RS6702</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3 text-sm text-white/78">
                <span className="flex items-center gap-2">
                  <BadgeCheck size={17} className="text-academy-gold" />
                  {copy.registered}
                </span>
                <span className="flex items-center gap-2">
                  <CalendarDays size={17} className="text-academy-gold" />
                  {copy.expiry}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="mt-14 flex flex-col gap-3 border-y border-white/12 py-5 sm:flex-row sm:items-center sm:justify-between"
        >
          {copy.stats.map(([value, label]) => (
            <div key={value} className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-academy-gold">{value}</span>
              <span className="text-xs font-black uppercase tracking-[0.16em] text-white/62">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
