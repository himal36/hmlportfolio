import type { NextConfig } from "next";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isUserOrOrgSite = repository?.toLowerCase() === `${process.env.GITHUB_REPOSITORY?.split("/")[0]?.toLowerCase()}.github.io`;
const basePath = process.env.GITHUB_ACTIONS && repository && !isUserOrOrgSite ? `/${repository}` : "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  agentRules: false,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
};

export default nextConfig;
