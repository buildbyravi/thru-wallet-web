import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ArticleJsonLd } from "@/components/JsonLd";
import { MarkdownContent } from "@/components/MarkdownContent";
import { docs, getDoc } from "@/content/docs";
import { pageMetadata } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return docs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) {
    return { title: "Document not found", robots: { index: false, follow: true } };
  }
  // Key the metadata off the resolved slug: a retired slug resolves to a document that is served
  // at another path, and that path is the one the metadata map holds.
  return pageMetadata(`/docs/${doc.slug}`);
}

export default async function DocPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) notFound();
  const index = docs.findIndex((item) => item.slug === doc.slug);
  const previous = docs[index - 1];
  const next = docs[index + 1];

  return (
    <main className="mx-auto grid max-w-[1120px] gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[220px_minmax(0,1fr)]">
      {/* No dates: these documents do not carry publication dates, and this site does not invent
          them. The Article graph says what the page is, and stops there. */}
      <ArticleJsonLd headline={doc.title} description={doc.description} path={`/docs/${doc.slug}`} />
      <aside className="lg:sticky lg:top-8 lg:self-start">
        <p className="label text-warm">Docs</p>
        <nav aria-label="Documents" className="mt-3 space-y-1">
          {docs.map((item) => (
            <Link
              key={item.slug}
              href={`/docs/${item.slug}`}
              className={`block py-1 text-sm ${item.slug === doc.slug ? "text-ink" : "text-warm hover:text-ink"}`}
              aria-current={item.slug === doc.slug ? "page" : undefined}
            >
              {item.title}
            </Link>
          ))}
        </nav>
      </aside>
      <article className="min-w-0 max-w-3xl">
        <Breadcrumb
          items={[
            { name: "Home", path: "/" },
            { name: "Docs", path: "/docs" },
            { name: doc.title, path: `/docs/${doc.slug}` },
          ]}
        />
        <p className="label mt-3 text-accent-dark">{doc.tag}</p>
        <h1 className="mt-3 font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[0.98] font-light tracking-[-0.035em]">
          {doc.title}
        </h1>
        <p className="mt-4 text-lg text-warm">{doc.description}</p>
        <div className="mt-8">
          <MarkdownContent markdown={doc.markdown} />
        </div>
        <div className="mt-12 flex justify-between gap-4 border-t border-rule pt-5 text-sm">
          {previous ? (
            <Link className="text-link" href={`/docs/${previous.slug}`}>
              {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link className="text-link" href={`/docs/${next.slug}`}>
              {next.title}
            </Link>
          ) : null}
        </div>
      </article>
    </main>
  );
}
