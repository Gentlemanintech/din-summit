import type { Metadata } from "next";
import { PageIntroduction } from "@/components/ui/page-introduction";

export const metadata: Metadata = { title: "Privacy" };
export default function PrivacyPage() {
  return (
    <div className="section-shell content-page">
      <PageIntroduction eyebrow="Privacy" title="Your information matters.">
        <p>
          The approved DIN privacy notice and data protection contact will be
          published before registration or project submissions open.
        </p>
      </PageIntroduction>
      <div className="prose">
        <h2>About this preview</h2>
        <p>
          This development preview has no registration collection, payment
          processing, analytics or marketing tracking configured. Checklist
          answers exist only in the current browser page and are discarded when
          it reloads.
        </p>
        <p>
          The hosting environment may process basic request data to serve the
          site. A complete approved notice covering hosting, service providers,
          retention and your rights is required before public launch.
        </p>
      </div>
    </div>
  );
}
