"use client";

import { motion } from "framer-motion";
import { audienceCards } from "./data";

export default function AudienceSection() {
  return (
    <section className="bg-academy-light py-20">
      <div className="container-pad">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-academy-gold">
              Public
            </p>
            <h2 className="max-w-3xl text-4xl font-black leading-tight text-academy-text sm:text-5xl">
              Des profils differents, un meme besoin : clarifier le projet.
            </h2>
          </div>
          <p className="max-w-md leading-7 text-slate-600">
            Les parcours s'adaptent aux artistes, createurs, independants et professionnels qui
            veulent rendre leur activite plus lisible.
          </p>
        </div>

        <div className="divide-y divide-slate-200 overflow-hidden rounded border border-slate-200 bg-white">
          {audienceCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="group flex flex-col gap-4 p-5 transition hover:bg-academy-light sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded bg-academy-gold/15 text-academy-gold transition group-hover:bg-academy-gold group-hover:text-academy-dark">
                    <Icon size={24} />
                  </span>
                  <div>
                    <h3 className="text-xl font-black text-academy-text">{card.title}</h3>
                    <p className="mt-1 leading-6 text-slate-600">{card.text}</p>
                  </div>
                </div>
                <span className="text-sm font-black uppercase tracking-[0.16em] text-slate-300">
                  0{index + 1}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
