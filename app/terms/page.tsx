import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { generalWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms for ordering premium AI subscriptions from AI Smart Deals via WhatsApp, including pricing, availability and product ownership.",
};

function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-extrabold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-slate-400">{children}</div>
    </section>
  );
}

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Terms & Conditions" title="Ordering with" highlight="AI Smart Deals"
        description="Plain-language terms for browsing this catalogue and ordering premium AI subscriptions through WhatsApp." />
      <section className="pb-24">
        <article className="glass mx-auto max-w-3xl rounded-[2rem] px-6 py-10 sm:px-10">
          <p className="text-sm text-slate-500">Last updated: December 2026</p>
          <LegalSection title="About this website">
            <p>AI Smart Deals is an online digital store offering premium AI subscriptions and digital deals. This website is a catalogue only: it has no checkout, payment gateway or user accounts. All orders are discussed and completed directly with us on WhatsApp at 0316 7323559.</p>
          </LegalSection>
          <LegalSection title="Prices and availability">
            <p>Only prices explicitly listed on a product page (currently Veo 3.1 Ultra at Rs. 1,500 for one month with 45,000 credits) are shown as listed offers, and even those are subject to availability at the time you order. Products marked Contact for Price are priced in chat because pricing changes frequently. The price and plan details we confirm with you on WhatsApp before you pay are the ones that apply to your order.</p>
          </LegalSection>
          <LegalSection title="Ordering and delivery">
            <p>Before completing an order, we will confirm the product, plan, price, availability and how your subscription will be provided. Please check these details carefully in chat. Delivery method and timing vary by product and will be explained before you commit.</p>
          </LegalSection>
          <LegalSection title="Your responsibilities">
            <p>You are responsible for using any subscription in line with the product provider&apos;s own terms of service, for keeping your account credentials secure, and for confirming you are ordering the correct product and plan. Only trust order and payment instructions from our official WhatsApp number.</p>
          </LegalSection>
          <LegalSection title="Third-party products">
            <p>Product names such as ChatGPT, Canva, Muse, Veo and Google AI belong to their respective owners. AI Smart Deals is an independent store and is not affiliated with, sponsored or endorsed by those companies. Features of third-party products can change at the provider&apos;s discretion.</p>
          </LegalSection>
          <LegalSection title="Problems with an order">
            <p>If something about your order is not as confirmed in chat, contact us promptly on <a href={generalWhatsAppLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-neon hover:underline">WhatsApp</a> with your order details and we will work with you to resolve it fairly. Any refund or replacement depends on the product, what was confirmed before ordering, and the circumstances.</p>
          </LegalSection>
          <LegalSection title="Changes">
            <p>We may update these terms, our catalogue and listed offers at any time. The version published on this page applies to new orders from its update date.</p>
          </LegalSection>
        </article>
      </section>
    </>
  );
}
