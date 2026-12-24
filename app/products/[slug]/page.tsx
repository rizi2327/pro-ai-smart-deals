import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Clock, MessageCircle, PackageCheck, ShieldCheck } from "lucide-react";
import { getProduct, products, relatedProducts } from "@/data/products";
import { faqs } from "@/data/faqs";
import { productWhatsAppLink } from "@/lib/whatsapp";
import ProductIcon from "@/components/ProductIcon";
import ProductGrid from "@/components/ProductGrid";
import FAQ from "@/components/FAQ";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: `${product.description} ${product.priceValue ? `Listed at ${product.priceLabel} (${product.planLabel}).` : "Contact for the latest price."} Order from AI Smart Deals on WhatsApp.`,
    openGraph: { title: `${product.name} | AI Smart Deals`, description: product.description },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const orderLink = productWhatsAppLink(product.name, product.whatsappMessage);
  const related = relatedProducts(product);

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
        <div className="grid-bg absolute inset-0" aria-hidden />
        <div className={`pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-gradient-to-br ${product.gradient} opacity-25 blur-[110px]`} aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <Link href="/" className="transition hover:text-neon">Home</Link>
            <span aria-hidden>/</span>
            <Link href="/products" className="transition hover:text-neon">Products</Link>
            <span aria-hidden>/</span>
            <span className="font-semibold text-white" aria-current="page">{product.name}</span>
          </nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <span className="inline-block rounded-full border border-neon/30 bg-neon/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-neon">{product.primaryCategory}</span>
              <h1 className="mt-5 text-5xl font-extrabold tracking-tight sm:text-6xl">{product.name}</h1>
              <p className="mt-3 text-xl font-semibold gradient-text">{product.tagline}</p>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{product.longDescription}</p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {product.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-slate-200"><Check className="mt-0.5 h-5 w-5 shrink-0 text-neon" aria-hidden />{f}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="glass overflow-hidden rounded-[2rem] shadow-2xl">
                <div className={`relative bg-gradient-to-br ${product.gradient} px-8 py-12 text-center`}>
                  <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/20 blur-2xl" aria-hidden />
                  <span className="relative mx-auto grid h-24 w-24 place-items-center rounded-[1.75rem] bg-white/20 shadow-2xl ring-1 ring-white/40 backdrop-blur">
                    <ProductIcon icon={product.icon} className="h-12 w-12 text-white" />
                  </span>
                  <p className="relative mt-5 text-lg font-bold text-white">{product.name}</p>
                  <p className="relative text-sm text-white/85">{product.planLabel}</p>
                </div>
                <div className="space-y-4 px-7 py-7">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Price</p>
                      <p className={product.priceValue ? "mt-1 text-4xl font-extrabold" : "mt-1 text-2xl font-extrabold gradient-text"}>{product.priceLabel}</p>
                    </div>
                    <p className="flex items-center gap-1.5 text-right text-sm font-medium text-slate-400"><Clock className="h-4 w-4 shrink-0" aria-hidden />{product.planLabel}</p>
                  </div>
                  <dl className="space-y-3 border-t border-white/10 pt-5 text-sm">
                    <div className="flex justify-between gap-4"><dt className="text-slate-500">Availability</dt><dd className="text-right font-semibold text-emerald-300">{product.availability}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-slate-500">Categories</dt><dd className="text-right font-semibold text-slate-200">{product.categories.join(" · ")}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-slate-500">Ordering</dt><dd className="text-right font-semibold text-slate-200">WhatsApp only — no checkout</dd></div>
                  </dl>
                  <a href={orderLink} target="_blank" rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-lg font-bold text-[#04240f] shadow-xl shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:bg-[#2ee673]">
                    <MessageCircle className="h-6 w-6" aria-hidden /> Order on WhatsApp
                  </a>
                  <p className="flex items-start gap-2 text-center text-xs leading-relaxed text-slate-500">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-neon" aria-hidden />
                    <span className="text-left">We confirm the final price and availability with you in chat before you pay anything. Only trust our official number: 0316 7323559.</span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            { title: "1. Tap Order on WhatsApp", text: `WhatsApp opens with a ready-made message about ${product.name}. Just press send.` },
            { title: "2. Confirm price & availability", text: "We reply with the latest price, plan details and exactly how your subscription will be provided." },
            { title: "3. Complete your order", text: "Follow the steps we share in chat, then start creating with your premium AI tool." },
          ].map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="glass glow-card h-full rounded-[1.75rem] p-7">
                <PackageCheck className="h-8 w-8 text-neon" aria-hidden />
                <h2 className="mt-4 text-lg font-extrabold">{s.title}</h2>
                <p className="mt-2 leading-relaxed text-slate-400">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Product FAQs" title="Before you" highlight="order" />
          <FAQ items={faqs.slice(1, 5)} />
        </div>
      </section>

      <section className="pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Keep Exploring" title="Related" highlight="products" />
          <ProductGrid items={related} />
          <div className="mt-12 text-center">
            <Link href="/products" className="inline-flex items-center gap-2 font-bold text-neon transition hover:gap-3">
              <ArrowLeft className="h-5 w-5" aria-hidden /> Back to all products
            </Link>
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy/90 px-4 py-3 backdrop-blur-xl sm:hidden">
        <div className="flex items-center justify-between gap-3 pr-16">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{product.name}</p>
            <p className="text-sm font-extrabold text-neon">{product.priceLabel}</p>
          </div>
          <a href={orderLink} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-bold text-[#04240f]">
            <MessageCircle className="h-5 w-5" aria-hidden /> Order Now
          </a>
        </div>
      </div>
    </>
  );
}
