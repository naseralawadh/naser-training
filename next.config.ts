import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Arabic is the default language.
  redirects: async () => [{ source: "/", destination: "/ar", permanent: false }],
  images: { remotePatterns: [{ protocol: "https", hostname: "books.google.com" }] },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
