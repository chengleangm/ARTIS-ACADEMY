"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, CheckCircle2, Play, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-academy-dark pt-28 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1800&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-academy-dark via-academy-dark/84 to-academy-navy/72" />
      <div className="absolute inset-0 bg-black/28" />

      <div className="container-pad relative grid min-h-[calc(100vh-7rem)] items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left"
        >
          <p className="mb-5 text-xs font-black uppercase tracking-[0.22em] text-academy-gold">
            Formations professionnelles pour artistes & créateurs
          </p>
          <h1 className="text-4xl font-black leading-[1.05] sm:text-5xl lg:text-6xl">
            Développez votre carrière artistique grâce au{" "}
            <span className="text-academy-gold">contenu</span> et aux{" "}
            <span className="text-academy-gold">réseaux sociaux</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-academy-muted sm:text-lg lg:mx-0 lg:text-xl">
            Formations intensives de 35 jours (280h) pour artistes, créateurs et professionnels de
            l'audiovisuel. Préparez la certification RS6702, développez votre audience et structurez
            votre activité.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <Link
              href="/formations"
              className="button-glow gold-gradient inline-flex items-center justify-center gap-2 rounded px-6 py-4 text-sm font-black text-academy-dark"
            >
              Découvrir les formations <ArrowRight size={18} />
            </Link>
            <Link
              href="/ressources"
              className="inline-flex items-center justify-center gap-2 rounded border border-white/20 bg-white/7 px-6 py-4 text-sm font-black text-white backdrop-blur transition hover:border-academy-gold hover:text-academy-gold"
            >
              <Play size={18} /> Voir la vidéo
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.18 }}
          className="mx-auto w-full max-w-md rounded border border-white/15 bg-academy-navy/86 p-7 shadow-2xl backdrop-blur"
        >
          <div className="mb-7 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-academy-muted">Certification visée</p>
              <h2 className="mt-2 text-5xl font-black text-academy-gold">RS6702</h2>
            </div>
            <div className="grid h-14 w-14 place-items-center rounded bg-academy-gold/15 text-academy-gold">
              <ShieldCheck size={29} />
            </div>
          </div>
          <p className="text-base leading-7 text-white/84">
            Développer son activité professionnelle grâce au marketing de contenu et aux réseaux
            sociaux.
          </p>
          <div className="mt-7 grid gap-4">
            {[
              "Enregistrée par France Compétences",
              "Enregistrement : 19/07/2024",
              "Échéance : 19/07/2026"
            ].map((item, index) => (
              <div key={item} className="flex items-center gap-3 text-sm text-white/80">
                {index === 0 ? (
                  <CheckCircle2 className="text-academy-gold" size={18} />
                ) : (
                  <CalendarDays className="text-academy-gold" size={18} />
                )}
                <span>{item}</span>
              </div>
            ))}
          </div>
          <Link
            href="/certification-rs6702"
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded border border-academy-gold px-5 py-3 text-sm font-black text-academy-gold transition hover:bg-academy-gold hover:text-academy-dark"
          >
            En savoir plus sur la certification <ArrowRight size={17} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
