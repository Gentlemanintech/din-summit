import Link from "next/link";
import {
  ArrowUpRight,
  Landmark,
  Network,
  Leaf,
  Sun,
  Waves,
} from "lucide-react";
import { partnerPreview, closingInvitation } from "@/content/home-closing";

const partnerIcons = [Landmark, Waves, Network, Leaf, Sun];

export function HomeClosing({
  partners = partnerPreview,
  invitation = closingInvitation,
}: {
  partners?: typeof partnerPreview;
  invitation?: typeof closingInvitation;
}) {
  return (
    <>
      <section
        className="partner-preview section-shell"
        id="partners"
        aria-labelledby="partners-heading"
      >
        <div className="partner-preview__heading">
          <div>
            <p className="eyebrow">{partners.eyebrow}</p>
            <h2 id="partners-heading">{partners.heading}</h2>
          </div>
          <p>{partners.description}</p>
        </div>
        <ul
          className="partner-preview__logos"
          aria-label="Illustrative partners"
        >
          {partners.partners.map((partner, index) => {
            const Icon =
              partnerIcons[
                ["landmark", "bridge", "network", "leaf", "sun"].indexOf(
                  partner.symbol,
                )
              ] || Landmark;
            return (
              <li key={partner.name}>
                <Icon size={32} strokeWidth={1.25} aria-hidden="true" />
                <div>
                  <span
                    className={`partner-preview__name partner-preview__name--${index}`}
                  >
                    {partner.name}
                  </span>
                  <span className="partner-preview__descriptor">
                    {partner.descriptor}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="partner-preview__note">{partners.note}</p>
      </section>
      <section className="closing-invitation" aria-labelledby="closing-heading">
        <div className="closing-invitation__orbit" aria-hidden="true">
          <span />
          <span />
          <span />
          <ArrowUpRight strokeWidth={0.7} />
        </div>
        <div className="section-shell closing-invitation__inner">
          <p className="eyebrow">{invitation.eyebrow}</p>
          <h2 id="closing-heading">{invitation.heading}</h2>
          <p className="closing-invitation__description">
            {invitation.description}
          </p>
          <div className="closing-invitation__actions">
            <Link className="button" href={invitation.primary.href}>
              {invitation.primary.label}
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
            <Link href={invitation.secondary.href}>
              {invitation.secondary.label}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <p className="closing-invitation__signoff">
            People. Partnerships. Projects. Progress.
          </p>
        </div>
      </section>
    </>
  );
}
