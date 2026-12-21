import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "@/styles/site.css";

// Manrope stands in for Stem until the licensed font files are supplied.
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000"),
  title: { default: "DIN Summit — Decarbonizing Infrastructure in Nigeria", template: "%s | DIN Summit" },
  description:
    "A recurring national platform that convenes government, capital and project developers to turn Nigeria's climate and infrastructure ambition into a bankable investment pipeline.",
  icons: { icon: "/img/logos/din-emblem.png" },
  openGraph: { type: "website", siteName: "DIN Summit", images: ["/img/photos/p27.jpg"] },
  robots: process.env.ALLOW_INDEXING === "true" ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#00332E" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
