import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "Laras.ai - Hand it to Laras. Consider it done.",
  description:
    "Laras is an AI operations assistant for your company. Hand her the work and she finishes it, checks it, and brings you only the decisions, reminding and alerting you before a problem reaches you.",
  openGraph: {
    title: "Laras.ai - Hand it to Laras. Consider it done.",
    description:
      "Laras is an AI operations assistant for your company. Hand her the work and she finishes it, checks it, and brings you only the decisions, reminding and alerting you before a problem reaches you.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans bg-white text-[#0B1F33]">{children}</body>
    </html>
  );
}
