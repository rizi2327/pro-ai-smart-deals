import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function PageHero({ eyebrow, title, highlight, description, children }: {
  eyebrow: string; title: string; highlight?: string; description?: string; children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-14 pt-36 sm:pt-44">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-electric/20 blur-[110px]" aria-hidden />
      <div className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-magenta/15 blur-[110px]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-neon">{eyebrow}</p>
          <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {title} {highlight && <span className="gradient-text">{highlight}</span>}
          </h1>
          {description && <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">{description}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
