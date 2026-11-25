"use client";
import { useEffect, useState } from "react";
import { normalizeSiteContent } from "@/sanity/normalize";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroCarousel } from "@/features/home/hero-carousel";
import { PillarsSection } from "@/features/pillars/pillars-section";
import { SummitSpotlight } from "@/features/home/summit-spotlight";
import { KnowledgePreview } from "@/features/home/knowledge-preview";
import { HomeClosing } from "@/features/home/home-closing";
const adminOrigin = new URL(
  process.env.NEXT_PUBLIC_ADMIN_URL || "http://127.0.0.1:3334",
).origin;
export function HomepageReview({
  settings,
  heroOnly = false,
}: {
  settings: Record<string, unknown>;
  heroOnly?: boolean;
}) {
  const [review, setReview] = useState<{
    content: ReturnType<typeof normalizeSiteContent>;
    revision: string;
    selectedKey?: string;
  } | null>(null);
  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.origin !== adminOrigin || event.source !== window.parent)
        return;
      if (event.data?.type === "din:preview-ping") {
        window.parent.postMessage({ type: "din:review-ready" }, adminOrigin);
        return;
      }
      if (event.data?.type !== "din:review-document") return;
      setReview({
        content: normalizeSiteContent(
          { home: event.data.home, settings },
          { draft: true },
        ),
        revision: String(event.data.revision || ""),
        selectedKey:
          typeof event.data.selectedKey === "string"
            ? event.data.selectedKey
            : undefined,
      });
    }
    window.addEventListener("message", receive);
    window.parent.postMessage({ type: "din:review-ready" }, adminOrigin);
    return () => window.removeEventListener("message", receive);
  }, [settings]);
  useEffect(() => {
    if (review)
      window.parent.postMessage(
        { type: "din:review-rendered", revision: review.revision },
        adminOrigin,
      );
  }, [review]);
  if (!review)
    return (
      <main style={{ padding: 50, fontFamily: "sans-serif" }}>
        Open this private preview from the DIN admin review panel.
      </main>
    );
  const content = review.content;
  return (
    <>
      {!heroOnly && (
        <div
          style={{
            padding: "8px 20px",
            background: "#e8eddf",
            fontSize: 12,
            textAlign: "center",
          }}
        >
          UNPUBLISHED DRAFT · Interactions are enabled. Links open separately.
        </div>
      )}
      <div
        onClickCapture={(event) => {
          const link = (event.target as HTMLElement).closest("a");
          if (!link) return;
          const href = link.getAttribute("href");
          if (!href || href.startsWith("#")) return;
          const target = new URL(href, window.location.origin);
          if (
            target.origin === window.location.origin &&
            target.pathname === "/" &&
            target.hash
          ) {
            event.preventDefault();
            event.stopPropagation();
            document
              .getElementById(target.hash.slice(1))
              ?.scrollIntoView({ behavior: "smooth" });
            return;
          }
          if (!["https:", "http:"].includes(target.protocol)) return;
          event.preventDefault();
          event.stopPropagation();
          if (["https:", "http:"].includes(target.protocol))
            window.open(target.href, "_blank", "noopener,noreferrer");
        }}
      >
        {!heroOnly && <SiteHeader />}
        <main id="main-content">
          <HeroCarousel
            selectedId={review.selectedKey}
            autoAdvance={!heroOnly}
            {...content.heroMedia}
            slides={content.heroSlides}
          />
          {!heroOnly && (
            <>
              <PillarsSection />
              <SummitSpotlight content={content.summit} />
              <KnowledgePreview />
              <HomeClosing
                partners={content.partners}
                invitation={content.invitation}
              />
            </>
          )}
        </main>
        {!heroOnly && (
          <SiteFooter
            groups={content.footerGroups}
            channels={content.socialChannels}
          />
        )}
      </div>
    </>
  );
}
