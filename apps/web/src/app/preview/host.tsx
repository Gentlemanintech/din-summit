"use client";
import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { mergeContent, summitCycle, type SiteContent, type StoredDoc } from "@din/content";
import { Chrome } from "@/components/chrome";
import { HomeView } from "@/views/home";
import { AboutView } from "@/views/about";
import { PillarView } from "@/views/pillar";
import { SectorView } from "@/views/sector";
import { SummitsView } from "@/views/summits";
import { SummitView } from "@/views/summit";
import { ResourcesView } from "@/views/resources";
import { ResourceView } from "@/views/resource";
import { GalleryView } from "@/views/gallery";
import { PartnersView } from "@/views/partners";
import { ReadinessView } from "@/views/readiness";
import { RequestView } from "@/views/request";
import { ContactView } from "@/views/contact";
import { PrivacyView } from "@/views/privacy";

type Message = { type: "din-preview"; path?: string; docs?: StoredDoc[] };

/**
 * The admin's live preview. The editor posts its unsaved draft here as the
 * person types; nothing is fetched from the content store with draft access.
 */
export function PreviewHost({ base, today, adminOrigin, initialPath }: { base: SiteContent; today: string; adminOrigin: string; initialPath: string }) {
  const [docs, setDocs] = useState<StoredDoc[]>([]);
  const [path, setPath] = useState(initialPath);
  useEffect(() => {
    const onMessage = (e: MessageEvent<Message>) => {
      if (e.origin !== adminOrigin || e.data?.type !== "din-preview") return;
      if (e.data.docs) setDocs(e.data.docs);
      if (e.data.path) setPath(e.data.path);
    };
    window.addEventListener("message", onMessage);
    window.parent.postMessage({ type: "din-preview-ready" }, adminOrigin);
    return () => window.removeEventListener("message", onMessage);
  }, [adminOrigin]);
  const c = useMemo(() => mergeContent(base, docs), [base, docs]);
  const cycle = summitCycle(c.summits, today);

  // Links move around inside the preview instead of leaving it.
  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a");
    if (!a) return;
    const href = a.getAttribute("href") ?? "";
    e.preventDefault();
    if (href.startsWith("/")) {
      setPath(href.split("#")[0]);
      window.scrollTo({ top: 0 });
      window.parent.postMessage({ type: "din-preview-path", path: href }, adminOrigin);
    }
  };
  return (
    <div onClickCapture={onClick}>
      <Chrome c={c} cycle={cycle}>{render(path, c, cycle, today)}</Chrome>
    </div>
  );
}

function render(path: string, c: SiteContent, cycle: ReturnType<typeof summitCycle>, today: string) {
  const [p, query = ""] = path.split("?");
  const parts = p.split("/").filter(Boolean);
  const q = new URLSearchParams(query);
  switch (parts[0]) {
    case undefined: return <HomeView c={c} cycle={cycle} today={today} />;
    case "about": return <AboutView c={c} cycle={cycle} />;
    case "pillars": return parts[2] === "readiness-check" ? <ReadinessView c={c} preview /> : <PillarView c={c} slug={parts[1] ?? c.pillars[0]?.slug} />;
    case "sectors": return <SectorView c={c} slug={parts[1] ?? c.sectors[0]?.slug} />;
    case "summits": return parts[1] ? <SummitView c={c} slug={parts[1]} cycle={cycle} /> : <SummitsView c={c} cycle={cycle} />;
    case "resources": return parts[1] ? <ResourceView c={c} slug={parts[1]} /> : <ResourcesView c={c} initialSector={q.get("sector") ?? ""} />;
    case "gallery": return <GalleryView c={c} initialEdition={q.get("edition") ?? "all"} />;
    case "partners": return <PartnersView c={c} />;
    case "readiness-check": return <ReadinessView c={c} preview />; // the old address
    case "request": return <RequestView c={c} cycle={cycle} preview />;
    case "contact": return <ContactView c={c} preview />;
    case "privacy": return <PrivacyView c={c} />;
    default: return <HomeView c={c} cycle={cycle} today={today} />;
  }
}
