import { getResourceBySlug, resourceArticles } from "@/components/resourceContent";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type ResourcePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return resourceArticles.map((article) => ({
    slug: article.slug
  }));
}

export async function generateMetadata({ params }: ResourcePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getResourceBySlug(slug);

  if (!article) {
    return {
      title: "Ressource"
    };
  }

  return {
    title: article.title,
    description: article.text
  };
}

export default async function ResourceDetailPage({ params }: ResourcePageProps) {
  const { slug } = await params;
  const article = getResourceBySlug(slug);

  if (!article) {
    notFound();
  }

  const Icon = article.icon;

  return (
    <main className="bg-academy-light pt-20">
      <section className="bg-white py-16">
        <div className="container-pad">
          <Link
            href="/ressources"
            className="inline-flex items-center gap-2 text-sm font-black text-academy-gold"
          >
            <ArrowLeft size={16} />
            Retour aux ressources
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-[0.72fr_0.28fr]">
            <article>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-academy-gold px-4 py-2 text-xs font-black uppercase text-academy-dark">
                  {article.tag}
                </span>
                <span className="rounded-full border border-slate-200 px-4 py-2 text-xs font-black uppercase text-slate-500">
                  {article.readTime}
                </span>
              </div>
              <h1 className="mt-8 max-w-4xl text-5xl font-black leading-tight text-academy-text sm:text-6xl">
                {article.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">{article.text}</p>
            </article>

            <aside className="rounded border border-slate-200 bg-academy-light p-6">
              <span className="grid h-14 w-14 place-items-center rounded bg-academy-gold/15 text-academy-gold">
                <Icon size={28} />
              </span>
              <p className="mt-5 text-xs font-black uppercase tracking-[0.18em] text-academy-gold">
                Dans ce guide
              </p>
              <div className="mt-4 grid gap-3">
                {article.sections.map((section) => (
                  <a
                    key={section.title}
                    href={`#${section.title.toLowerCase().replaceAll(" ", "-")}`}
                    className="text-sm font-bold leading-6 text-academy-text hover:text-academy-gold"
                  >
                    {section.title}
                  </a>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-pad grid gap-10 lg:grid-cols-[0.68fr_0.32fr]">
          <div className="grid gap-6">
            {article.sections.map((section) => (
              <article
                key={section.title}
                id={section.title.toLowerCase().replaceAll(" ", "-")}
                className="rounded border border-slate-200 bg-white p-7"
              >
                <h2 className="text-2xl font-black text-academy-text">{section.title}</h2>
                <p className="mt-4 leading-8 text-slate-600">{section.body}</p>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded border border-slate-200 bg-white p-6">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-academy-gold">
              Checklist
            </p>
            <div className="mt-5 grid gap-4">
              {article.checklist.map((item) => (
                <div key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-academy-gold" size={19} />
                  <p className="text-sm font-semibold leading-6 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="dark-noise py-16 text-white">
        <div className="container-pad flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-academy-gold">
              Aller plus loin
            </p>
            <h2 className="mt-3 text-3xl font-black">Transformez ce guide en plan d'action.</h2>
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
