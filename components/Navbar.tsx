"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Globe2, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "./data";
import { useLanguage } from "./LanguageProvider";

function isBrightColor(color: string) {
  const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);

  if (!match) {
    return false;
  }

  const alpha = match[4] === undefined ? 1 : Number(match[4]);

  if (alpha < 0.2) {
    return false;
  }

  const red = Number(match[1]);
  const green = Number(match[2]);
  const blue = Number(match[3]);
  const luminance = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;

  return luminance > 0.62;
}

function colorAlpha(color: string) {
  const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);

  if (!match) {
    return 0;
  }

  return match[4] === undefined ? 1 : Number(match[4]);
}

function elementHasBrightBackground(element: HTMLElement) {
  let current: HTMLElement | null = element;

  while (current && current.tagName !== "HTML") {
    const className = current.className?.toString() ?? "";
    const styles = window.getComputedStyle(current);

    if (
      className.includes("dark-noise") ||
      className.includes("bg-academy-dark") ||
      className.includes("bg-academy-navy")
    ) {
      return false;
    }

    if (className.includes("bg-white") || className.includes("bg-academy-light")) {
      return true;
    }

    if (styles.backgroundImage !== "none") {
      return false;
    }

    if (colorAlpha(styles.backgroundColor) >= 0.2) {
      return isBrightColor(styles.backgroundColor);
    }

    current = current.parentElement;
  }

  return true;
}

function detectBrightBackground() {
  const sampleY = 40;
  const samplePoints = [
    window.innerWidth * 0.22,
    window.innerWidth * 0.5,
    window.innerWidth * 0.78
  ];
  const header = document.querySelector("header") as HTMLElement | null;
  const previousPointerEvents = header?.style.pointerEvents ?? "";
  const previousVisibility = header?.style.visibility ?? "";
  const previousDisplay = header?.style.display ?? "";

  let brightVotes = 0;
  let darkVotes = 0;

  if (header) {
    header.style.pointerEvents = "none";
    header.style.visibility = "hidden";
    header.style.display = "none";
  }

  try {
    samplePoints.forEach((x) => {
      const element = document.elementFromPoint(x, sampleY) as HTMLElement | null;

      if (!element) {
        return;
      }

      if (elementHasBrightBackground(element)) {
        brightVotes += 1;
        return;
      }

      darkVotes += 1;
    });
  } finally {
    if (header) {
      header.style.pointerEvents = previousPointerEvents;
      header.style.visibility = previousVisibility;
      header.style.display = previousDisplay;
    }
  }

  return brightVotes > darkVotes;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [brightBackground, setBrightBackground] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const pathname = usePathname();
  const switchLabel = language === "fr" ? "Passer en anglais" : "Switch to French";

  useEffect(() => {
    const updateContrast = () => {
      setBrightBackground(detectBrightBackground());
    };

    updateContrast();
    const raf = window.requestAnimationFrame(updateContrast);
    const timer = window.setTimeout(updateContrast, 350);
    window.addEventListener("scroll", updateContrast, { passive: true });
    window.addEventListener("resize", updateContrast);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", updateContrast);
      window.removeEventListener("resize", updateContrast);
    };
  }, [pathname]);

  const headerTone = brightBackground
    ? "text-academy-dark"
    : "text-white";
  const headerStyle = {
    backgroundColor: brightBackground ? "rgba(255, 255, 255, 0.92)" : "rgba(7, 16, 22, 0.92)",
    borderColor: brightBackground ? "rgba(15, 23, 42, 0.1)" : "rgba(255, 255, 255, 0.1)",
    color: brightBackground ? "#111827" : "#ffffff"
  };
  const inactiveLinkTone = brightBackground ? "text-academy-text/78" : "text-white/78";
  const subtleBorderTone = brightBackground ? "border-slate-900/15" : "border-white/20";
  const subtleButtonTone = brightBackground ? "text-academy-text/88" : "text-white/88";
  const mobileButtonTone = brightBackground ? "border-slate-900/15 text-academy-dark" : "border-white/15 text-white";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${headerTone}`}
      style={headerStyle}
    >
      <div className="mx-auto flex h-20 w-[min(1540px,calc(100%-32px))] items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="whitespace-nowrap text-lg font-black tracking-wide">ARTIS ACADEMY</span>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-3 2xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap text-[13px] font-semibold transition hover:text-academy-gold ${
                pathname === link.href ? "text-academy-gold" : inactiveLinkTone
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 2xl:flex">
          <button
            type="button"
            aria-label={switchLabel}
            onClick={toggleLanguage}
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded border px-3 py-2 text-[13px] font-black transition hover:border-academy-gold hover:text-academy-gold ${subtleBorderTone} ${subtleButtonTone}`}
          >
            <Globe2 size={16} />
            {language === "fr" ? "EN" : "FR"}
          </button>
          <Link
            href="/login"
            className={`whitespace-nowrap rounded border px-3 py-2 text-[13px] font-bold transition hover:border-academy-gold hover:text-academy-gold ${subtleBorderTone} ${subtleButtonTone}`}
          >
            Se connecter
          </Link>
          <Link
            href="/contact"
            className="button-glow gold-gradient whitespace-nowrap rounded px-4 py-2.5 text-[13px] font-black text-academy-dark"
          >
            Demander un entretien
          </Link>
        </div>

        <button
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((value) => !value)}
          className={`grid h-11 w-11 place-items-center rounded border 2xl:hidden ${mobileButtonTone}`}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-academy-dark text-white 2xl:hidden"
          >
            <div className="container-pad flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded px-2 py-3 text-sm font-bold transition hover:bg-white/5 hover:text-academy-gold ${
                    pathname === link.href ? "text-academy-gold" : "text-white/80"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 grid gap-3">
                <button
                  type="button"
                  aria-label={switchLabel}
                  onClick={toggleLanguage}
                  className="inline-flex items-center justify-center gap-2 rounded border border-white/15 px-4 py-3 text-center text-sm font-black text-white"
                >
                  <Globe2 size={16} />
                  {language === "fr" ? "English" : "Français"}
                </button>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="rounded border border-white/15 px-4 py-3 text-center text-sm font-bold text-white transition hover:border-academy-gold hover:text-academy-gold"
                >
                  Se connecter
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="gold-gradient rounded px-4 py-3 text-center text-sm font-black text-academy-dark"
                >
                  Demander un entretien
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
