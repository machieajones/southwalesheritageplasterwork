import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is a single static page in public/index.html for now.
  async rewrites() {
    return [{ source: "/", destination: "/index.html" }];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
