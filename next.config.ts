import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/adapter-neon", "@neondatabase/serverless"],
  experimental: {
    staticGenerationRetryCount: 3,
    staticGenerationMaxConcurrency: 1,
  },
  /**
   * Pages retired by the Harvest Tribe Global content guide (Dec 2026).
   * Temporary (307) while the guide awaits final leadership approval.
   */
  async redirects() {
    return [
      { source: "/school-of-ministry", destination: "/ministries#school-of-ministry", permanent: false },
      { source: "/harvest-tribe-global", destination: "/about", permanent: false },
      {
        source: "/events/gathering-of-kingdom-lions-and-ministers-conference-2026",
        destination: "/events/gathering-of-kingdom-lions",
        permanent: false,
      },
      {
        source: "/events/gathering-of-kingdom-lions-2-0",
        destination: "/events/gathering-of-kingdom-lions",
        permanent: false,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Hero mobile art uses 70, everything else the default 75.
    qualities: [70, 75],
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
