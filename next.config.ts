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
      {
        source: "/docs/Advanced_Workflows/At_Cost_Member_Purchase",
        destination: "/docs/Features/At_Cost_Member_Purchase",
        statusCode: 301,
      },
      {
        source: "/:locale(fr|de|es|pl|it)/docs/Advanced_Workflows/At_Cost_Member_Purchase",
        destination: "/:locale/docs/Features/At_Cost_Member_Purchase",
        statusCode: 301,
      },
      {
        source: "/docs/Advanced_Workflows/Multi_Currency_Touring",
        destination: "/docs/Touring_Playbooks/cross-border-touring-one-home-currency",
        statusCode: 301,
      },
      {
        source: "/:locale(fr|de|es|pl|it)/docs/Advanced_Workflows/Multi_Currency_Touring",
        destination: "/docs/Touring_Playbooks/cross-border-touring-one-home-currency",
        statusCode: 301,
      },
      {
        source: "/docs/Advanced_Workflows/Hired_Merch_Sellers",
        destination: "/docs/Touring_Playbooks/merch-refunds-restock-and-bandmate-cuts",
        statusCode: 301,
      },
      {
        source: "/:locale(fr|de|es|pl|it)/docs/Advanced_Workflows/Hired_Merch_Sellers",
        destination: "/docs/Touring_Playbooks/merch-refunds-restock-and-bandmate-cuts",
        statusCode: 301,
      },
      {
        source: "/docs/Advanced_Workflows/Touring_Tax_and_Nightly_Settlements",
        destination: "/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe",
        statusCode: 301,
      },
      {
        source: "/:locale(fr|de|es|pl|it)/docs/Advanced_Workflows/Touring_Tax_and_Nightly_Settlements",
        destination: "/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe",
        statusCode: 301,
      },
      {
        source: "/docs/Advanced_Workflows/Multi_Band_Show_Deal_Sheet",
        destination: "/docs/Touring_Playbooks/1am-show-settlement-sheet-guide",
        statusCode: 301,
      },
      {
        source: "/:locale(fr|de|es|pl|it)/docs/Advanced_Workflows/Multi_Band_Show_Deal_Sheet",
        destination: "/docs/Touring_Playbooks/1am-show-settlement-sheet-guide",
        statusCode: 301,
      },
      {
        source: "/docs/Advanced_Workflows/Zero_Commission_Concert_Ticketing",
        destination: "/docs/Touring_Playbooks/sell-concert-tickets-zero-platform-commission",
        statusCode: 301,
      },
      {
        source: "/fr/docs/Advanced_Workflows/Zero_Commission_Concert_Ticketing",
        destination: "/fr/docs/Touring_Playbooks/billetterie-concert-sans-commission-guide",
        statusCode: 301,
      },
      {
        source: "/:locale(de|es|pl|it)/docs/Advanced_Workflows/Zero_Commission_Concert_Ticketing",
        destination: "/docs/Touring_Playbooks/sell-concert-tickets-zero-platform-commission",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
