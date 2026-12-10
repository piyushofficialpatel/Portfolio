import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.VERCEL ? ".next" : ".next.nosync",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
