import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import AuroraBackground from "@/components/AuroraBackground";
import GrainOverlay from "@/components/GrainOverlay";
import CursorGlow from "@/components/CursorGlow";
import ScrollProgress from "@/components/ScrollProgress";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vinayak Agarwal — IIIT Bhagalpur MnC '30 | Developer & Builder",
  description:
    "Animated portfolio of Vinayak Agarwal, Mathematics & Computing ('30) student at IIIT Bhagalpur — creator of IIITBH Mitra, Chess AI Arena, and Ludo Engine.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${inter.variable} antialiased`}>
        <AuroraBackground />
        <GrainOverlay />
        <CursorGlow />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
