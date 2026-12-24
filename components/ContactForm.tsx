"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { products } from "@/data/products";
import { whatsappLink } from "@/lib/whatsapp";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [product, setProduct] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Assalam o Alaikum! I am contacting AI Smart Deals from your website.",
      name.trim() && `My name is ${name.trim()}.`,
      product && `I am interested in: ${product}.`,
      message.trim() && `Message: ${message.trim()}`,
      "Please share the latest price and details.",
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  const inputClass = "w-full rounded-2xl border border-white/10 bg-navy/70 px-4 py-3.5 text-white placeholder:text-slate-500 focus:border-neon/60 focus:outline-none";

  return (
    <form onSubmit={submit} className="glass rounded-[1.75rem] p-6 sm:p-8">
      <h2 className="text-2xl font-extrabold">Send us a <span className="gradient-text">WhatsApp message</span></h2>
      <p className="mt-2 text-slate-400">Fill this in and we will open WhatsApp with your message ready to send. Nothing is stored on this website.</p>
      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm font-bold text-slate-300">Your name (optional)</label>
          <input id="contact-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ahmed" className={inputClass} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="contact-product" className="mb-2 block text-sm font-bold text-slate-300">Product you are interested in</label>
          <select id="contact-product" value={product} onChange={(e) => setProduct(e.target.value)} className={inputClass}>
            <option value="">General question</option>
            {products.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
            <option value="Another AI tool (not listed)">Another AI tool (not listed)</option>
          </select>
        </div>
        <div>
          <label htmlFor="contact-message" className="mb-2 block text-sm font-bold text-slate-300">Your message (optional)</label>
          <textarea id="contact-message" value={message} onChange={(e) => setMessage(e.target.value)} rows={4}
            placeholder="Ask about price, plan duration, availability…" className={inputClass} />
        </div>
        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 font-bold text-[#04240f] shadow-lg shadow-emerald-500/25 transition hover:-translate-y-0.5 hover:bg-[#2ee673]">
          <MessageCircle className="h-5 w-5" aria-hidden /> Continue on WhatsApp
        </button>
      </div>
    </form>
  );
}
