import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import CategorySection from "@/components/CategorySection";
import { HowItWorks, PromoBanner, Testimonials, WhyChoose } from "@/components/Sections";
import FAQ from "@/components/FAQ";
import SectionHeading from "@/components/SectionHeading";
import { products } from "@/data/products";
import { faqs } from "@/data/faqs";
import { generalWhatsAppLink } from "@/lib/whatsapp";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="relative py-20 lg:py-24" aria-labelledby="featured-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Featured Products" title="Premium AI tools," highlight="smart prices"
            description="Our most requested subscriptions. Prices and availability are confirmed with you on WhatsApp before you order — no surprises." />
          <ProductGrid items={products.filter((p) => p.featured)} />
          <div className="mt-12 text-center">
            <Link href="/products" className="inline-flex items-center gap-2 rounded-full border border-neon/40 bg-neon/10 px-8 py-4 font-bold text-neon transition hover:-translate-y-0.5 hover:bg-neon/20">
              View All Products <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <CategorySection />
      <WhyChoose />
      <HowItWorks />
      <PromoBanner />
      <Testimonials />

      <section className="py-20 lg:py-24" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQs" title="Questions?" highlight="We have answers."
            description="Everything you need to know about ordering premium AI tools from AI Smart Deals." />
          <FAQ items={faqs.slice(0, 6)} />
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/faq" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 font-bold transition hover:border-neon/60 hover:text-neon">
              Read All FAQs <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a href={generalWhatsAppLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-bold text-[#04240f] transition hover:-translate-y-0.5">
              <MessageCircle className="h-5 w-5" aria-hidden /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
