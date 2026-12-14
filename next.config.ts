import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  // Set by CI for GitHub Pages project sites (user.github.io/repo). Empty for a custom domain or local dev.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  images: { unoptimized: true }, // static export; assets are pre-optimised WebP
  reactStrictMode: true,
  poweredByHeader: false,
};

export default config;
