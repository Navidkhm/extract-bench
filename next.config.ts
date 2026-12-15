import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components: Next's new default rendering model (mandatory in the next major).
  cacheComponents: true,
  partialPrefetching: true,
  // Stop `next dev` from writing managed blocks into local agent files.
  agentRules: false,
  experimental: { agentUpgrade: false },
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
