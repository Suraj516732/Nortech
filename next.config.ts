import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    // Site photos are already compressed WebP (largest ~160 KB). Skipping `/_next/image`
    // serves those originals directly so cards do not sit on the dark blur placeholder.
    unoptimized: true,
    qualities: [65, 70, 75],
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
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/team/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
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
