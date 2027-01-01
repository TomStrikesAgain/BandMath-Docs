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
        destination: "/docs/Merch_and_Payments/Merch_and_POS",
        statusCode: 301,
      },
      {
        source: "/:locale(fr|de|es|pl|it)/docs/Features/Inventory_Analyzer",
        destination: "/:locale/docs/Merch_and_Payments/Merch_and_POS",
        statusCode: 301,
      },
      {
        source: "/docs/Advanced_Workflows/At_Cost_Member_Purchase",
        destination: "/docs/Merch_and_Payments/At_Cost_Member_Purchase",
        statusCode: 301,
      },
      {
        source: "/:locale(fr|de|es|pl|it)/docs/Advanced_Workflows/At_Cost_Member_Purchase",
        destination: "/:locale/docs/Merch_and_Payments/At_Cost_Member_Purchase",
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
      // Band-first IA reorganization 301 redirects (EN + 5 localized routes)
      ...[
        ["Features/The_Ledger", "Ledger_and_Treasury/The_Ledger"],
        ["Team_Management/The_Band_Bank", "Ledger_and_Treasury/The_Band_Bank"],
        ["Team_Management/The_Cash_Box", "Ledger_and_Treasury/The_Cash_Box"],
        ["Team_Management/The_VAT_Bank", "Ledger_and_Treasury/The_VAT_Bank"],
        ["Features/The_Penny_Catcher", "Ledger_and_Treasury/The_Penny_Catcher"],
        ["Features/Data_Exports", "Ledger_and_Treasury/Data_Exports"],
        ["Features/Merch_and_POS", "Merch_and_Payments/Merch_and_POS"],
        ["Accept_Payments/Tap_to_Pay", "Merch_and_Payments/Tap_to_Pay"],
        ["Accept_Payments/Stripe_QR_Codes", "Merch_and_Payments/Stripe_QR_Codes"],
        ["Accept_Payments/Accepting_Cash", "Merch_and_Payments/Accepting_Cash"],
        ["Features/Sales_Analyzer", "Merch_and_Payments/Sales_Analyzer"],
        ["Features/At_Cost_Member_Purchase", "Merch_and_Payments/At_Cost_Member_Purchase"],
        ["Features/Band_Calendar_and_Events", "Events_and_Closing_Room/Band_Calendar_and_Events"],
        ["Features/Setlist_Organizer", "Events_and_Closing_Room/Setlist_Organizer"],
        ["Billing_and_Account/Upgrading_and_Downgrading", "Account_and_Settings/Upgrading_and_Downgrading"],
        ["Billing_and_Account/Managing_Payment_Methods", "Account_and_Settings/Managing_Payment_Methods"],
        ["Billing_and_Account/Cancellations_and_Data_Export", "Account_and_Settings/Cancellations_and_Data_Export"],
        ["Settings_and_Preferences/Localization", "Account_and_Settings/Localization"],
        ["Settings_and_Preferences/Notifications", "Account_and_Settings/Notifications"],
      ].flatMap(([fromPath, toPath]) => [
        {
          source: `/docs/${fromPath}`,
          destination: `/docs/${toPath}`,
          statusCode: 301,
        },
        {
          source: `/:locale(fr|de|es|pl|it)/docs/${fromPath}`,
          destination: `/:locale/docs/${toPath}`,
          statusCode: 301,
        },
      ]),
    ];
  },
};

export default nextConfig;
