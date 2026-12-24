"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import ProductCard from "./ProductCard";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "name" | "price-low" | "price-high";

export default function ProductExplorer({ initialQuery = "", initialCategory = "All" }: { initialQuery?: string; initialCategory?: string }) {
  const validInitial = categories.some((c) => c.name === initialCategory) ? initialCategory : "All";
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(validInitial);
  const [sort, setSort] = useState<SortKey>("featured");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const matchesQuery = !q || [p.name, p.tagline, p.description, p.primaryCategory, ...p.categories].join(" ").toLowerCase().includes(q);
      const matchesCategory = category === "All" || p.categories.includes(category);
      return matchesQuery && matchesCategory;
    });
    const sorted = [...filtered];
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "price-low") sorted.sort((a, b) => (a.priceValue ?? Number.MAX_SAFE_INTEGER) - (b.priceValue ?? Number.MAX_SAFE_INTEGER));
    if (sort === "price-high") sorted.sort((a, b) => (b.priceValue ?? -1) - (a.priceValue ?? -1));
    return sorted;
  }, [query, category, sort]);

  const reset = () => { setQuery(""); setCategory("All"); setSort("featured"); };
  const filters = ["All", ...categories.map((c) => c.name)];

  return (
    <div>
      <div className="glass rounded-[1.75rem] p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">Search products by name</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" aria-hidden />
            <input value={query} onChange={(e) => setQuery(e.target.value)} type="search" placeholder="Search products… e.g. Veo, Canva, ChatGPT"
              className="w-full rounded-full border border-white/10 bg-navy/70 py-3.5 pl-12 pr-4 text-white placeholder:text-slate-500 focus:border-neon/60 focus:outline-none" />
          </label>
          <label className="relative">
            <span className="sr-only">Sort products</span>
            <SlidersHorizontal className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" aria-hidden />
            <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}
              className="w-full appearance-none rounded-full border border-white/10 bg-navy/70 py-3.5 pl-12 pr-10 font-semibold text-white focus:border-neon/60 focus:outline-none lg:w-56">
              <option value="featured">Sort: Featured</option>
              <option value="name">Sort: Name A–Z</option>
              <option value="price-low">Sort: Price low to high</option>
              <option value="price-high">Sort: Price high to low</option>
            </select>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {filters.map((f) => (
            <button key={f} type="button" onClick={() => setCategory(f)} aria-pressed={category === f}
              className={cn("rounded-full px-4 py-2.5 text-sm font-bold transition",
                category === f ? "bg-gradient-to-r from-electric to-violet-neon text-white shadow-lg shadow-electric/30" : "border border-white/10 bg-white/5 text-slate-300 hover:border-neon/50 hover:text-neon")}>
              {f === "All" ? "All Products" : f}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-8 text-sm font-medium text-slate-400" role="status">
        Showing <span className="font-bold text-white">{results.length}</span> of {products.length} products
        {category !== "All" && <> in <span className="font-bold text-neon">{category}</span></>}
        {query.trim() && <> matching “<span className="font-bold text-white">{query.trim()}</span>”</>}
      </p>

      {results.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      ) : (
        <div className="glass mt-6 rounded-[1.75rem] px-6 py-16 text-center">
          <Search className="mx-auto h-12 w-12 text-slate-600" aria-hidden />
          <h2 className="mt-4 text-2xl font-extrabold">No products found</h2>
          <p className="mx-auto mt-2 max-w-md text-slate-400">Try a different search or category — or ask us on WhatsApp, new deals arrive regularly.</p>
          <button type="button" onClick={reset} className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric to-violet-neon px-6 py-3 font-bold">
            <RotateCcw className="h-4 w-4" aria-hidden /> Clear search &amp; filters
          </button>
        </div>
      )}
    </div>
  );
}
