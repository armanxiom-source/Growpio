// EDIT THIS FILE to fill in your real business details.
// Everything on the site pulls from here.

export const site = {
  brandName: "[Your Brand]",
  city: "Your City",
  tagline: "Real Estate Video Marketing Agency",
  whatsappNumber: "+919999999999", // international format, no spaces
  phoneNumber: "+91 99999 99999",
  email: "hello@example.com",
  instagram: "https://instagram.com/",
  youtube: "https://youtube.com/",

  // Pricing (INR)
  reelPrice: 1500,
  longVideoPrice: 4000,

  // Hero stats — leave "—" if you don't have verified numbers yet
  stats: [
    { value: "—", label: "Projects Marketed" },
    { value: "—", label: "Revenue Generated" },
    { value: "—", label: "Views Delivered" },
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
  { icon: "🎬", title: "High-Quality Editing + Captions", desc: "Hooks, transitions & trending audio", threshold: 2, value: 1000 },
  { icon: "📱", title: "Social Media Management", desc: "Full posting & scheduling across platforms", threshold: 4, value: 3000 },
  { icon: "🏷️", title: "Hashtag Research & Content Strategy", desc: "Local-market hashtag pack + content plan", threshold: 6, value: 1500 },
  { icon: "📈", title: "Organic Marketing & Growth", desc: "Targeted growth strategies for your brand", threshold: 8, value: 2500 },
  { icon: "📊", title: "Performance Tracking & Reports", desc: "Reach, views & engagement breakdown", threshold: 10, value: 2000 },
  { icon: "🚀", title: "Post Boosting & Profile Optimization", desc: "Amplified reach with paid boosts", threshold: 12, value: 2000 },
  { icon: "🎨", title: "Branding-Focused Content Strategy", desc: "Premium brand identity direction", threshold: 14, value: 3000 },
  { icon: "💬", title: "Audience Engagement Management", desc: "Active community building & DMs", threshold: 16, value: 4000 },
  { icon: "🎯", title: "Lead Generation Ad Campaign", desc: "Fully managed ads up to ₹2L budget", threshold: 18, value: 20000 },
];

export const addons = [
  { icon: "🚁", title: "Drone Shoot", desc: "Aerial property coverage", price: 8000 },
  { icon: "🤝", title: "Influencer Collab", desc: "Real estate influencer promotion", price: 5000 },
  { icon: "🌐", title: "SEO for Website", desc: "Rank on Google locally", price: 12000 },
  { icon: "🔍", title: "Google Ads", desc: "Targeted pay-per-click campaigns", price: 15000 },
  { icon: "💻", title: "Website Development", desc: "Landing pages & brand sites", price: 7000 },
] as const;

export const fixedPlans = [
  {
    name: "Growth",
    price: 18000,
    tagline: "For new brokers building presence",
    badge: null as string | null,
    features: [
      "8 reels/month — shot & edited",
      "Editing with captions & transitions",
      "Hashtag research & content strategy",
      "Instagram & YouTube Shorts posting",
      "Basic performance report",
      "Dedicated account manager",
    ],
  },
  {
    name: "PR & Branding",
    price: 40000,
    tagline: "For established brands scaling reach",
    badge: "Most Popular",
    features: [
      "16 reels/month — shot & edited",
      "Complete social media management",
      "Branding-focused content strategy",
      "Organic growth & audience mgmt",
      "Post boosting & profile optimization",
      "Bi-weekly performance reports",
      "Priority support & strategist",
    ],
  },
  {
    name: "Business Growth",
    price: 70000,
    tagline: "For builders dominating a micro-market",
    badge: "Best Value",
    features: [
      "20 reels/month — shot & edited",
      "Everything in PR & Branding",
      "Lead generation — ₹2L ad budget",
      "Drone shoot (1/month)",
      "Full paid ads management",
      "Landing page & conversion optimization",
      "Weekly strategy calls",
    ],
  },
] as const;

export const whyUs = [
  { icon: "🏙️", title: "Local-Market Focus", desc: "Hyperlocal content that converts. We know the streets, sectors, and buyer patterns in your area." },
  { icon: "🎬", title: "Full-Service Production", desc: "Script → shoot → edit → post. One team, zero handoffs, consistent quality every time." },
  { icon: "📈", title: "Data-Driven Growth", desc: "Every reel tracked. Every rupee measured. No vanity metrics — just real inquiries." },
  { icon: "⚡", title: "48-Hour Delivery", desc: "Shoot today, post tomorrow. Stay ahead of every competitor in your micro-market." },
  { icon: "🤝", title: "Flexible Commitment", desc: "Month-to-month plans. Scale up or down based on inventory and season." },
  { icon: "🏆", title: "Proven ROI", desc: "Clients see meaningful lifts in qualified inquiries within the first 60 days." },
];

// Portfolio placeholder items — replace src/thumb with your real work
export const portfolio = [
  { category: "Builder", title: "Add your video", label: "Premium Reel" },
  { category: "Broker", title: "Add your video", label: "Premium Reel" },
  { category: "Builder", title: "Add your video", label: "Premium Reel" },
  { category: "Developer", title: "Add your video", label: "Premium Reel" },
  { category: "Broker", title: "Add your video", label: "Premium Reel" },
  { category: "Developer", title: "Add your video", label: "Premium Reel" },
];
