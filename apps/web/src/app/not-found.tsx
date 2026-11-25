import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-shell standalone-message">
      <p className="eyebrow">404</p>
      <h1>This page isn’t here.</h1>
      <p>Return to the DIN platform to find your next step.</p>
      <Link href="/" className="button">
        Back to DIN
      </Link>
    </main>
  );
}
