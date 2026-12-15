import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "ITDevWork — Enabling Digital Transformations",
  description:
    "Crafting clever digital solutions that drive growth. Website & software development, AI-assisted builds, staff augmentation, automation, cloud, accounting and support teams — from strategy to execution.",
  keywords: [
    "website development",
    "software development",
    "staff augmentation",
    "AI vibe code",
    "automation",
    "cloud infrastructure",
    "virtual assistant",
    "bookkeeping",
  ],
  openGraph: {
    title: "ITDevWork — Enabling Digital Transformations",
    description:
      "Comprehensive digital solutions tailored to your business: build, support, teams and growth.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} antialiased`}>
      <body className="min-h-screen bg-white font-sans text-[#0b1f1d]">
        <SmoothScroll />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
