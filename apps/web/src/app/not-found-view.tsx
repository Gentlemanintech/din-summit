import Link from "next/link";
import { PATHS } from "@/lib/paths";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: 760, marginLeft: "max(0px, calc((100% - var(--wrap)) / 2))" }}>
        <p className="eyebrow">Page not found</p>
        <h1 className="h1">We couldn&apos;t find that page.</h1>
        <p className="lead" style={{ marginBottom: 28 }}>It may have moved when an edition was archived. These are the places most people are looking for:</p>
        <div className="btn-row">
          <Link className="btn" href="/">Go to the homepage</Link>
          <Link className="btn btn-outline" href={PATHS.summits}>All summits</Link>
          <Link className="btn btn-outline" href={PATHS.resources}>Resources</Link>
        </div>
      </div>
    </section>
  );
}
