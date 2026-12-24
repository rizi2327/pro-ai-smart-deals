import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProductExplorer from "@/components/ProductExplorer";

export const metadata: Metadata = {
  title: "All Products",
  description: "Browse premium AI subscriptions at AI Smart Deals: ChatGPT Plus, Canva Pro, Muse AI Pro, Veo 3.1 Ultra and Google AI Pro. Search, filter by category and order on WhatsApp.",
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const { q, category } = await searchParams;
  return (
    <>
      <PageHero eyebrow="All Products" title="Premium AI deals," highlight="ready to explore"
        description="Search by name, filter by category and sort your way to the right tool. Every order is completed personally on WhatsApp." />
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductExplorer key={`${q ?? ""}-${category ?? ""}`} initialQuery={q ?? ""} initialCategory={category ?? "All"} />
          <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-slate-500">
            Looking for an AI tool that is not listed? New deals arrive regularly — message us on WhatsApp and ask. Prices shown as Contact for Price are confirmed in chat before you order.
          </p>
        </div>
      </section>
    </>
  );
}
