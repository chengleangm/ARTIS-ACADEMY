"use client";

import { motion } from "framer-motion";
import { audienceCards } from "./data";
import SectionTitle from "./SectionTitle";

export default function AudienceSection() {
  return (
    <section className="bg-white py-20">
      <div className="container-pad">
        <SectionTitle title="À qui s'adressent nos formations ?" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {audienceCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="rounded border border-slate-200 bg-academy-light p-5"
              >
                <Icon className="mb-4 text-academy-gold" size={28} />
                <h3 className="font-black text-academy-text">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{card.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
