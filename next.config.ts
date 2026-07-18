import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const githubPagesRepositoryName =
  process.env.GITHUB_PAGES_REPOSITORY_NAME ?? "six-sex-ultra";
const githubPagesBasePath = `/${githubPagesRepositoryName}`;

const nextConfig: NextConfig = {
  ...(isGitHubPages
    ? {
        assetPrefix: `${githubPagesBasePath}/`,
        basePath: githubPagesBasePath,
        images: {
          unoptimized: true,
        },
        output: "export",
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
