import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async rewrites() {
    return [
      {
        source: "/taken/:path*",
        destination: "/operations/:path*",
      },
    ];
  },
};

export default nextConfig;
