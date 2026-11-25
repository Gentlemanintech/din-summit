"use client";

import { useState } from "react";
import { articles } from "@/content/articles";
import { ResourceCard } from "./resource-card";

export function ResourceLibrary() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [pillar, setPillar] = useState("all");
  const results = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(query.trim().toLowerCase()) &&
      (type === "all" || type === article.type) &&
      (pillar === "all" || pillar === article.pillar),
  );
  return (
    <section aria-label="Resource library">
      <div className="library-filters">
        <div>
          <label htmlFor="resource-search">Search by title</label>
          <input
            id="resource-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a resource"
          />
        </div>
        <div>
          <label htmlFor="resource-type">Content type</label>
          <select
            id="resource-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="all">All types</option>
            <option>Guide</option>
            <option>Insight</option>
          </select>
        </div>
        <div>
          <label htmlFor="resource-pillar">Pillar</label>
          <select
            id="resource-pillar"
            value={pillar}
            onChange={(e) => setPillar(e.target.value)}
          >
            <option value="all">All pillars</option>
            {Array.from(new Set(articles.map((a) => a.pillar))).map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>
      <p className="result-count" role="status">
        {results.length} {results.length === 1 ? "resource" : "resources"} ·
        Editorial drafts for review
      </p>
      {results.length ? (
        <div className="resource-grid">
          {results.map((article) => (
            <ResourceCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No matching resources</h2>
          <p>Try another title or clear your filters.</p>
          <button
            className="button"
            onClick={() => {
              setQuery("");
              setType("all");
              setPillar("all");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
