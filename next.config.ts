import type { NextConfig } from "next";

// Static export for GitHub Pages (custom domain, so no basePath needed).
const nextConfig: NextConfig = {
  output: "export",
  // /tools/enclosure/index.html instead of tools/enclosure.html — clean URLs on GitHub Pages
  trailingSlash: true,
};

export default nextConfig;
