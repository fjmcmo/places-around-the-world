import type { NextConfig } from "next";

// Older links, from when each landmark had its own page.
const landmarks: Record<string, string[]> = {
  cordoba: ["mezquita", "medina-azahara"],
  granada: ["alhambra", "albaicin", "generalife"],
  seville: ["real-alcazar", "giralda"],
};

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  redirects: async () =>
    Object.entries(landmarks).flatMap(([city, slugs]) =>
      slugs.map((slug) => ({
        source: `/spain/${slug}`,
        destination: `/spain/${city}#${slug}`,
        permanent: true,
      })),
    ),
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
