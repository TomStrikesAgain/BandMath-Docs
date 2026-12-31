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
      {
        source: "/docs/Features/Venue_Split_Calculator",
        destination: "/docs/Events_and_Closing_Room/Multi_Band_Closing_Room",
        statusCode: 301,
      },
      {
        source: "/docs/Features/Inventory_Analyzer",
        destination: "/docs/Features/Merch_and_POS",
        statusCode: 301,
      },
      {
        source: "/:locale(fr|de|es|pl|it)/docs/Features/Inventory_Analyzer",
        destination: "/:locale/docs/Features/Merch_and_POS",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
