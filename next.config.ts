import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Uncomment and set your repository name if deploying to a subdirectory
  // basePath: '/portfolio',
  // assetPrefix: '/portfolio',
};

export default nextConfig;
