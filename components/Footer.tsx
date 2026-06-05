import Link from "next/link";
import { navLinks } from "./data";

export default function Footer() {
  return (
    <footer className="bg-academy-dark text-white">
      <div className="container-pad grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="text-lg font-black">ARTIS ACADEMY</span>
          </div>
          <p className="max-w-sm text-sm leading-6 text-academy-muted">
            Formations professionnelles pour artistes, créateurs et professionnels de l'audiovisuel.
          </p>
        </div>
        <div>
          <p className="mb-4 text-sm font-black uppercase tracking-[0.2em] text-academy-gold">
            Navigation
          </p>
          <div className="grid gap-2">
            {navLinks.slice(0, 5).map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-white/76 hover:text-academy-gold">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-4 text-sm font-black uppercase tracking-[0.2em] text-academy-gold">
            Contact
          </p>
          <div className="grid gap-2 text-sm text-white/76">
            <span>contact@artis-academy.fr</span>
            <span>Paris, France</span>
            <span>Entretiens d'admission sur rendez-vous</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/52">
        © 2026 ARTIS ACADEMY. Tous droits réservés.
      </div>
    </footer>
  );
}
