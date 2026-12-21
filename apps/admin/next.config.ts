import type { NextConfig } from "next";

const site = new URL(process.env.NEXT_PUBLIC_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000").origin;

const config: NextConfig = {
  poweredByHeader: false,
  transpilePackages: ["@din/content", "@din/db"],
  serverExternalPackages: ["pg"],
  experimental: { serverActions: { bodySizeLimit: "45mb" } },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "same-origin" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Content-Security-Policy", value: `frame-ancestors 'none'; frame-src ${site}` },
        ],
      },
    ];
  },
  async rewrites() {
    // Uploaded files are served by the public site; show them in the console too.
    return [{ source: "/media/:path*", destination: `${site}/media/:path*` }];
  },
};
export default config;
