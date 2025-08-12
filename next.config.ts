import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep defaults. next-on-pages will adapt the build output for Cloudflare.
  eslint: {
    // Speeds up CI builds; adjust as needed
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;