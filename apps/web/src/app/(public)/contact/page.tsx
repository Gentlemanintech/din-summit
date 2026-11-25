import type { Metadata } from "next";
import { PageIntroduction } from "@/components/ui/page-introduction";
import { ArrowLink } from "@/components/ui/arrow-link";

export const metadata: Metadata = { title: "Contact" };
export default function ContactPage() {
  return (
    <div className="section-shell content-page">
      <PageIntroduction
        eyebrow="Get involved"
        title="Progress starts with a conversation."
      >
        <p>
          Whether you’re exploring a partnership, preparing a project or
          planning to attend the summit, there’s a place for your perspective.
        </p>
      </PageIntroduction>
      <div className="empty-state">
        <h2>Contact details coming soon.</h2>
        <p>Official DIN contact channels will be published once confirmed.</p>
        <ArrowLink href="/summit">Explore the summit</ArrowLink>
      </div>
    </div>
  );
}
