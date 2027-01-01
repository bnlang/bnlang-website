import type { NextConfig } from "next";

// A static site: `next build` writes plain files to out/, served by GitHub Pages.
// (Cache Components and partial prefetching do not work with a static export.)
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // pages as folder/index.html, as GitHub Pages serves them
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
    globalNotFound: true, // one 404 page (out/404.html) for both root layouts
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  allowedDevOrigins: ['192.168.0.177'],
};

export default nextConfig;
