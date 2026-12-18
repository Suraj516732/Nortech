import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    // WebP only — AVIF first-hit encode on Vercel is slow and leaves dark empty cards.
    formats: ["image/webp"],
    qualities: [65, 70, 75],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Tighter mobile-first breakpoints so phones don’t pull desktop-width files.
    deviceSizes: [480, 640, 750, 828, 1080, 1280, 1600],
    imageSizes: [64, 96, 128, 256, 384],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" }],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  // 301 redirects from old WordPress URLs — awaiting Suraj’s old URL list.
  // async redirects() {
  //   return [
  //     { source: "/old-path/", destination: "/new-path", permanent: true },
  //   ];
  // },
};

export default nextConfig;
