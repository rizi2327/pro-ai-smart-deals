import { MessageCircle } from "lucide-react";
import { generalWhatsAppLink } from "@/lib/whatsapp";

export default function WhatsAppButton() {
  return (
    <a href={generalWhatsAppLink} target="_blank" rel="noopener noreferrer" aria-label="Chat with AI Smart Deals on WhatsApp"
      className="wa-pulse group fixed bottom-24 right-4 z-50 flex items-center gap-0 rounded-full bg-[#25D366] p-4 font-bold text-[#04240f] shadow-2xl shadow-emerald-500/40 transition hover:-translate-y-1 sm:bottom-6 sm:right-6">
      <MessageCircle className="h-7 w-7" aria-hidden />
      <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:ml-2 group-hover:max-w-[160px]">Chat with us</span>
    </a>
  );
}
