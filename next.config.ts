import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/docs/FAQ/Frequently_Asked_Questions",
        destination: "/docs/FAQ",
        statusCode: 301,
      },
      {
        source: "/docs/Feature_List",
        destination: "/",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
