import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import FAQ from "@/components/FAQ";
import { faqs } from "@/data/faqs";
import { generalWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers about ordering premium AI tools from AI Smart Deals: how ordering works, delivery, payment, availability and support on WhatsApp.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="Frequently Asked Questions" title="Everything you need" highlight="to know"
        description="How ordering works, how you receive your subscription, and how to check the latest price and availability." />
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FAQ items={faqs} />
          <div className="glass mx-auto mt-12 max-w-3xl rounded-[1.75rem] px-6 py-10 text-center">
            <h2 className="text-2xl font-extrabold">Still have a question?</h2>
            <p className="mt-2 text-slate-400">Message us directly — we are happy to help you choose the right tool.</p>
            <a href={generalWhatsAppLink} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-4 font-bold text-[#04240f] transition hover:-translate-y-0.5">
              <MessageCircle className="h-5 w-5" aria-hidden /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
