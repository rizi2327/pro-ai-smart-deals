"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { Faq } from "@/data/faqs";
import { cn } from "@/lib/utils";

export default function FAQ({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {items.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div key={faq.question} className={cn("glass overflow-hidden rounded-3xl transition", isOpen && "border-neon/40 shadow-lg shadow-electric/20")}>
            <h3>
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-bold sm:text-lg">
                {faq.question}
                <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/5 text-neon transition-transform duration-300", isOpen && "rotate-180 bg-neon/15")}>
                  <ChevronDown className="h-5 w-5" aria-hidden />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.32, ease: "easeInOut" }}>
                  <p className="px-6 pb-6 leading-relaxed text-slate-400">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
