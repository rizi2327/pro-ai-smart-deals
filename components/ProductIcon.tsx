import { Bot, Brain, Palette, Sparkles, Video } from "lucide-react";
import type { Product } from "@/data/products";

const icons = { bot: Bot, palette: Palette, brain: Brain, video: Video, sparkles: Sparkles };

export default function ProductIcon({ icon, className = "h-9 w-9" }: { icon: Product["icon"]; className?: string }) {
  const Icon = icons[icon];
  return <Icon className={className} aria-hidden />;
}
