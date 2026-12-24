import Link from "next/link";
import { ArrowRight, Check, Clock, MessageCircle } from "lucide-react";
import type { Product } from "@/data/products";
import { productWhatsAppLink } from "@/lib/whatsapp";
import ProductIcon from "./ProductIcon";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="glass glow-card flex h-full flex-col overflow-hidden rounded-[1.75rem]">
      <div className={`relative overflow-hidden bg-gradient-to-br ${product.gradient} px-6 pb-14 pt-6`}>
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-2xl" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/25 to-transparent" aria-hidden />
        <div className="relative flex items-start justify-between gap-3">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/20 shadow-xl ring-1 ring-white/40 backdrop-blur">
            <ProductIcon icon={product.icon} className="h-9 w-9 text-white" />
          </span>
          <span className="rounded-full bg-black/30 px-3 py-1.5 text-xs font-bold text-white ring-1 ring-white/30 backdrop-blur">{product.primaryCategory}</span>
        </div>
        <p className="relative mt-8 text-sm font-semibold text-white/85">{product.tagline}</p>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6">
        <h3 className="-mt-7 relative text-2xl font-extrabold tracking-tight">
          <Link href={`/products/${product.slug}`} className="transition hover:text-neon">{product.name}</Link>
        </h3>
        <p className="mt-3 leading-relaxed text-slate-400">{product.description}</p>

        <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
          {product.features.slice(0, 3).map((f) => (
            <li key={f} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-neon" aria-hidden />{f}</li>
          ))}
        </ul>

        <div className="mt-6 flex items-end justify-between gap-3 border-t border-white/10 pt-5">
          <div>
            <p className={product.priceValue ? "text-2xl font-extrabold text-white" : "text-lg font-extrabold gradient-text"}>{product.priceLabel}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-400"><Clock className="h-3.5 w-3.5" aria-hidden />{product.planLabel}</p>
          </div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-right text-[11px] font-bold leading-tight text-emerald-300">
            Confirm availability
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Link href={`/products/${product.slug}`} className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm font-bold transition hover:border-neon/60 hover:text-neon">
            View Details <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a href={productWhatsAppLink(product.name, product.whatsappMessage)} target="_blank" rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp`}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-[#04240f] shadow-lg shadow-emerald-500/25 transition hover:-translate-y-0.5 hover:bg-[#2ee673]">
            <MessageCircle className="h-4 w-4" aria-hidden /> Order Now
          </a>
        </div>
      </div>
    </article>
  );
}
