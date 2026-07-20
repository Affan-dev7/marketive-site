export type DotShape = "circle" | "diamond" | "square";

export interface ServiceItem {
  title: string;
  desc: string;
  shape: DotShape;
}

export interface ServiceCategory {
  num: string;
  name: string;
  promise: string;
  services: ServiceItem[];
}

export interface WhyPoint {
  title: string;
  desc: string;
  shape: DotShape;
}

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
}

const CIRCLE = { shape: "circle" as const };
const DIAMOND = { shape: "diamond" as const };
const SQUARE = { shape: "square" as const };

export const WHATSAPP_URL = "https://wa.me/0000000000";

export const categories: ServiceCategory[] = [
  {
    num: "01",
    name: "Build",
    promise: "Your online home and the systems that run it.",
    services: [
      { title: "Website design & development", desc: "Fast, modern websites built to turn visitors into bookings.", ...CIRCLE },
      { title: "Booking & appointment pages", desc: "Let clients book you directly, no back-and-forth.", ...DIAMOND },
      { title: "Business automation", desc: "WhatsApp replies, reminders, and workflows that run without you.", ...SQUARE },
    ],
  },
  {
    num: "02",
    name: "Grow",
    promise: "Getting the right people to find you and book.",
    services: [
      { title: "Google Ads", desc: "Show up when people search for what you offer.", ...CIRCLE },
      { title: "Meta Ads", desc: "Reach the right people on Instagram and Facebook.", ...DIAMOND },
      { title: "Digital marketing strategy", desc: "A clear plan for where your customers come from.", ...SQUARE },
    ],
  },
  {
    num: "03",
    name: "Brand",
    promise: "How your business looks and feels everywhere.",
    services: [
      { title: "Brand strategy", desc: "The positioning and identity that makes you memorable.", ...CIRCLE },
      { title: "Graphic design", desc: "Clean, professional visuals for anything you need.", ...DIAMOND },
      { title: "Social media management", desc: "A consistent, active presence without the daily effort.", ...SQUARE },
    ],
  },
  {
    num: "04",
    name: "Create",
    promise: "Content that makes people stop and look.",
    services: [
      { title: "Content creation", desc: "Posts, reels, and creative that actually gets engagement.", ...CIRCLE },
      { title: "AI video production", desc: "Modern video content, faster and more affordable.", ...DIAMOND },
      { title: "Product photography", desc: "Crisp, professional shots that make your work look premium.", ...SQUARE },
    ],
  },
];

export const whyPoints: WhyPoint[] = [
  { title: "One point of contact", desc: "One conversation, one team. No chasing five people for updates.", ...CIRCLE },
  { title: "Everything connected", desc: "Your ads match your brand, your site matches your content.", ...DIAMOND },
  { title: "Faster results", desc: "No handoffs between strangers means things ship sooner.", ...SQUARE },
  { title: "Consistent quality", desc: "The same standard across everything that carries your name.", ...CIRCLE },
];

export const steps: ProcessStep[] = [
  { num: "01", title: "Talk", desc: "A short call about your business, your goals, and what's in the way." },
  { num: "02", title: "Build", desc: "We design and build exactly what you need — nothing you don't." },
  { num: "03", title: "Launch", desc: "Everything goes live, tested and working on day one." },
  { num: "04", title: "Support", desc: "We stay on hand, so it keeps working and keeps improving." },
];
