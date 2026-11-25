import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { SummitSpotlight } from "@/features/home/summit-spotlight";
import { getSiteContent } from "@/sanity/content";
export const metadata: Metadata = {
  title: "The Summit",
  description: "The flagship DIN convening for policy, projects and capital.",
};
const participation = [
  {
    number: "01",
    title: "Public leadership",
    description:
      "Connect policy priorities with the people preparing and delivering infrastructure.",
  },
  {
    number: "02",
    title: "Projects & investment",
    description:
      "Bring project needs, preparation questions and investment perspectives into the conversation.",
  },
  {
    number: "03",
    title: "Knowledge & collaboration",
    description:
      "Share evidence, build relationships and contribute practical experience.",
  },
];
export default async function SummitPage() {
  const { summit } = await getSiteContent();
  return (
    <>
      <section className="summit-page-hero" aria-labelledby="summit-page-title">
        <div className="summit-page-hero__copy">
          <Link href="/" className="summit-page-hero__breadcrumb">
            DIN / Summit & events
          </Link>
          <p className="eyebrow">{summit.theme}</p>
          <h1 id="summit-page-title">{summit.heading}</h1>
          <p>{summit.introduction}</p>
          <div className="summit-page-hero__actions">
            <Link className="summit-feature__primary" href="/summit/register">
              Registration information
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <a href="#summit-spotlight">
              Explore the agenda
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <figure className="summit-page-hero__image">
          <Image
            src="/images/din-video-poster.jpg"
            fill
            priority
            sizes="(max-width:760px) 100vw, 52vw"
            alt="A participant listening during the DIN Summit film"
          />
          <figcaption>
            DIN SUMMIT <span>People. Partnerships. Progress.</span>
          </figcaption>
        </figure>
      </section>
      <div className="summit-page-status">
        <div className="section-shell">
          <strong>
            <span />
            {summit.note}
          </strong>
          <p>{summit.status}</p>
          <a href="#attending">
            Planning your participation
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
      <SummitSpotlight content={summit} variant="page" />
      <section
        className="section-shell summit-participation"
        aria-labelledby="participation-title"
      >
        <header>
          <p className="eyebrow">A shared platform</p>
          <h2 id="participation-title">
            Different perspectives.
            <br />
            One direction of travel.
          </h2>
          <p>{summit.description}</p>
        </header>
        <div>
          {participation.map((item) => (
            <article key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <Link href="/contact">
          Explore a partnership with DIN
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </section>
      <section
        className="summit-attending"
        id="attending"
        aria-labelledby="attending-title"
      >
        <div className="section-shell summit-attending__inner">
          <div>
            <p className="eyebrow">Before you attend</p>
            <h2 id="attending-title">
              Your next step
              <br />
              starts here.
            </h2>
            <p>
              We’ll share confirmed event information here as preparations
              progress.
            </p>
            <div className="summit-attending__details">
              <span>
                <CalendarDays size={17} aria-hidden="true" /> Date to be
                announced
              </span>
              <span>
                <MapPin size={17} aria-hidden="true" /> Venue to be announced
              </span>
            </div>
            <Link className="summit-feature__primary" href="/summit/register">
              Registration information
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="summit-attending__faq">
            <details open>
              <summary>
                How will registration work?
                <PlusMark />
              </summary>
              <p>
                Once registration opens, express interest to receive a payment
                link by email. A QR admission ticket will be issued after
                payment is confirmed. Registration is not open yet.
              </p>
            </details>
            <details>
              <summary>
                Where can I find the agenda and speakers?
                <PlusMark />
              </summary>
              <p>
                The programme, speaker lineup and venue details will be
                published here once confirmed.
              </p>
            </details>
            <details>
              <summary>
                What happens after the summit?
                <PlusMark />
              </summary>
              <p>
                Approved reports, insights and summit outputs will be shared in
                the <Link href="/knowledge-hub">Knowledge Hub</Link> to support
                learning and continued collaboration.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
function PlusMark() {
  return <span aria-hidden="true">+</span>;
}
