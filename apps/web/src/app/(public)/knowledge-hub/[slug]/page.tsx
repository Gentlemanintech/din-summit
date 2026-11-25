import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/content/articles";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}
export const dynamicParams = false;
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  return { title: article?.title, description: article?.summary };
}
export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  return (
    <article className="article-page section-shell">
      <Link href="/knowledge-hub" className="back-link">
        ← Knowledge Hub
      </Link>
      <p className="eyebrow">
        {article.type} · {article.pillar}
      </p>
      <h1>{article.title}</h1>
      <p className="article-summary">{article.summary}</p>
      <aside className="draft-notice">
        Editorial draft for client review. This is not an approved DIN
        publication.
      </aside>
      <div className="prose">
        {article.body.map((block) => (
          <section key={block.heading}>
            <h2>{block.heading}</h2>
            <p>{block.text}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
