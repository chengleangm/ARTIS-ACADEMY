import { stats } from "./data";

export default function StatsSection() {
  return (
    <section className="dark-noise py-12 text-white">
      <div className="container-pad grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map(([value, label]) => (
          <div key={label} className="rounded border border-white/10 bg-white/7 p-5 text-center">
            <p className="text-3xl font-black text-academy-gold">{value}</p>
            <p className="mt-2 text-sm font-semibold text-white/78">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
