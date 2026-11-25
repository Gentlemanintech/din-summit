import { PublishedContentSync } from "@/sanity/published-content-sync";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

import { getSiteContent } from "@/sanity/content";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = await getSiteContent();
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">{children}</main>
      <PublishedContentSync />
      <SiteFooter
        groups={content.footerGroups}
        channels={content.socialChannels}
      />
    </>
  );
}
