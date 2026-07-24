import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next.js 16 requires an explicit allowlist for `quality`; default is [75] only.
    qualities: [75, 90, 100],
  },
};

export default nextConfig;
