import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "kolzsticks.github.io",
        pathname: "/Free-Ecommerce-Products-Api/main/images/**",
      },
    ],
  },
};

export default nextConfig;
