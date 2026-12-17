import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  images: {
    formats: ["image/webp", "image/avif"],
    unoptimized: false,
  },
};

export default nextConfig;
