import Link from "next/link";

export function PageIntroduction({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="page-introduction">
      <Link href="/" className="back-link">
        ← Back to DIN
      </Link>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <div className="page-lead">{children}</div>
    </div>
  );
}
