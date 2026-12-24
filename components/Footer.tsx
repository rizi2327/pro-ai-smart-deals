import Link from "next/link";
import { Camera, MessageCircle, Music2 } from "lucide-react";
import Logo from "./Logo";
import { categories } from "@/data/categories";
import { generalWhatsAppLink, INSTAGRAM_URL, TIKTOK_URL, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "All Products" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/faq", label: "FAQs" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#03040f]">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-electric/15 blur-3xl" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm leading-relaxed text-slate-400">
            Your Trusted AI Deals Partner. Smart Tools. Premium Deals. Better Prices. Premium AI subscriptions, ordered simply on WhatsApp.
          </p>
          <p className="mt-4 text-sm font-semibold text-slate-300">Smart Tools, Better Future!</p>
        </div>
        <nav aria-label="Quick links">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-white">Quick Links</h3>
          <ul className="space-y-2.5">
            {quickLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="text-slate-400 transition hover:text-neon">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Product categories">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-white">Categories</h3>
          <ul className="space-y-2.5">
            {categories.map((c) => (
              <li key={c.name}>
                <Link href={`/products?category=${encodeURIComponent(c.name)}`} className="text-slate-400 transition hover:text-neon">{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-white">Get in Touch</h3>
          <a href={generalWhatsAppLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3.5 font-semibold text-emerald-300 transition hover:bg-emerald-400/20">
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden /> WhatsApp: {WHATSAPP_DISPLAY}
          </a>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-magenta/50 hover:text-white">
              <Camera className="h-5 w-5 text-magenta" aria-hidden /> Instagram
            </a>
            <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-neon/50 hover:text-white">
              <Music2 className="h-5 w-5 text-neon" aria-hidden /> TikTok
            </a>
          </div>
          <p className="mt-3 text-sm text-slate-500">@aismart.deals on Instagram &amp; TikTok</p>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center text-sm text-slate-500 sm:px-6 lg:flex-row lg:px-8 lg:text-left">
          <p>© {new Date().getFullYear()} AI Smart Deals. All rights reserved.</p>
          <p className="max-w-xl">Product names belong to their respective owners. AI Smart Deals is an independent store and is not affiliated with or endorsed by those companies.</p>
        </div>
      </div>
    </footer>
  );
}
