"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, MessageCircle, Sparkles } from "lucide-react";
import { products } from "@/data/products";
import { generalWhatsAppLink } from "@/lib/whatsapp";
import ProductIcon from "./ProductIcon";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } }),
};

export default function Hero() {
  const floating = [products[0], products[3], products[1], products[2]];
  return (
    <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44 lg:pb-28">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-electric/25 blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute -right-32 top-24 h-[26rem] w-[26rem] rounded-full bg-magenta/20 blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-72 w-[46rem] -translate-x-1/2 rounded-full bg-violet-neon/20 blur-[110px]" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="text-center lg:text-left">
          <motion.p custom={0} variants={fadeUp} initial="hidden" animate="show"
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-neon lg:mx-0">
            <Sparkles className="h-4 w-4" aria-hidden /> Your Trusted AI Deals Partner
          </motion.p>
          <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="show"
            className="mt-6 text-[2.65rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.4rem]">
            Unlock the Power of <span className="gradient-text">Premium AI Tools</span>
          </motion.h1>
          <motion.p custom={2} variants={fadeUp} initial="hidden" animate="show" className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 lg:mx-0">
            Smart Tools. Premium Deals. Better Prices. Discover powerful AI subscriptions and upgrade your creativity, productivity, and business.
          </motion.p>
          <motion.div custom={3} variants={fadeUp} initial="hidden" animate="show" className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link href="/products" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-electric via-violet-neon to-magenta px-8 py-4 font-bold shadow-xl shadow-violet-neon/40 transition hover:-translate-y-0.5 hover:shadow-magenta/40 sm:w-auto">
              Explore Products <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <a href={generalWhatsAppLink} target="_blank" rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 font-bold text-[#04240f] shadow-xl shadow-emerald-500/30 transition hover:-translate-y-0.5 sm:w-auto">
              <MessageCircle className="h-5 w-5" aria-hidden /> Order on WhatsApp
            </a>
          </motion.div>
          <motion.ul custom={4} variants={fadeUp} initial="hidden" animate="show" className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-400 lg:justify-start">
            {["Best Prices Guaranteed", "No checkout or sign-up needed", "Order in one WhatsApp message"].map((t) => (
              <li key={t} className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-neon" aria-hidden />{t}</li>
            ))}
          </motion.ul>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.25 }}
          className="relative mx-auto w-full max-w-lg" aria-label="Featured AI tools">
          <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-electric/40 via-violet-neon/40 to-magenta/40 blur-3xl" aria-hidden />
          <div className="glass relative rounded-[2rem] p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-300">Featured Deals</p>
              <span className="rounded-full bg-neon/15 px-3 py-1 text-xs font-bold text-neon">Premium</span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {floating.map((p, i) => (
                <Link key={p.slug} href={`/products/${p.slug}`}
                  className={`group rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-neon/40 hover:bg-white/[0.08] ${i % 2 === 1 ? "translate-y-4" : ""}`}>
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${p.gradient} shadow-lg ${p.glow} transition group-hover:scale-110`}>
                    <ProductIcon icon={p.icon} className="h-7 w-7 text-white" />
                  </span>
                  <span className="mt-4 block font-bold leading-snug">{p.name}</span>
                  <span className="mt-1 block text-sm font-semibold text-neon">{p.priceLabel}</span>
                </Link>
              ))}
            </div>
            <p className="mt-10 text-center text-sm text-slate-400">Smart Tools, Better Future! <span className="font-semibold text-slate-200">Tap a tool to view details.</span></p>
          </div>
          <div className="floaty absolute -left-3 -top-5 hidden rounded-2xl border border-white/15 bg-navy-2/90 px-4 py-3 text-sm font-bold shadow-xl backdrop-blur sm:block">Veo 3.1 Ultra · Rs. 1,500</div>
          <div className="floaty absolute -bottom-5 -right-2 hidden rounded-2xl border border-white/15 bg-navy-2/90 px-4 py-3 text-sm font-bold shadow-xl backdrop-blur [animation-delay:1.4s] sm:block">45,000 credits · 1 Month</div>
        </motion.div>
      </div>
    </section>
  );
}
