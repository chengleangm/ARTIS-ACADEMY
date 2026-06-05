import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Connexion",
  description: "Connexion à l'espace ARTIS ACADEMY."
};

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-academy-light px-4 pt-20">
      <section className="w-full max-w-md rounded border border-slate-200 bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded bg-academy-gold text-sm font-black text-academy-dark">
            AA
          </div>
          <h1 className="text-3xl font-black text-academy-text">Se connecter</h1>
          <p className="mt-2 text-sm text-slate-600">Accédez à votre espace apprenant.</p>
        </div>
        <form className="grid gap-4">
          <input
            className="rounded border border-slate-200 px-4 py-3 outline-none focus:border-academy-gold"
            placeholder="Email"
            type="email"
          />
          <input
            className="rounded border border-slate-200 px-4 py-3 outline-none focus:border-academy-gold"
            placeholder="Mot de passe"
            type="password"
          />
          <button className="gold-gradient button-glow rounded px-5 py-3 text-sm font-black text-academy-dark">
            Connexion
          </button>
        </form>
        <Link href="/contact" className="mt-5 block text-center text-sm font-bold text-academy-gold">
          Mot de passe oublié ?
        </Link>
      </section>
    </main>
  );
}
