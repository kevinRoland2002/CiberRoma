import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
        pathname: "/gh/kevinRoland2002/CiberRoma@main/**",
      },
    ],
  },
};

export default nextConfig;
