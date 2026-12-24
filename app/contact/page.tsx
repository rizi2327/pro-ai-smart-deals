import type { Metadata } from "next";
import { Camera, Clock, MessageCircle, Music2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { generalWhatsAppLink, INSTAGRAM_URL, TIKTOK_URL, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact AI Smart Deals on WhatsApp at 0316 7323559, or find @aismart.deals on Instagram and TikTok. Every order and support question is handled on WhatsApp.",
};

const channels = [
  { icon: MessageCircle, title: "WhatsApp (fastest)", detail: WHATSAPP_DISPLAY, text: "Orders, prices, availability and support — all handled here.", href: generalWhatsAppLink, cta: "Start WhatsApp Chat", accent: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10 hover:bg-emerald-400/20" },
  { icon: Camera, title: "Instagram", detail: "@aismart.deals", text: "New deals, product posts and announcements.", href: INSTAGRAM_URL, cta: "Open Instagram", accent: "text-pink-300 border-pink-400/30 bg-pink-400/10 hover:bg-pink-400/20" },
  { icon: Music2, title: "TikTok", detail: "@aismart.deals", text: "Short videos, demos and the latest offers.", href: TIKTOK_URL, cta: "Open TikTok", accent: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10 hover:bg-cyan-400/20" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Talk to" highlight="AI Smart Deals"
        description="Questions about a product, price or availability? Message us on WhatsApp — it is the fastest way to reach us and the only way orders are completed." />
      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div className="space-y-5">
            {channels.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className={`glass glow-card block rounded-[1.75rem] border p-7 ${c.accent}`}>
                  <div className="flex items-start justify-between gap-4">
                    <c.icon className="h-10 w-10" aria-hidden />
                    <span className="text-sm font-bold underline-offset-4">{c.cta} →</span>
                  </div>
                  <h2 className="mt-4 text-xl font-extrabold text-white">{c.title}</h2>
                  <p className="mt-1 text-lg font-bold">{c.detail}</p>
                  <p className="mt-2 text-slate-400">{c.text}</p>
                </a>
              </Reveal>
            ))}
            <Reveal delay={0.24}>
              <div className="glass rounded-[1.75rem] p-7">
                <Clock className="h-8 w-8 text-neon" aria-hidden />
                <h2 className="mt-4 text-lg font-extrabold">Before you message</h2>
                <p className="mt-2 leading-relaxed text-slate-400">
                  Tell us which product you want and we will confirm the latest price and availability. Please only trust orders confirmed through our official WhatsApp number, {WHATSAPP_DISPLAY}.
                </p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}><ContactForm /></Reveal>
        </div>
      </section>
    </>
  );
}
