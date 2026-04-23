import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const font = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Splashi — The Water Kids Get Excited About",
  description: "Premium collectible water for kids. No sugar, no chemicals — just pure fun. Collect all Splashies characters!",
  keywords: ["kids water", "healthy drinks for kids", "collectible toys", "Splashi", "children hydration"],
  openGraph: {
    title: "Splashi — Finally, a Water Kids Get Excited About",
    description: "Healthy water + collectible toy in every bottle. No sugar. BPA-free. Kids love it, parents trust it.",
    type: "website",
    siteName: "Splashi",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${font.variable} h-full antialiased`}>
      <body style={{ fontFamily: "var(--font-geist), sans-serif" }}>{children}</body>
    </html>
  );
}
