import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "maissabor.ao",
      },
    ],
  },
};

export default nextConfig;
