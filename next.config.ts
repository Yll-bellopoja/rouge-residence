import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Images in /public/images are already resized and compressed to WebP,
    // so they are served as-is. This keeps the site fast on any host and
    // avoids image-optimization usage limits.
    unoptimized: true,
  },
};

export default nextConfig;
