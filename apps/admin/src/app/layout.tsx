import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./admin.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: { default: "DIN Console", template: "%s · DIN Console" },
  robots: { index: false, follow: false },
  icons: { icon: "/din-emblem.png" },
};
export const viewport: Viewport = { themeColor: "#00332E" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
