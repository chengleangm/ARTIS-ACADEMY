import AudienceSection from "@/components/AudienceSection";
import ContactForm from "@/components/ContactForm";
import FeatureBar from "@/components/FeatureBar";
import FundingCards from "@/components/FundingCards";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import StatsSection from "@/components/StatsSection";
import TrainingCard from "@/components/TrainingCard";
import { trainingPrograms } from "@/components/data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeatureBar />

      <section className="bg-academy-light py-20">
        <div className="container-pad">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              align="left"
              title="Nos formations"
              subtitle="Des parcours professionnalisants de 35 jours (280h) construits autour de votre projet artistique."
            />
            <Link
              href="/formations"
              className="button-glow inline-flex items-center justify-center gap-2 rounded bg-academy-dark px-5 py-3 text-sm font-black text-white"
            >
              Voir toutes les formations <ArrowRight size={17} />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {trainingPrograms.map((program) => (
              <TrainingCard
                key={program.title}
                title={program.title}
                image={program.image}
                description={program.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="dark-noise py-20">
        <div className="container-pad grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionTitle
              align="left"
              light
              eyebrow="Financements"
              title="Nos formations sont éligibles à plusieurs dispositifs."
              subtitle="Nous vous accompagnons dans l'identification du bon financement et la préparation de votre dossier."
            />
            <Link
              href="/financements"
              className="mt-8 inline-flex items-center gap-2 rounded border border-academy-gold px-5 py-3 text-sm font-black text-academy-gold transition hover:bg-academy-gold hover:text-academy-dark"
            >
              En savoir plus sur les financements <ArrowRight size={17} />
            </Link>
          </div>
          <FundingCards />
        </div>
      </section>

      <AudienceSection />
      <StatsSection />

      <section className="dark-noise py-20 text-white">
        <div className="container-pad grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionTitle
            align="left"
            light
            title="Prêt à développer votre projet artistique ?"
            subtitle="Demandez un entretien gratuit pour vérifier votre profil, votre projet et vos possibilités de financement."
          />
          <div className="rounded border border-white/10 bg-white/7 p-6">
            <ContactForm dark />
          </div>
        </div>
      </section>
    </main>
  );
}
