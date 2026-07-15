// Growpio — Real Estate Media & Marketing Agency

export const site = {
  brandName: "Growpio",
  city: "India",
  tagline: "Growing Real Estate Brands",
  description:
    "Growpio is a real estate branding and marketing agency that helps builders, developers, and property businesses grow through premium content, websites, branding, and digital marketing.",
  whatsappNumber: "+917705090700",
  phoneNumber: "+91 77050 90700",
  email: "growpioofficial@gmail.com",
  instagram: "https://www.instagram.com/growpioofficial",
  youtube: "https://youtube.com/",
  logo: "/growpio-logo.png",
  logoStandard: "/growpio-logo-standard.png",
  logoDark: "/growpio-logo-dark.png",

  // Pricing (INR) — starting prices per unit
  reelPrice: 2999,
  longVideoPrice: 7999,

  // Hero stats — verified for Growpio (launch phase)
  stats: [
    { value: "50+", label: "Projects Delivered" },
    { value: "1000000+", label: "Video Views" },
    { value: "20+", label: "Real Estate Brands" },
  ] as { value: string; label: string }[],
};

export type FreeService = {
  icon: string;
  title: string;
  desc: string;
  threshold: number; // reels required to unlock
  value: number;
};

export const freeServices: FreeService[] = [
  { icon: "💬", title: "30-Min Strategy Consultation", desc: "Free discovery & growth roadmap call", threshold: 2, value: 1500 },
  { icon: "🔍", title: "Brand Audit", desc: "Full audit of your current real estate brand", threshold: 4, value: 2500 },
  { icon: "🧠", title: "Content Strategy Session", desc: "Personalized content plan for your market", threshold: 6, value: 3000 },
  { icon: "📱", title: "Social Media Profile Review", desc: "Optimization tips across all platforms", threshold: 8, value: 2000 },
  { icon: "🌐", title: "Website Consultation", desc: "Landing page & conversion review", threshold: 10, value: 3500 },
  { icon: "📋", title: "Custom Project Quotation", desc: "Detailed, tailored quote for your brand", threshold: 12, value: 1500 },
  { icon: "🎯", title: "Hashtag & Keyword Pack", desc: "Local real estate market research", threshold: 14, value: 2500 },
  { icon: "📊", title: "Monthly Performance Report", desc: "Reach, views & engagement breakdown", threshold: 16, value: 3000 },
  { icon: "🚀", title: "Priority Editing & Support", desc: "Dedicated account manager & fast turnaround", threshold: 18, value: 5000 },
];

export const addons = [
  { icon: "🚁", title: "Drone Shoot", desc: "Aerial property coverage", price: 8000 },
  { icon: "🎬", title: "Cinematic Brand Film", desc: "5–10 min luxury brand film", price: 24999 },
  { icon: "🏠", title: "Property Walkthrough", desc: "3–5 min cinematic walkthrough", price: 12999 },
  { icon: "🌐", title: "Website Landing Page", desc: "High-conversion property site", price: 15000 },
  { icon: "🎨", title: "Brand Identity Kit", desc: "Logo, colors & brand guidelines", price: 12000 },
] as const;

export const fixedPlans = [
  {
    name: "Starter",
    price: 24999,
    tagline: "For new real estate brands",
    badge: null as string | null,
    features: [
      "8 Reels / month — shot & edited",
      "2 Long Videos / month",
      "Property shoot & photography",
      "Basic color grading",
      "Social media content pack",
      "7-day delivery",
    ],
  },
  {
    name: "Business",
    price: 49999,
    tagline: "For growing builders & brokers",
    badge: "Most Popular",
    features: [
      "16 Reels / month — shot & edited",
      "4 Long Videos / month",
      "Drone shoot included",
      "Premium editing & color grading",
      "Complete social media management",
      "Branding-focused content strategy",
      "Bi-weekly performance reports",
    ],
  },
  {
    name: "Enterprise",
    price: 99999,
    tagline: "For builders dominating a market",
    badge: "Best Value",
    features: [
      "30 Reels / month — shot & edited",
      "8 Long Videos / month",
      "Full-service production team",
      "Website landing page",
      "Brand identity & guidelines",
      "Performance marketing & ads mgmt",
      "Priority editing & dedicated strategist",
    ],
  },
] as const;

export const whyUs = [
  { icon: "🏆", title: "Premium Quality", desc: "High-end cinematic real estate content that positions your brand as a market leader." },
  { icon: "🎬", title: "Expert Team", desc: "Skilled media professionals — shoot, edit, branding & marketing under one roof." },
  { icon: "⚡", title: "Fast Delivery", desc: "24–48 hr turnaround on reels. Stay ahead of every competitor in your market." },
  { icon: "🇮🇳", title: "Pan India Service", desc: "Available across India — we travel to your project wherever it is." },
  { icon: "🎯", title: "Custom Strategy", desc: "Marketing tailored to your brand, market & inventory — never templated." },
  { icon: "📈", title: "Results Driven", desc: "Focused on qualified leads and long-term brand growth, not vanity metrics." },
];

// Portfolio placeholder items — replace with real work
export const portfolio = [
  { category: "Builder", title: "Luxury Villa Showcase", label: "Cinematic Reel" },
  { category: "Developer", title: "Residential Launch", label: "Premium Reel" },
  { category: "Broker", title: "Property Walkthrough", label: "Long Video" },
  { category: "Builder", title: "Commercial Project", label: "Brand Film" },
  { category: "Developer", title: "Township Marketing", label: "Drone Reel" },
  { category: "Broker", title: "Luxury Apartments", label: "Cinematic Reel" },
];
