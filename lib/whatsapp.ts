export const WHATSAPP_NUMBER = "923167323559";
export const WHATSAPP_DISPLAY = "0316 7323559";
export const INSTAGRAM_URL = "https://www.instagram.com/aismart.deals";
export const TIKTOK_URL = "https://www.tiktok.com/@aismart.deals";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const generalWhatsAppLink = whatsappLink(
  "Assalam o Alaikum! I found AI Smart Deals online and I want to ask about your premium AI tools. Please share the latest products, prices and details."
);

export function productWhatsAppLink(productName: string, customMessage?: string): string {
  return whatsappLink(
    customMessage ??
      `Assalam o Alaikum! I am interested in purchasing ${productName} from AI Smart Deals. Please share the latest price and details.`
  );
}
