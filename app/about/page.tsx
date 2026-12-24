import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgePercent, HeartHandshake, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { PromoBanner } from "@/components/Sections";
import { generalWhatsAppLink, INSTAGRAM_URL, TIKTOK_URL } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Us",
  description: "AI Smart Deals is your trusted AI deals partner for premium AI subscriptions at better prices, ordered simply and personally on WhatsApp.",
};

const values = [
  { icon: BadgePercent, title: "Better prices, honestly presented", text: "Where a price is confirmed, we list it. Where pricing changes often, we say Contact for Price instead of guessing — and confirm the real price with you before you order." },
  { icon: MessageCircle, title: "Personal, WhatsApp-first service", text: "No accounts, no checkout forms, no bots. You browse here, then talk to us directly on WhatsApp about price, availability and delivery." },
  { icon: ShieldCheck, title: "Clear before you commit", text: "We explain the plan, how access is provided and what it costs before you complete an order, so there are no surprises afterwards." },
  { icon: Sparkles, title: "Tools that move you forward", text: "From chatbots and design to AI video, we focus on premium tools that genuinely upgrade creativity, study, work and business." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About AI Smart Deals" title="Your Trusted" highlight="AI Deals Partner"
        description="Smart Tools. Premium Deals. Better Prices. We help creators, students and businesses access premium AI subscriptions without the premium price tag." />

      <section className="pb-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Premium AI should be <span className="gradient-text">within reach</span></h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-slate-400">
              <p>AI Smart Deals is an online digital store offering premium AI subscriptions, AI-powered creative tools, productivity tools and exclusive digital deals.</p>
              <p>The best AI tools are transforming how people write, design, study, code and create video — but premium plans can be expensive and confusing to buy. We make it simple: clear product pages, honest pricing information, and a real conversation on WhatsApp before you spend anything.</p>
              <p className="font-semibold text-slate-200">Smart Tools, Better Future!</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/products" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-electric to-magenta px-7 py-3.5 font-bold shadow-lg shadow-violet-neon/40 transition hover:-translate-y-0.5">
                Explore Products <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
              <a href={generalWhatsAppLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-bold text-[#04240f] transition hover:-translate-y-0.5">
                <MessageCircle className="h-5 w-5" aria-hidden /> Chat With Us
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-magenta/25 blur-3xl" aria-hidden />
              <HeartHandshake className="relative h-14 w-14 text-neon" aria-hidden />
              <h3 className="relative mt-6 text-2xl font-extrabold">Find us online</h3>
              <ul className="relative mt-5 space-y-4 text-slate-300">
                <li><span className="font-bold text-white">WhatsApp:</span> <a className="text-neon hover:underline" href={generalWhatsAppLink} target="_blank" rel="noopener noreferrer">0316 7323559</a> — orders &amp; support</li>
                <li><span className="font-bold text-white">Instagram:</span> <a className="text-neon hover:underline" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@aismart.deals</a></li>
                <li><span className="font-bold text-white">TikTok:</span> <a className="text-neon hover:underline" href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">@aismart.deals</a></li>
              </ul>
              <p className="relative mt-6 border-t border-white/10 pt-5 text-sm leading-relaxed text-slate-500">
                Follow us for new deals and product announcements. Every order is confirmed through our official WhatsApp number above.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 0.08}>
                <div className="glass glow-card h-full rounded-[1.75rem] p-8">
                  <v.icon className="h-10 w-10 text-neon" aria-hidden />
                  <h3 className="mt-5 text-xl font-extrabold">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-400">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <PromoBanner />
      <div className="pb-16" />
    </>
  );
}
