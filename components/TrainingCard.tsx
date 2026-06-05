"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, Timer } from "lucide-react";
import Link from "next/link";

type TrainingCardProps = {
  title: string;
  image: string;
  description?: string;
  href?: string;
};

export default function TrainingCard({
  title,
  image,
  description,
  href = "/contact"
}: TrainingCardProps) {
  return (
    <motion.article
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35 }}
      className="group overflow-hidden rounded bg-white shadow-lg ring-1 ring-slate-200"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-black/5 to-transparent" />
        <div className="absolute bottom-4 left-4 flex gap-2">
          <span className="inline-flex items-center gap-1 rounded bg-white/92 px-3 py-1 text-xs font-black text-academy-dark">
            <Clock size={14} /> 35 jours
          </span>
          <span className="inline-flex items-center gap-1 rounded bg-academy-gold px-3 py-1 text-xs font-black text-academy-dark">
            <Timer size={14} /> 280h
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="min-h-[52px] text-lg font-black leading-snug text-academy-text">{title}</h3>
        {description ? <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{description}</p> : null}
        <Link
          href={href}
          className="mt-5 inline-flex items-center gap-2 text-sm font-black text-academy-gold"
        >
          Demander un entretien <ArrowRight size={16} />
        </Link>
      </div>
    </motion.article>
  );
}
