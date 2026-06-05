import { stats } from "./data";

export default function StatsSection() {
  return (
    <section className="dark-noise py-16 text-white">
      <div className="container-pad">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-academy-gold">
              Resultats
            </p>
            <h2 className="mt-3 max-w-2xl text-4xl font-black leading-tight sm:text-5xl">
              Des preuves simples, pas du discours.
            </h2>
          </div>
          <p className="max-w-md leading-7 text-academy-muted">
            Les chiffres donnent un apercu du volume accompagne et de la satisfaction des
            apprenants.
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10 lg:flex lg:divide-x lg:divide-y-0">
          {stats.map(([value, label]) => (
            <div key={label} className="flex-1 py-6 lg:px-5">
              <p className="text-5xl font-black leading-none text-academy-gold sm:text-6xl">
                {value}
              </p>
              <p className="mt-3 text-sm font-black uppercase tracking-[0.14em] text-white/64">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
