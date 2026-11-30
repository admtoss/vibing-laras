import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Laras.ai - Protect company spending with a secure AI assistant",
  description:
    "Drop your receipts into a private company workspace. Laras automates routine bills and catches price hikes, duplicates, and tax errors before payout.",
  openGraph: {
    title: "Laras.ai - Protect company spending with a secure AI assistant",
    description:
      "Drop your receipts into a private company workspace. Laras automates routine bills and catches price hikes, duplicates, and tax errors before payout.",
  },
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return children;
}
