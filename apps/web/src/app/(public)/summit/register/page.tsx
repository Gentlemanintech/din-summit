import type { Metadata } from "next";
import { PageIntroduction } from "@/components/ui/page-introduction";
import { ArrowLink } from "@/components/ui/arrow-link";

export const metadata: Metadata = { title: "Express interest" };
export default function InterestPage() {
  return (
    <div className="section-shell content-page">
      <PageIntroduction
        eyebrow="Attend the summit"
        title="Be part of the conversation."
      >
        <p>
          Registration is not open yet. The event date, venue and participation
          details will be announced here.
        </p>
      </PageIntroduction>
      <section className="empty-state">
        <p className="eyebrow">How it will work</p>
        <h2>From interest to admission.</h2>
        <ol className="steps-list">
          <li>
            <strong>Express interest</strong>
            <span>Submit your details when registration opens.</span>
          </li>
          <li>
            <strong>Complete payment</strong>
            <span>Follow the payment link sent to your email.</span>
          </li>
          <li>
            <strong>Receive your ticket</strong>
            <span>Your QR admission ticket follows confirmed payment.</span>
          </li>
        </ol>
        <p>No personal details or payments are collected on this preview.</p>
        <ArrowLink href="/summit">Return to the summit</ArrowLink>
      </section>
    </div>
  );
}
