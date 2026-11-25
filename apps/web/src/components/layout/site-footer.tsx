import Link from "next/link";
import { ArrowUpRight, Linkedin, Instagram, Youtube } from "lucide-react";
import { footerGroups, socialChannels } from "@/content/home-closing";
import { Brand } from "./brand";

const socialIcons = [Linkedin, Instagram, null, Youtube];

export function SiteFooter({
  groups = footerGroups,
  channels = socialChannels,
}: {
  groups?: typeof footerGroups;
  channels?: typeof socialChannels;
}) {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div className="site-footer__identity">
          <Brand />
          <p>
            Connecting ideas, people and capital for a more resilient Nigeria.
          </p>
          <span className="site-footer__location">
            Rooted in Nigeria. Built on collaboration.
          </span>
          <div
            className="site-footer__socials"
            aria-label="Social media channels"
          >
            {channels.map((channel) => {
              const Icon =
                socialIcons[
                  ["LinkedIn", "Instagram", "X", "YouTube"].indexOf(
                    channel.label,
                  )
                ];
              const content = (
                <>
                  {Icon ? (
                    <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
                  ) : (
                    <span aria-hidden="true">𝕏</span>
                  )}
                  <span className="sr-only">
                    {channel.label}
                    {!channel.href && " — official profile coming soon"}
                  </span>
                </>
              );
              return channel.href ? (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={channel.label}
                >
                  {content}
                </a>
              ) : (
                <span
                  key={channel.label}
                  className="site-footer__social-placeholder"
                  title={`${channel.label} — official profile coming soon`}
                >
                  {content}
                </span>
              );
            })}
          </div>
          <p className="site-footer__social-note">
            Social channels · Official links coming soon
          </p>
        </div>
        {groups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2>{group.title}</h2>
            {group.links.map((link) => (
              <Link key={link.label} href={link.href}>
                {link.label}
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="site-footer__note">
        <span>© {new Date().getFullYear()} DIN Summit</span>
        <Link href="/privacy">Privacy & data protection</Link>
        <span>Development preview · Sample content</span>
      </div>
    </footer>
  );
}
