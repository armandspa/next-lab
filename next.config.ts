import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */

  output: 'standalone',

  experimental: {
    agentUpgrade: 'security',
    agentFeedback: true,
  },
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  reactStrictMode: true,
};

export default nextConfig;
