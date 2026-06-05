"use client";

import { categories, featuredResource, resourceArticles } from "@/components/resourceContent";
import { ArrowRight, Bookmark, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useLanguage } from "./LanguageProvider";

function levenshteinDistance(a: string, b: string) {
  const rows = a.length + 1;
  const columns = b.length + 1;
  const matrix = Array.from({ length: rows }, () => Array(columns).fill(0));

  for (let row = 0; row < rows; row += 1) {
    matrix[row][0] = row;
  }

  for (let column = 0; column < columns; column += 1) {
    matrix[0][column] = column;
  }

  for (let row = 1; row < rows; row += 1) {
    for (let column = 1; column < columns; column += 1) {
      const cost = a[row - 1] === b[column - 1] ? 0 : 1;

      matrix[row][column] = Math.min(
        matrix[row - 1][column] + 1,
        matrix[row][column - 1] + 1,
        matrix[row - 1][column - 1] + cost
      );
    }
  }

  return matrix[a.length][b.length];
}

function matchesSearch(text: string, query: string) {
  const normalizedText = text.toLowerCase();

  if (normalizedText.includes(query)) {
    return true;
  }

  const words = normalizedText
    .split(/[^a-z0-9]+/)
    .map((word) => word.trim())
    .filter(Boolean);
  const allowedDistance = query.length <= 3 ? 1 : 2;

  return words.some((word) => {
    if (Math.abs(word.length - query.length) > allowedDistance) {
      return false;
    }

    return levenshteinDistance(word, query) <= allowedDistance;
  });
}

export default function ResourcesClient() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { language } = useLanguage();
  const copy = {
    fr: {
      placeholder: "Rechercher un guide, un financement, une strategie...",
      clear: "Effacer la recherche",
      helper: "Appuyez sur Entree pour ouvrir le premier resultat. La recherche filtre par titre, categorie et description.",
      resultCount: (count: number) => `${count} resultats`,
      recentGuides: "Guides recents",
      readGuide: "Lire le guide",
      readArticle: "Lire l'article",
      noResults: "Aucun guide trouve",
      noResultsHint: "Essayez avec un autre mot-cle comme CPF, audience ou portfolio."
    },
    en: {
      placeholder: "Search for a guide, funding, a strategy...",
      clear: "Clear search",
      helper: "Press Enter to open the first result. Search filters by title, category and description.",
      resultCount: (count: number) => `${count} results`,
      recentGuides: "Recent guides",
      readGuide: "Read guide",
      readArticle: "Read article",
      noResults: "No guide found",
      noResultsHint: "Try another keyword like CPF, audience or portfolio."
    }
  }[language];
  const articles = resourceArticles.filter((article) => article.slug !== featuredResource.slug);
  const normalizedQuery = query.trim().toLowerCase();
  const filteredArticles = useMemo(() => {
    if (!normalizedQuery) {
      return articles;
    }

    return articles.filter((article) =>
      matchesSearch([article.title, article.text, article.tag].join(" "), normalizedQuery)
    );
  }, [articles, normalizedQuery]);
  const firstResult = filteredArticles[0];
  const showSuggestions = Boolean(normalizedQuery && filteredArticles.length);

  function submitSearch() {
    if (!normalizedQuery || !firstResult) {
      return;
    }

    router.push(`/ressources/${firstResult.slug}`);
  }

  return (
    <main className="bg-academy-light pt-20">
      <section className="bg-white py-20">
        <div className="container-pad">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-academy-gold">
                Ressources
              </p>
              <h1 className="text-5xl font-black leading-tight text-academy-text sm:text-6xl">
                Une bibliotheque pour avancer entre deux sessions.
              </h1>
            </div>
            <div>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                Guides, checklists et methodes pour clarifier votre strategie, preparer votre
                financement et rendre votre projet plus professionnel.
              </p>
              <div className="relative mt-6">
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    submitSearch();
                  }}
                  className="flex items-center gap-3 rounded border border-slate-200 bg-academy-light px-4 py-3 transition focus-within:border-academy-gold focus-within:bg-white"
                >
                  <Search className="shrink-0 text-academy-gold" size={20} />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="min-w-0 flex-1 bg-transparent text-sm font-bold text-academy-text outline-none placeholder:text-slate-500"
                    placeholder={copy.placeholder}
                    type="text"
                    aria-autocomplete="list"
                    aria-expanded={showSuggestions}
                  />
                  {query ? (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="grid h-7 w-7 place-items-center rounded text-slate-400 hover:bg-slate-100 hover:text-academy-text"
                      aria-label={copy.clear}
                    >
                      <X size={16} />
                    </button>
                  ) : null}
                </form>

                {showSuggestions ? (
                  <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-20 overflow-hidden rounded border border-slate-200 bg-white shadow-xl">
                    {filteredArticles.slice(0, 4).map(({ slug, title, tag, icon: Icon }) => (
                      <Link
                        key={slug}
                        href={`/ressources/${slug}`}
                        className="group flex items-center gap-3 border-b border-slate-100 px-4 py-3 last:border-b-0 hover:bg-academy-light"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded bg-academy-gold/15 text-academy-gold">
                          <Icon size={18} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-black text-academy-text group-hover:text-academy-gold">
                            {title}
                          </span>
                          <span className="mt-0.5 block text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
                            {tag}
                          </span>
                        </span>
                        <ArrowRight className="shrink-0 text-slate-300 group-hover:text-academy-gold" size={16} />
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-500">
                {copy.helper}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-pad grid gap-8 lg:grid-cols-[0.35fr_0.65fr]">
          <aside className="rounded border border-slate-200 bg-white p-6">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-academy-gold">
              Categories
            </p>
            <div className="mt-5 grid gap-3">
              {categories.map(({ label, slug, icon: Icon }) => (
                <Link
                  key={label}
                  href={`/ressources/${slug}`}
                  className="group flex items-center justify-between rounded border border-slate-200 bg-academy-light px-4 py-3 transition hover:-translate-y-0.5 hover:border-academy-gold hover:bg-white hover:shadow-sm"
                >
                  <span className="flex items-center gap-3 text-sm font-black text-academy-text">
                    <span className="grid h-8 w-8 place-items-center rounded bg-white text-academy-gold transition group-hover:bg-academy-gold group-hover:text-academy-dark">
                      <Icon size={18} />
                    </span>
                    {label}
                  </span>
                  <ArrowRight
                    className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-academy-gold"
                    size={16}
                  />
                </Link>
              ))}
            </div>
          </aside>

          <article className="dark-noise rounded p-7 text-white">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-academy-gold px-4 py-2 text-xs font-black uppercase text-academy-dark">
                {featuredResource.tag}
              </span>
              <span className="rounded-full border border-white/15 px-4 py-2 text-xs font-black uppercase text-white/72">
                {featuredResource.readTime}
              </span>
            </div>
            <h2 className="mt-8 max-w-3xl text-4xl font-black leading-tight">
              {featuredResource.title}
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-academy-muted">
              {featuredResource.text}
            </p>
            <Link
              href={`/ressources/${featuredResource.slug}`}
              className="mt-8 inline-flex items-center gap-2 text-sm font-black text-academy-gold"
            >
              {copy.readGuide} <ArrowRight size={16} />
            </Link>
          </article>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-pad">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-academy-gold">
                Articles
              </p>
              <h2 className="mt-3 text-4xl font-black text-academy-text">
                {query ? copy.resultCount(filteredArticles.length) : copy.recentGuides}
              </h2>
            </div>
            <p className="max-w-md leading-7 text-slate-600">
              Des contenus courts, pratiques et orientes action pour progresser sans perdre de temps.
            </p>
          </div>

          {filteredArticles.length ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredArticles.map(({ slug, title, text, tag, icon: Icon }) => (
                <Link
                  key={title}
                  href={`/ressources/${slug}`}
                  className="group flex min-h-[350px] flex-col rounded border border-slate-200 bg-academy-light p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded bg-academy-gold/15 text-academy-gold">
                      <Icon size={24} />
                    </span>
                    <Bookmark className="text-slate-300 transition group-hover:text-academy-gold" size={19} />
                  </div>
                  <span className="mt-5 inline-flex rounded-full bg-white px-3 py-1 text-xs font-black uppercase text-academy-gold">
                    {tag}
                  </span>
                  <h3 className="mt-4 text-xl font-black leading-tight text-academy-text">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{text}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-black text-academy-gold">
                    {copy.readArticle} <ArrowRight size={16} />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded border border-slate-200 bg-academy-light p-8 text-center">
              <p className="text-xl font-black text-academy-text">{copy.noResults}</p>
              <p className="mt-2 text-slate-600">{copy.noResultsHint}</p>
            </div>
          )}
        </div>
      </section>

      <section className="dark-noise py-16 text-white">
        <div className="container-pad flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-academy-gold">
              Besoin d'un plan clair ?
            </p>
            <h2 className="mt-3 text-3xl font-black">Passez des ressources a l'action.</h2>
          </div>
          <Link
            href="/contact"
            className="button-glow inline-flex items-center justify-center gap-2 rounded bg-academy-gold px-6 py-4 text-sm font-black text-academy-dark"
          >
            Demander un entretien <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
