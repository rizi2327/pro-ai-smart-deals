import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="AI Smart Deals — home">
      <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-neon via-electric to-magenta shadow-lg shadow-electric/40 transition-transform group-hover:scale-105">
        <Sparkles className="h-6 w-6 text-white" aria-hidden />
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="block text-base font-extrabold tracking-tight sm:text-lg">
            AI <span className="gradient-text">Smart Deals</span>
          </span>
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400 min-[420px]:block">
            Your Trusted AI Deals Partner
          </span>
        </span>
      )}
    </Link>
  );
}
