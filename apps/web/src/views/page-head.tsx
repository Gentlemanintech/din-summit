import Link from "next/link";
import type { ReactNode } from "react";

export function PageHead({ eyebrow, title, lead, crumbs, children }: { eyebrow?: string; title: string; lead?: string; crumbs?: [string, string][]; children?: ReactNode }) {
  return (
    <section className="page-head">
      <div className="wrap">
        {crumbs && (
          <p className="crumbs">
            {crumbs.map(([label, href], i) => (
              <span key={href}>
                {i > 0 && " / "}
                {href ? <Link href={href}>{label}</Link> : label}
              </span>
            ))}
          </p>
        )}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="h1">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
