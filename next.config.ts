import type { NextConfig } from "next";

// Static export for GitHub Pages (custom domain, so no basePath needed).
const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;
