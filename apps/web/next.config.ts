import type { NextConfig } from "next";

const admin = new URL(process.env.NEXT_PUBLIC_ADMIN_URL ?? "http://127.0.0.1:3334").origin;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  transpilePackages: ["@din/content", "@din/db"],
  serverExternalPackages: ["pg"],
  async headers() {
    const common = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    return [
      { source: "/((?!preview).*)", headers: [...common, { key: "Content-Security-Policy", value: "frame-ancestors 'none'" }] },
      // Only the admin may frame the live preview.
      { source: "/preview", headers: [...common, { key: "Content-Security-Policy", value: `frame-ancestors ${admin}` }] },
    ];
  },
  async redirects() {
    return [
      { source: "/readiness-check", destination: "/pillars/project-origination/readiness-check", permanent: true },
      { source: "/knowledge-hub", destination: "/resources", permanent: true },
      { source: "/knowledge-hub/:slug", destination: "/resources", permanent: true },
      { source: "/summit", destination: "/summits", permanent: true },
      { source: "/summit/past", destination: "/summits", permanent: true },
      { source: "/summit/register", destination: "/request", permanent: true },
      { source: "/summit/:slug", destination: "/summits/:slug", permanent: true },
      { source: "/project-origination", destination: "/readiness-check", permanent: true },
      { source: "/policy-strategy", destination: "/pillars/policy-and-strategy", permanent: true },
      { source: "/climate-finance", destination: "/pillars/climate-finance", permanent: true },
    ];
  },
};

export default nextConfig;
