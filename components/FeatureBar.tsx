"use client";

import { motion } from "framer-motion";
import { featureItems } from "./data";

export default function FeatureBar() {
  return (
    <section className="relative z-10 bg-academy-dark pb-8">
      <div className="container-pad -mt-10 grid overflow-hidden rounded border border-white/10 bg-white shadow-2xl sm:grid-cols-2 lg:grid-cols-4">
        {featureItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="border-b border-slate-200 p-6 last:border-b-0 sm:border-r lg:border-b-0"
            >
              <Icon className="mb-4 text-academy-gold" size={28} />
              <h3 className="font-black text-academy-text">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
