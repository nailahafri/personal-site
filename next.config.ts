import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  // English and Indonesian have separate root layouts, so the 404 page needs its own document.
  experimental: { globalNotFound: true },
};

export default nextConfig;
