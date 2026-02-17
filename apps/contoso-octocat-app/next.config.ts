import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@octokit/rest", "commander", "chalk"],
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
