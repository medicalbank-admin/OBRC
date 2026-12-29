import type { NextConfig } from "next";

// GitHub Pages is a visual-only static preview. Vercel uses the full Next.js server runtime.
const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGitHubPages ? { output: "export" as const, basePath: "/OBRC", trailingSlash: true } : {}),
  images: { unoptimized: true },
  poweredByHeader: false
};

export default nextConfig;
