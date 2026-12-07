import type { NextConfig } from "next";

const repository = "changala-properties";
const githubPages = process.env.GITHUB_PAGES === "true";
const basePath = githubPages ? `/${repository}` : "";

const nextConfig: NextConfig = {
  ...(githubPages
    ? {
        output: "export" as const,
        trailingSlash: true,
        basePath,
        env: { NEXT_PUBLIC_BASE_PATH: basePath },
        images: {
          loader: "custom",
          loaderFile: "./src/lib/image-loader.ts",
        },
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),
  allowedDevOrigins: ["127.0.0.1"],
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
