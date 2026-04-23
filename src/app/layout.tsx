import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/lang";

const font = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Splashi — The Water Kids Get Excited About",
  description: "Premium collectible water for kids. No sugar, no chemicals — just pure fun. Collect all Splashies characters!",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${font.variable} h-full antialiased`}>
      <body style={{ fontFamily: "var(--font-geist), sans-serif" }}>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
