import ContactForm from "@/components/ContactForm";
import SectionTitle from "@/components/SectionTitle";
import TrainingCard from "@/components/TrainingCard";
import { trainingPrograms } from "@/components/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Formations",
  description: "Tous les parcours ARTIS ACADEMY : 35 jours, 280h, projet certifiant et accompagnement professionnel."
};

export default function FormationsPage() {
  return (
    <main className="bg-academy-light pt-20">
      <section className="dark-noise py-20 text-white">
        <div className="container-pad">
          <SectionTitle
            light
            eyebrow="Formations"
            title="Des parcours intensifs pour transformer votre projet en activité structurée"
            subtitle="Chaque formation combine pratique, stratégie de contenu, accompagnement projet et préparation à la certification."
          />
        </div>
      </section>

      <section className="py-20">
        <div className="container-pad grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainingPrograms.map((program) => (
            <div key={program.title} className="grid gap-4">
              <TrainingCard
                title={program.title}
                image={program.image}
                description={program.description}
              />
              <div className="rounded border border-slate-200 bg-white p-5">
                <p className="font-black text-academy-text">Objectifs</p>
                <ul className="mt-3 grid gap-2 text-sm text-slate-600">
                  {program.objectives.map((objective) => (
                    <li key={objective}>• {objective}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-pad grid gap-8 lg:grid-cols-3">
          {[
            ["35 jours", "Un format intensif pour avancer vite, avec une progression claire chaque semaine."],
            ["280h", "Des ateliers pratiques, du coaching, de la production et des revues de projet."],
            ["Projet certifiant", "Vous repartez avec un livrable défendable et une stratégie de développement."]
          ].map(([title, text]) => (
            <div key={title} className="rounded border border-slate-200 bg-academy-light p-7">
              <h2 className="text-3xl font-black text-academy-gold">{title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="dark-noise py-20 text-white">
        <div className="container-pad grid gap-10 lg:grid-cols-2">
          <SectionTitle
            align="left"
            light
            title="Trouvez la formation adaptée à votre projet"
            subtitle="Un entretien permet de valider votre profil, votre objectif et les financements mobilisables."
          />
          <div className="rounded border border-white/10 bg-white/7 p-6">
            <ContactForm dark />
          </div>
        </div>
      </section>
    </main>
  );
}
