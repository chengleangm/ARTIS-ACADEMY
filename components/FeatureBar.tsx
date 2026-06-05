"use client";

import { motion } from "framer-motion";
import { featureItems } from "./data";

export default function FeatureBar() {
  return (
    <section className="relative z-10 bg-academy-light">
      <div className="container-pad -mt-12 overflow-hidden rounded border border-slate-200 bg-white shadow-2xl">
        <div className="flex flex-col divide-y divide-slate-200 lg:flex-row lg:divide-x lg:divide-y-0">
          {featureItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group flex flex-1 items-start gap-4 p-5 transition hover:bg-academy-light sm:p-6"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded bg-academy-gold/15 text-academy-gold transition group-hover:bg-academy-gold group-hover:text-academy-dark">
                  <Icon size={25} />
                </span>
                <div>
                  <h3 className="font-black text-academy-text">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
