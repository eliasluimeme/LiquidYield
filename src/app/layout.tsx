import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/providers/Providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Liquid Yield — Limit Orders That Earn While They Wait",
  description:
    "Set your target price on Solana. Your collateral earns yield in lending markets until execution. Get your tokens plus the yield when your price hits.",
  keywords: [
    "Solana",
    "limit orders",
    "yield",
    "DeFi",
    "trading",
    "Kamino",
    "Jupiter",
    "smart orders",
  ],
  openGraph: {
    title: "Liquid Yield — Limit Orders That Earn While They Wait",
    description:
      "Set your target price on Solana. Your collateral earns yield in lending markets until execution.",
    type: "website",
    siteName: "Liquid Yield",
  },
  twitter: {
    card: "summary_large_image",
    title: "Liquid Yield — Limit Orders That Earn While They Wait",
    description:
      "Set your target price on Solana. Your collateral earns yield in lending markets until execution.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-dvh antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
