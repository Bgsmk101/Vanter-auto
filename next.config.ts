import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPages ? "/Vanter-auto" : "",
  assetPrefix: isGitHubPages ? "/Vanter-auto/" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
