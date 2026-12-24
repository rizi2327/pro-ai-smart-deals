import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { generalWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How AI Smart Deals handles your information: this website has no accounts or checkout, and orders are completed directly on WhatsApp.",
};

function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-extrabold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-slate-400">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy Policy" title="Your privacy," highlight="kept simple"
        description="This website is a product catalogue. It has no user accounts, no checkout and no payment gateway." />
      <section className="pb-24">
        <article className="glass mx-auto max-w-3xl rounded-[2rem] px-6 py-10 sm:px-10">
          <p className="text-sm text-slate-500">Last updated: December 2026</p>
          <LegalSection title="Information this website collects">
            <p>Browsing this website does not require you to create an account or submit personal information. The contact form on this site does not send or store your details on our servers — it simply prepares a WhatsApp message on your own device, which you choose whether to send.</p>
            <p>Like most websites, our hosting provider may process basic technical information (such as browser type and pages visited) to operate and secure the site.</p>
          </LegalSection>
          <LegalSection title="WhatsApp and social media">
            <p>When you tap an order or contact button, you leave this website and continue in WhatsApp, Instagram or TikTok. Information you share there — such as your name, phone number and order details — is handled under those platforms&apos; own privacy policies, and we use it only to respond to you, confirm your order and provide support.</p>
          </LegalSection>
          <LegalSection title="Payments">
            <p>We never ask for card details on this website. Payment arrangements are confirmed personally in our official WhatsApp chat. Please only follow payment instructions given through our official number, 0316 7323559.</p>
          </LegalSection>
          <LegalSection title="Cookies">
            <p>This website does not use advertising or tracking cookies of its own. Your browser may store standard technical data needed for the site to function.</p>
          </LegalSection>
          <LegalSection title="Your choices">
            <p>You may ask us at any time what information we hold from your WhatsApp conversations with us, or ask us to delete it, by messaging us on <a href={generalWhatsAppLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-neon hover:underline">WhatsApp</a>. We will respond as promptly as we reasonably can.</p>
          </LegalSection>
          <LegalSection title="Changes to this policy">
            <p>If our practices change — for example, if we add accounts or online payments — we will update this page before those features go live.</p>
          </LegalSection>
        </article>
      </section>
    </>
  );
}
