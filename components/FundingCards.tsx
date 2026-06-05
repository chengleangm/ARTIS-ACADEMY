"use client";

import { motion } from "framer-motion";
import { fundingItems } from "./data";

export default function FundingCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {fundingItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.title}
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
            className="rounded border border-white/10 bg-white/8 p-5 text-white"
          >
            <Icon className="mb-4 text-academy-gold" size={28} />
            <h3 className="text-xl font-black">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-academy-muted">{item.subtitle}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
