"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, Search, X } from "lucide-react";
import Logo from "./Logo";
import { generalWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/#categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    setOpen(false);
    router.push(query.trim() ? `/products?q=${encodeURIComponent(query.trim())}` : "/products");
  };

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all", scrolled ? "border-b border-white/10 bg-navy/85 shadow-lg shadow-black/30 backdrop-blur-xl" : "bg-gradient-to-b from-navy/90 to-transparent")}>
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href.split("#")[0]) && link.href !== "/#categories";
            return (
              <li key={link.label}>
                <Link href={link.href} className={cn("rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-white/10 hover:text-white", active ? "bg-white/10 text-neon" : "text-slate-300")}>
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setSearchOpen((v) => !v)} aria-label="Search products" aria-expanded={searchOpen}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:border-neon/50 hover:text-neon">
            <Search className="h-5 w-5" aria-hidden />
          </button>
          <a href={generalWhatsAppLink} target="_blank" rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#04240f] shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:bg-[#2ee673] sm:inline-flex">
            <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp Order
          </a>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden">
            {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {searchOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 bg-navy/95 backdrop-blur-xl">
            <form onSubmit={submitSearch} className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-4 sm:px-6" role="search">
              <Search className="h-5 w-5 shrink-0 text-neon" aria-hidden />
              <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} type="search" placeholder="Search ChatGPT, Canva, Veo, Claude…"
                aria-label="Search products" className="w-full bg-transparent text-base text-white placeholder:text-slate-500 focus:outline-none" />
              <button type="submit" className="shrink-0 rounded-full bg-gradient-to-r from-electric to-violet-neon px-5 py-2.5 text-sm font-bold">Search</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 bg-navy/97 backdrop-blur-xl lg:hidden">
            <ul className="space-y-1 px-4 py-4">
              {links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-base font-semibold text-slate-200 transition hover:bg-white/10 hover:text-neon">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a href={generalWhatsAppLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 font-bold text-[#04240f]">
                  <MessageCircle className="h-5 w-5" aria-hidden /> Order on WhatsApp
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
