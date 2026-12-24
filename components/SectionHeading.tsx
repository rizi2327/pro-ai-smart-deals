import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, highlight, description }: {
  eyebrow: string; title: string; highlight?: string; description?: string;
}) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-neon">{eyebrow}</p>
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">{description}</p>}
    </Reveal>
  );
}
