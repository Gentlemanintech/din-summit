import type { ReactNode } from "react";
import type { Cycle, SiteContent } from "@din/content";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { Announcement } from "./announcement";

export function Chrome({ c, cycle, children }: { c: SiteContent; cycle: Cycle; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Announcement cycle={cycle} />
      <SiteHeader pillars={c.pillars} sectors={c.sectors} summits={c.summits} cycle={cycle} />
      <main id="main">{children}</main>
      <SiteFooter settings={c.settings} pillars={c.pillars} />
    </>
  );
}
