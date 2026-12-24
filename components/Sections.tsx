import Link from "next/link";
import {
  ArrowRight, BadgePercent, Crown, Headphones, MessageCircle, MousePointerClick,
  PackageCheck, Search, ShieldCheck, Sparkles, Star, Zap,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { generalWhatsAppLink } from "@/lib/whatsapp";

const why = [
  { icon: Crown, title: "Premium Subscriptions", text: "Access the premium tiers of the AI tools creators, students and professionals rely on every day.", gradient: "from-amber-400 to-orange-600" },
  { icon: BadgePercent, title: "Exclusive Deals", text: "We focus on finding strong prices on in-demand AI tools, so you can upgrade without overpaying.", gradient: "from-fuchsia-500 to-purple-700" },
  { icon: Zap, title: "Instant Access", text: "Ordering starts with one WhatsApp message. We confirm the details with you and explain exactly how access is provided.", gradient: "from-cyan-400 to-blue-600" },
  { icon: ShieldCheck, title: "Safe & Secure Service", text: "No website checkout and no card details entered here. Every order is confirmed personally on our official WhatsApp number.", gradient: "from-emerald-400 to-teal-600" },
  { icon: Headphones, title: "Customer Support", text: "Questions before or after ordering? Message us on WhatsApp and talk to a real person about your product.", gradient: "from-blue-500 to-violet-600" },
];

export function WhyChoose() {
  return (
    <section className="relative py-20 lg:py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-electric/10 blur-[110px]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Why AI Smart Deals" title="Premium tools." highlight="A partner you can message."
          description="We keep ordering simple and personal: browse the deals, then confirm price and availability directly with us on WhatsApp." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {why.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.07} className="h-full">
              <div className="glass glow-card h-full rounded-[1.75rem] p-6">
                <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${item.gradient} shadow-lg`}>
                  <item.icon className="h-7 w-7 text-white" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-extrabold leading-snug">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { icon: Search, title: "Explore AI Products", text: "Browse premium chatbots, design tools, video generators and subscriptions." },
  { icon: MousePointerClick, title: "Select Your Desired Tool", text: "Open the product page to see features, plan details and pricing information." },
  { icon: MessageCircle, title: "Click Order on WhatsApp", text: "One tap opens WhatsApp with a ready-made message about your chosen product." },
  { icon: PackageCheck, title: "Discuss Details & Complete Your Order", text: "We confirm the latest price and availability, then guide you through the rest." },
];

export function HowItWorks() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="How It Works" title="Ordering takes" highlight="four simple steps"
          description="No account, no checkout forms, no payment gateway on this website — just a direct WhatsApp conversation." />
        <ol className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="absolute left-0 right-0 top-10 hidden border-t border-dashed border-neon/25 xl:block" aria-hidden />
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <li className="glass glow-card relative h-full rounded-[1.75rem] p-7">
                <span className="absolute right-6 top-5 text-5xl font-extrabold text-white/[0.07]" aria-hidden>0{i + 1}</span>
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-electric to-magenta shadow-lg shadow-violet-neon/40">
                  <step.icon className="h-7 w-7 text-white" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-extrabold leading-snug">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-400">{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function PromoBanner() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-electric via-violet-neon to-magenta px-6 py-16 text-center shadow-2xl shadow-violet-neon/40 sm:px-12">
        <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
        <Sparkles className="absolute left-8 top-8 h-10 w-10 text-white/40" aria-hidden />
        <Sparkles className="absolute bottom-8 right-8 h-14 w-14 text-white/30" aria-hidden />
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/80">Best Prices Guaranteed</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">Upgrade Your AI Experience Today!</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">Get premium AI tools at amazing prices. Smart Tools. Premium Deals. Better Prices.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/products" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-navy shadow-xl transition hover:-translate-y-0.5">
              Explore Deals <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <a href={generalWhatsAppLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#04240f]/85 px-8 py-4 font-bold text-white ring-1 ring-white/40 transition hover:-translate-y-0.5">
              <MessageCircle className="h-5 w-5 text-[#25D366]" aria-hidden /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Testimonials() {
  const placeholders = [1, 2, 3];
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Customer Stories" title="Reviews from" highlight="our customers"
          description="This space is reserved for verified customer reviews. The cards below are sample placeholders and will be replaced as genuine reviews are collected." />
        <div className="grid gap-6 md:grid-cols-3">
          {placeholders.map((n, i) => (
            <Reveal key={n} delay={i * 0.08}>
              <figure className="glass glow-card h-full rounded-[1.75rem] border-dashed p-7">
                <div className="flex items-center justify-between">
                  <span className="flex gap-1 text-slate-600" aria-hidden>
                    {Array.from({ length: 5 }).map((_, s) => <Star key={s} className="h-5 w-5" />)}
                  </span>
                  <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">Sample placeholder</span>
                </div>
                <blockquote className="mt-5 leading-relaxed text-slate-400">
                  “Your verified review could appear here. After ordering, share your experience with AI Smart Deals on WhatsApp and, with your permission, we will feature it.”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-electric to-magenta font-extrabold">?</span>
                  <span>
                    <span className="block font-bold">Future Customer Review</span>
                    <span className="block text-sm text-slate-500">Placeholder — not a real testimonial</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
