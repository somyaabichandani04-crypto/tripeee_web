// ============================================================
//  TRIPEEE — BRAND CONFIG
//  Single source of truth for all colors, fonts, spacing, copy
//  Import this file anywhere to stay consistent
// ============================================================

export const colors = {
  // Core Palette
  navy:       "#0D1B2A",
  coral:      "#FF6B4A",
  golden:     "#FFBE0B",
  mint:       "#06D6A0",
  sky:        "#48CAE4",
  lilac:      "#C77DFF",
  rose:       "#FF6EB4",

  // Neutrals
  white:      "#FFFFFF",
  offwhite:   "#FFF8F0",
  sand:       "#F5EDD8",
  stone:      "#E8DCC8",
  muted:      "#8B7355",
  dark:       "#1A0F00",

  // Gradients
  gradHero:    "linear-gradient(135deg, #0D1B2A 0%, #1B3A5C 50%, #0D2A3A 100%)",
  gradCoral:   "linear-gradient(135deg, #FF6B4A 0%, #FF8E53 100%)",
  gradGolden:  "linear-gradient(135deg, #FFBE0B 0%, #FF9F1C 100%)",
  gradMint:    "linear-gradient(135deg, #06D6A0 0%, #0CB8A7 100%)",
  gradSky:     "linear-gradient(135deg, #48CAE4 0%, #0096C7 100%)",
  gradLilac:   "linear-gradient(135deg, #C77DFF 0%, #7B2FBE 100%)",
  gradSunset:  "linear-gradient(135deg, #FF6B4A 0%, #FFBE0B 50%, #FF6EB4 100%)",
  gradOcean:   "linear-gradient(135deg, #48CAE4 0%, #06D6A0 100%)",
  gradCard:    "linear-gradient(160deg, #FFFFFF 0%, #FFF8F0 100%)",
};

export const fonts = {
  display:  "'Fraunces', Georgia, serif",
  heading:  "'Syne', sans-serif",
  body:     "'Nunito', system-ui, sans-serif",
  mono:     "'JetBrains Mono', monospace",
};

export const fontSizes = {
  xs:   "0.75rem",
  sm:   "0.875rem",
  base: "1rem",
  lg:   "1.125rem",
  xl:   "1.25rem",
  "2xl": "1.5rem",
  "3xl": "1.875rem",
  "4xl": "2.25rem",
  "5xl": "3rem",
  "6xl": "3.75rem",
  "7xl": "4.5rem",
  "8xl": "6rem",
};

export const spacing = {
  sectionY: "6rem",
  containerMax: "1200px",
  containerPad: "1.5rem",
};

export const radii = {
  sm:   "0.5rem",
  md:   "1rem",
  lg:   "1.5rem",
  xl:   "2rem",
  full: "9999px",
};

export const shadows = {
  card:    "0 4px 24px rgba(13,27,42,0.10)",
  cardHov: "0 12px 40px rgba(13,27,42,0.18)",
  glow:    "0 0 40px rgba(255,107,74,0.35)",
  glowMint:"0 0 40px rgba(6,214,160,0.30)",
};

export const transitions = {
  fast:   "all 0.15s ease",
  normal: "all 0.25s ease",
  slow:   "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
};

// ── Brand Copy ──────────────────────────────────────────────
export const brand = {
  name:       "Tripeee",
  tagline:    "Stop Trip Fights. Start Trip Vibes.",
  subtagline: "The all-in-one app for planning group trips with your crew — votes, expenses, itinerary, chat, polls & AI fun in one place.",
  appStore:   "#",
  playStore:  "#",
  twitter:    "https://twitter.com/tripeeeapp",
  instagram:  "https://instagram.com/tripeeeapp",
  email:      "hello@tripeee.app",
};

export const nav = [
  { label: "Features",      href: "/features" },
  { label: "How It Works",  href: "/how-it-works" },
  { label: "Pricing",       href: "/pricing" },
  { label: "Blog",          href: "/blog" },
];

// ── Feature List ────────────────────────────────────────────
export const features = [
  {
    icon:  "🗳️",
    title: "Group Voting",
    desc:  "Suggest stays, activities & restaurants. Everyone votes. Best option wins — no more endless debates.",
    color: colors.sky,
    grad:  colors.gradSky,
  },
  {
    icon:  "💸",
    title: "Smart Expenses",
    desc:  "Track who paid what, split unevenly if needed, and see a clean settle-up summary at the end.",
    color: colors.mint,
    grad:  colors.gradMint,
  },
  {
    icon:  "🗺️",
    title: "Trip Itinerary",
    desc:  "Day-by-day plans with map pins. Drag to reorder. Share with the whole group instantly.",
    color: colors.coral,
    grad:  colors.gradCoral,
  },
  {
    icon:  "💬",
    title: "Group Chat",
    desc:  "Real-time group messaging with media sharing, location pins, and reply threads — built for trip coordination.",
    color: colors.golden,
    grad:  colors.gradGolden,
  },
  {
    icon:  "📊",
    title: "Quick Polls",
    desc:  "Create instant polls for quick group decisions — restaurants, timings, activities. Results update live.",
    color: colors.lilac,
    grad:  colors.gradLilac,
  },
  {
    icon:  "📝",
    title: "Shared Notes",
    desc:  "Collaborative sticky notes for packing lists, booking refs, emergency contacts, and trip reminders.",
    color: colors.rose,
    grad:  "linear-gradient(135deg, #FF6EB4 0%, #FF8C69 100%)",
  },
  {
    icon:  "📸",
    title: "Trip Gallery",
    desc:  "Shared photo album for the whole crew. Everyone uploads, everyone vibes. Auto-organized by day.",
    color: colors.golden,
    grad:  colors.gradGolden,
  },
  {
    icon:  "🏨",
    title: "Bookings Hub",
    desc:  "Store all confirmations — flights, hotels, activities — in one place. No more digging through emails.",
    color: colors.sky,
    grad:  colors.gradSky,
  },
  {
    icon:  "📍",
    title: "Location Sharing",
    desc:  "Share live locations with your crew. Pin meeting spots on the map. Never lose anyone in a new city.",
    color: colors.mint,
    grad:  colors.gradMint,
  },
  {
    icon:  "🤖",
    title: "AI Trip Roast",
    desc:  "After every trip, AI roasts your crew based on who spent most, planned least, and showed up late.",
    color: colors.lilac,
    grad:  colors.gradLilac,
  },
  {
    icon:  "✨",
    title: "Personality Quiz",
    desc:  "Are you The Planner, The Over-Spender, or The Always Late? Find out and share your travel persona.",
    color: colors.rose,
    grad:  "linear-gradient(135deg, #FF6EB4 0%, #FF8C69 100%)",
  },
  {
    icon:  "🎒",
    title: "Packing AI",
    desc:  "Tell us your destination and vibe. AI builds the perfect packing list and outfit suggestions.",
    color: colors.mint,
    grad:  colors.gradMint,
  },
];

// ── Pricing ─────────────────────────────────────────────────
export const plans = [
  {
    name:   "Explorer",
    price:  "Free",
    sub:    "Forever free",
    color:  colors.sky,
    grad:   colors.gradSky,
    items: [
      "Unlimited trips",
      "Group voting & ideas",
      "Expense splitting",
      "Group chat & polls",
      "Day-wise itinerary",
      "Trip gallery & notes",
      "3 AI calls per trip",
    ],
    cta: "Get Started Free",
  },
  {
    name:   "Pro",
    price:  "₹99",
    sub:    "per trip",
    color:  colors.coral,
    grad:   colors.gradSunset,
    popular: true,
    items: [
      "Everything in Explorer",
      "Unlimited AI features",
      "PDF trip export",
      "Smart cost estimator",
      "India trip templates",
      "Offline access",
      "Priority support",
    ],
    cta: "Go Pro",
  },
  {
    name:   "Squad",
    price:  "₹499",
    sub:    "per month",
    color:  colors.lilac,
    grad:   colors.gradLilac,
    items: [
      "Everything in Pro",
      "Unlimited trips + AI",
      "Team / college account",
      "Custom branding",
      "Analytics dashboard",
      "API access (beta)",
      "Dedicated support",
    ],
    cta: "Contact Us",
  },
];

// ── Testimonials ─────────────────────────────────────────────
export const testimonials = [
  {
    name:   "Priya Mehta",
    handle: "@priyatravels",
    avatar: "PM",
    color:  colors.coral,
    text:   "We used to fight for 2 hours before every trip. Tripeee fixed that completely. The voting feature is a lifesaver!",
    trip:   "Goa Weekend",
  },
  {
    name:   "Arjun Kapoor",
    handle: "@arjun.adventures",
    avatar: "AK",
    color:  colors.mint,
    text:   "The AI trip roast had us crying laughing. It called out Rahul for voting budget but ordering 4 cocktails. Accurate. 💀",
    trip:   "Manali 4D",
  },
  {
    name:   "Sneha Rao",
    handle: "@snehavibes",
    avatar: "SR",
    color:  colors.lilac,
    text:   "Finally an app that does EVERYTHING. Expenses, itinerary, group chat, polls — I don't need 5 different apps anymore.",
    trip:   "Dubai 5D",
  },
  {
    name:   "Karan Singh",
    handle: "@karanexplores",
    avatar: "KS",
    color:  colors.golden,
    text:   "The packing AI suggested outfits I'd never have thought of. My Rajasthan trip pics were chef's kiss. 🤌",
    trip:   "Rajasthan 6D",
  },
];

// ── Blog Posts ───────────────────────────────────────────────
export const blogPosts = [
  {
    slug:     "goa-weekend-packing-list",
    title:    "The Ultimate Goa Weekend Packing List (2025)",
    excerpt:  "Beach parties, cliff diving, night markets — here's exactly what to pack for the perfect Goa trip.",
    category: "Packing",
    readTime: "5 min",
    color:    colors.coral,
    emoji:    "🏖️",
    date:     "Mar 5, 2025",
  },
  {
    slug:     "manali-trip-planning-guide",
    title:    "How to Plan a Manali Trip With 6 Friends Without Losing Your Mind",
    excerpt:  "Budgeting, bookings, activities — the complete guide to coordinating a group Manali adventure.",
    category: "Planning",
    readTime: "8 min",
    color:    colors.sky,
    emoji:    "🏔️",
    date:     "Feb 28, 2025",
  },
  {
    slug:     "split-expenses-travel-india",
    title:    "How to Split Trip Expenses Fairly (Without the Drama)",
    excerpt:  "The psychology of money in group trips, and the fairest ways to handle who-pays-what.",
    category: "Money",
    readTime: "6 min",
    color:    colors.mint,
    emoji:    "💰",
    date:     "Feb 20, 2025",
  },
  {
    slug:     "dubai-group-trip-budget",
    title:    "Dubai with 4 Friends: Full Budget Breakdown (₹45K per person)",
    excerpt:  "Flights, stays, activities, food — a real trip budget from a group of 4 who did Dubai right.",
    category: "Budget",
    readTime: "10 min",
    color:    colors.golden,
    emoji:    "✈️",
    date:     "Feb 14, 2025",
  },
  {
    slug:     "group-trip-personality-types",
    title:    "The 5 Types of Travelers in Every Friend Group",
    excerpt:  "The Planner, the Over-Spender, the Always Late — which one are you? (And how to survive them.)",
    category: "Fun",
    readTime: "4 min",
    color:    colors.lilac,
    emoji:    "🎭",
    date:     "Feb 8, 2025",
  },
  {
    slug:     "kerala-backwaters-guide",
    title:    "Kerala Backwaters: The Group Trip No One Forgets",
    excerpt:  "Houseboats, seafood, sunsets — everything you need to plan the most peaceful group escape.",
    category: "Destinations",
    readTime: "7 min",
    color:    colors.mint,
    emoji:    "🌴",
    date:     "Jan 30, 2025",
  },
];

export default {
  colors,
  fonts,
  fontSizes,
  spacing,
  radii,
  shadows,
  transitions,
  brand,
  nav,
  features,
  plans,
  testimonials,
  blogPosts,
};
