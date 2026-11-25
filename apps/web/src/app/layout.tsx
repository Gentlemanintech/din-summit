import type { Metadata } from "next";
import { site } from "@/lib/site";
import "@fontsource-variable/inter";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "DIN Summit — Decarbonizing Infrastructure in Nigeria",
    template: "%s | DIN Summit",
  },
  description: site.description,
  icons: { icon: "/icon.svg" },
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
