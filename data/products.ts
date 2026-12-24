export type Product = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  longDescription: string;
  primaryCategory: string;
  categories: string[];
  features: string[];
  planLabel: string;
  priceLabel: string;
  priceValue: number | null;
  availability: string;
  gradient: string;
  glow: string;
  icon: "bot" | "palette" | "brain" | "video" | "sparkles";
  featured: boolean;
  whatsappMessage?: string;
};

export const products: Product[] = [
  {
    slug: "chatgpt-plus",
    name: "ChatGPT Plus",
    shortName: "ChatGPT",
    tagline: "Your everyday AI assistant, upgraded",
    description:
      "A premium AI assistant for writing, learning, coding support, brainstorming and getting everyday work done faster.",
    longDescription:
      "ChatGPT Plus is the premium tier of ChatGPT for people who use AI every day — students, creators, developers and professionals. Message us on WhatsApp for the current plan options, latest price and availability before you order.",
    primaryCategory: "AI Chatbots",
    categories: ["AI Chatbots", "Premium AI Subscriptions", "AI Productivity Tools"],
    features: [
      "Premium AI chat experience",
      "Help with writing, ideas and problem-solving",
      "Useful for study, work and content creation",
      "Current plan options confirmed on WhatsApp",
    ],
    planLabel: "Ask for current plans",
    priceLabel: "Contact for Price",
    priceValue: null,
    availability: "Confirm availability on WhatsApp",
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
    glow: "shadow-emerald-500/30",
    icon: "bot",
    featured: true,
  },
  {
    slug: "canva-pro",
    name: "Canva Pro",
    shortName: "Canva",
    tagline: "Design anything, beautifully",
    description:
      "The premium design workspace for social posts, presentations, branding and marketing visuals — no design degree required.",
    longDescription:
      "Canva Pro unlocks the premium side of Canva for creators, sellers and teams who publish visuals every week. Ask us on WhatsApp about the current plan, latest price and how activation works before you order.",
    primaryCategory: "AI Design Tools",
    categories: ["AI Design Tools", "Premium AI Subscriptions", "AI Productivity Tools"],
    features: [
      "Premium design workspace",
      "Great for social media and marketing visuals",
      "Presentations, posters and brand content",
      "Current plan options confirmed on WhatsApp",
    ],
    planLabel: "Ask for current plans",
    priceLabel: "Contact for Price",
    priceValue: null,
    availability: "Confirm availability on WhatsApp",
    gradient: "from-cyan-400 via-sky-500 to-violet-600",
    glow: "shadow-sky-500/30",
    icon: "palette",
    featured: true,
  },
  {
    slug: "claude-ai-pro",
    name: "Muse AI Pro",
    shortName: "Claude",
    tagline: "Thoughtful AI for deep work",
    description:
      "A premium AI assistant loved for long documents, careful writing, analysis and coding conversations.",
    longDescription:
      "Muse AI Pro is the premium tier of Claude, popular with writers, researchers and developers who work with long, detailed material. Message us on WhatsApp for the latest price, plan details and availability.",
    primaryCategory: "AI Chatbots",
    categories: ["AI Chatbots", "AI Productivity Tools", "Premium AI Subscriptions"],
    features: [
      "Premium AI assistant access",
      "Strong for writing and document work",
      "Helpful for analysis and coding tasks",
      "Current plan options confirmed on WhatsApp",
    ],
    planLabel: "Ask for current plans",
    priceLabel: "Contact for Price",
    priceValue: null,
    availability: "Confirm availability on WhatsApp",
    gradient: "from-orange-400 via-amber-500 to-rose-500",
    glow: "shadow-orange-500/30",
    icon: "brain",
    featured: true,
  },
  {
    slug: "veo-3-1-ultra",
    name: "Veo 3.1 Ultra",
    shortName: "Veo 3.1",
    tagline: "Cinematic AI video generation",
    description:
      "Google's flagship AI video model tier — create striking AI videos with 45,000 credits on a one-month plan.",
    longDescription:
      "Veo 3.1 Ultra is our listed video-generation offer: a one-month plan with 45,000 credits for Rs. 1,500. Availability can change, so confirm on WhatsApp and we will share the ordering details before you pay anything.",
    primaryCategory: "AI Video Generators",
    categories: ["AI Video Generators", "Premium AI Subscriptions"],
    features: [
      "45,000 credits included",
      "One-month plan",
      "Flagship AI video generation",
      "Ordering details shared on WhatsApp",
    ],
    planLabel: "1 Month · 45,000 credits",
    priceLabel: "Rs. 1,500",
    priceValue: 1500,
    availability: "Listed offer — confirm availability on WhatsApp",
    gradient: "from-fuchsia-500 via-purple-600 to-indigo-600",
    glow: "shadow-fuchsia-500/30",
    icon: "video",
    featured: true,
    whatsappMessage:
      "Assalam o Alaikum! I want to order Veo 3.1 Ultra 1 Month Plan with 45,000 credits for Rs.1500. Please share the ordering details.",
  },
  {
    slug: "google-ai-pro",
    name: "Google AI Pro",
    shortName: "Google AI",
    tagline: "Google's premium AI bundle",
    description:
      "Google's premium AI subscription tier for people who want advanced AI across their everyday Google workflow.",
    longDescription:
      "Google AI Pro is Google's premium AI subscription for heavier everyday use. Plans and regional availability change, so message us on WhatsApp for the latest price, what is currently included and how ordering works.",
    primaryCategory: "Premium AI Subscriptions",
    categories: ["Premium AI Subscriptions", "AI Productivity Tools", "AI Chatbots"],
    features: [
      "Premium Google AI subscription tier",
      "Built for everyday productivity",
      "Advanced AI for work and study",
      "Current inclusions confirmed on WhatsApp",
    ],
    planLabel: "Ask for current plans",
    priceLabel: "Contact for Price",
    priceValue: null,
    availability: "Confirm availability on WhatsApp",
    gradient: "from-blue-500 via-indigo-500 to-fuchsia-500",
    glow: "shadow-indigo-500/30",
    icon: "sparkles",
    featured: true,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function relatedProducts(product: Product, count = 3): Product[] {
  return products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => {
      const shared = (x: Product) => x.categories.filter((c) => product.categories.includes(c)).length;
      return shared(b) - shared(a);
    })
    .slice(0, count);
}
