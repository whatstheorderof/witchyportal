import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75, 85],
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
  serverExternalPackages: ["all-the-cities"],
  outputFileTracingIncludes: {
    "/api/places": ["./node_modules/all-the-cities/cities.pbf"],
    "/birth-chart": ["./node_modules/all-the-cities/cities.pbf"],
    // Social preview images read fonts and pre-cropped photos from ./assets
    "/**/opengraph-image*": ["./assets/**/*"],
    "/opengraph-image*": ["./assets/**/*"],
  },
  experimental: {
    serverActions: { bodySizeLimit: "25mb" },
  },
  // Addresses from the original WordPress witchyportal.com, so old links and bookmarks still work.
  async redirects() {
    const old: [string, string][] = [
      ["what-i-do", "/services"],
      ["new-service", "/services#dates"],
      ["courses", "/services"],
      ["party-hire", "/services#events"],
      ["my-craft", "/about#craft"],
      ["contact", "/contact"],
    ];
    return [
      // Next.js removes the trailing slash first, so /index.php/what-i-do/ is covered too.
      ...old.map(([from, to]) => ({ source: `/index.php/${from}`, destination: to, permanent: true })),
      { source: "/index.php", destination: "/", permanent: true },
      // Common ways people type the birth chart address
      { source: "/natal-chart", destination: "/birth-chart", permanent: true },
      { source: "/birthchart", destination: "/birth-chart", permanent: true },
      { source: "/zodiac-signs", destination: "/zodiac", permanent: true },
      // One public address: www goes to witchyportal.org. (The witchyportal.vercel.app address keeps working;
      // canonical links on every page already point search engines to witchyportal.org.)
      { source: "/:path*", has: [{ type: "host", value: "www.witchyportal.org" }], destination: "https://witchyportal.org/:path*", permanent: true },
      // Courses are no longer offered.
      { source: "/courses", destination: "/services", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Public pages may be framed by this site and by Whop (the Website Embed app in Yulia's
          // Whop store shows witchyportal.org inside Whop). Admin and API stay same-origin only (below).
          { key: "Content-Security-Policy", value: "frame-ancestors 'self' https://whop.com https://*.whop.com" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      ...["/admin/:path*", "/api/:path*"].map((source) => ({
        source,
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
        ],
      })),
      // Let Vercel's CDN keep public pages for 15 minutes (and serve a stale copy for up to an hour
      // while it refreshes in the background), so repeat visits and crawlers don't each render the
      // page again. Pages are the same for everyone: the language is in the URL and personal things
      // (saved chart, favourites, journal) live in the browser. Admin edits show within ~15 minutes;
      // a new deployment clears the cache. Not for previews (?preview=1) or signed-in admins.
      {
        source: "/:path*",
        missing: [
          { type: "query", key: "preview" },
          { type: "cookie", key: "wp_admin" },
        ],
        headers: [{ key: "Vercel-CDN-Cache-Control", value: "max-age=900, stale-while-revalidate=3600" }],
      },
      // Never cache these (a later rule wins over the one above).
      ...["/admin/:path*", "/api/:path*", "/booking/:path*", "/retreats/:slug/book", "/:lang/retreats/:slug/book", "/:lang/booking/:path*"].map((source) => ({
        source,
        headers: [{ key: "Vercel-CDN-Cache-Control", value: "no-store" }],
      })),
    ];
  },
};

export default nextConfig;
