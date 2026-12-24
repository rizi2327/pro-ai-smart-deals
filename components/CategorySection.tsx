import Link from "next/link";
import { ArrowRight, Bot, Briefcase, Crown, Palette, Video } from "lucide-react";
import { categories, type Category } from "@/data/categories";
import { products } from "@/data/products";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons = { bot: Bot, palette: Palette, video: Video, briefcase: Briefcase, crown: Crown };

export function CategoryCard({ category }: { category: Category }) {
  const Icon = icons[category.icon];
  const count = products.filter((p) => p.categories.includes(category.name)).length;
  return (
    <Link href={`/products?category=${encodeURIComponent(category.name)}`}
      className="glass glow-card group flex h-full flex-col rounded-[1.75rem] p-7">
      <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${category.gradient} shadow-lg transition group-hover:scale-110`}>
        <Icon className="h-7 w-7 text-white" aria-hidden />
      </span>
      <h3 className="mt-5 text-xl font-extrabold">{category.name}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-slate-400">{category.description}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-neon">
        Explore {count} {count === 1 ? "product" : "products"} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}

export default function CategorySection() {
  return (
    <section id="categories" className="relative scroll-mt-24 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Browse by Category" title="Find the right tool for" highlight="your workflow"
          description="From chatbots and design to AI video generation — explore premium subscriptions by what you want to create." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 0.08} className={i === 3 ? "lg:col-start-1" : ""}>
              <CategoryCard category={c} />
            </Reveal>
          ))}
          <Reveal delay={0.16}>
            <Link href="/products" className="group flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-electric via-violet-neon to-magenta p-7 shadow-xl shadow-violet-neon/30 transition hover:-translate-y-1.5">
              <div>
                <h3 className="text-2xl font-extrabold">View All Products</h3>
                <p className="mt-2 text-white/85">See every premium AI deal currently listed at AI Smart Deals.</p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 font-bold">Shop all deals <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" aria-hidden /></span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
