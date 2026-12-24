import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://aismartdeals.example.com"),
  title: {
    default: "AI Smart Deals — Your Trusted AI Deals Partner",
    template: "%s | AI Smart Deals",
  },
  description:
    "Smart Tools. Premium Deals. Better Prices. Premium AI subscriptions including ChatGPT Plus, Canva Pro, Muse AI Pro, Veo 3.1 Ultra and Google AI Pro. Order easily on WhatsApp.",
  keywords: ["AI Smart Deals", "ChatGPT Plus", "Canva Pro", "Muse AI Pro", "Veo 3.1 Ultra", "Google AI Pro", "premium AI subscriptions", "AI tools Pakistan"],
  openGraph: {
    title: "AI Smart Deals — Your Trusted AI Deals Partner",
    description: "Smart Tools. Premium Deals. Better Prices. Discover premium AI subscriptions and order on WhatsApp.",
    type: "website",
    siteName: "AI Smart Deals",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Smart Deals — Your Trusted AI Deals Partner",
    description: "Smart Tools. Premium Deals. Better Prices. Premium AI tools, ordered easily on WhatsApp.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-navy text-white">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-electric focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
