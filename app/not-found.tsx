import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { generalWhatsAppLink } from "@/lib/whatsapp";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden px-4 pb-28 pt-44 text-center sm:px-6">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-2xl">
        <p className="text-7xl font-extrabold gradient-text">404</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight">This page took a wrong turn</h1>
        <p className="mt-4 text-lg text-slate-400">The page you are looking for does not exist — but our premium AI deals do.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/products" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-electric to-magenta px-8 py-4 font-bold">
            Explore Products <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
          <a href={generalWhatsAppLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 font-bold text-[#04240f]">
            <MessageCircle className="h-5 w-5" aria-hidden /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
