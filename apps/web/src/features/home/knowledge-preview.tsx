import { ArrowLink } from "@/components/ui/arrow-link";
import { articles } from "@/content/articles";
import { ResourceCard } from "@/features/knowledge/resource-card";

export function KnowledgePreview() {
  return (
    <section
      className="knowledge-preview section-shell"
      aria-labelledby="knowledge-heading"
    >
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">Knowledge Hub</p>
          <h2 id="knowledge-heading">Knowledge for the next step.</h2>
        </div>
        <ArrowLink href="/knowledge-hub" diagonal>
          All resources
        </ArrowLink>
      </div>
      <p className="section-introduction">
        Initial editorial drafts for review. Approved reports and summit outputs
        will be added here.
      </p>
      <div className="resource-grid">
        {articles.map((article) => (
          <ResourceCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}
