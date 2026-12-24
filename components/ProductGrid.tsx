import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

export default function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((p, i) => (
        <Reveal key={p.slug} delay={(i % 3) * 0.08} className="h-full">
          <ProductCard product={p} />
        </Reveal>
      ))}
    </div>
  );
}
