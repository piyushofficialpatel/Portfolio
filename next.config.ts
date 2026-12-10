import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: ".next.nosync",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
