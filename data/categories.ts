export type Category = {
  name: string;
  description: string;
  icon: "bot" | "palette" | "video" | "briefcase" | "crown";
  gradient: string;
};

export const categories: Category[] = [
  {
    name: "AI Chatbots",
    description: "Premium conversational AI for writing, learning, coding and everyday questions.",
    icon: "bot",
    gradient: "from-cyan-400 to-blue-600",
  },
  {
    name: "AI Design Tools",
    description: "Create scroll-stopping graphics, presentations and brand visuals in minutes.",
    icon: "palette",
    gradient: "from-sky-400 to-violet-600",
  },
  {
    name: "AI Video Generators",
    description: "Turn ideas and prompts into cinematic AI-generated video content.",
    icon: "video",
    gradient: "from-fuchsia-500 to-purple-700",
  },
  {
    name: "AI Productivity Tools",
    description: "Work smarter with AI that helps you write, plan, analyse and ship faster.",
    icon: "briefcase",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "Premium AI Subscriptions",
    description: "Our full range of premium AI plans and exclusive digital deals in one place.",
    icon: "crown",
    gradient: "from-violet-500 to-fuchsia-600",
  },
];
