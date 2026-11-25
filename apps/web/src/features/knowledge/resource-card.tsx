import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/content/articles";

export function ResourceCard({ article }: { article: Article }) {
  return (
    <article className="resource-card">
      <div className="resource-card__meta">
        <span>{article.type}</span>
        <span>Editorial draft</span>
      </div>
      <h3>
        <Link href={`/knowledge-hub/${article.slug}`}>
          {article.title}
          <ArrowUpRight size={20} aria-hidden="true" />
        </Link>
      </h3>
      <p>{article.summary}</p>
      <span className="resource-card__pillar">{article.pillar}</span>
    </article>
  );
}
