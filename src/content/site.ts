/**
 * Everything the page says and where it links.
 * A link with `href: null` has no page yet and renders as plain text.
 */

export type SiteLink = { label: string; href: string | null };

export const site = {
  name: "Voltera",
  title: "Voltera: Charge Smarter. Drive Further.",
  description:
    "Seamless electric vehicle charging, made for real life. Find your next stop and get more from every journey.",
};

export const nav = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Solutions", href: "#services" },
  { label: "Our Network", href: "#network" },
  { label: "Pricing", href: "#pricing" },
];

export const headerAction = { label: "Find a Charger", href: "#network" };

export const hero = {
  title: ["Charge Smarter.", "Drive Further."],
  text: site.description,
  action: { label: "Find a Charging Station", href: "#network" },
  photoAlt:
    "A white electric car plugged in to a Voltera charger beside a dark glass building",
  status: { title: "Charging Status", level: "Battery Level", state: "Charging" },
  /** `at` is the stop's position along the line, in percent. */
  journey: [
    { label: "Find a Station", at: 0, align: "start" },
    { label: "Choose a Charger", at: 23.33, align: "start" },
    { label: "Plug In", at: 50, align: "center" },
    { label: "Track Charging", at: 69.4, align: "start" },
    { label: "Drive away", at: 100, align: "end" },
  ],
} as const;

export const about = {
  eyebrow: "Who we are",
  title: ["Driving The Future Of", "Clean Mobility."],
  text: "We’re making electric mobility easier with accessible charging, thoughtful technology, and a better experience at every stop.",
  action: { label: "Discover Our Mission", href: "#why" },
  caption: "We’re making electric mobility easier",
  photoAlt: "A Voltera charger on a post at the edge of an empty car park",
  points: [
    {
      title: "Smart charging technology",
      text: "Plan a stop, watch the charge and pay from the same app.",
    },
    {
      title: "A growing charging network",
      text: "We’re making electric mobility easier with accessible charging, thoughtful technology, and a better experience at every stop.",
    },
    {
      title: "Thoughtful energy solutions",
      text: "Charge overnight at home, or top up on the road when you need it.",
    },
    {
      title: "Designed around your journey",
      text: "Every step is simple, from finding a station to driving away.",
    },
  ],
};

export const services = {
  eyebrow: "Our services",
  title: ["Everything You Need for a Smarter", "Electric Charging Experience."],
  items: [
    {
      id: "fast",
      title: "Fast EV Charging",
      tag: "Charge Fast EV",
      text: "Charge your vehicle quickly with powerful high-performance charging stations.",
      href: "#network",
      photoAlt: "A hand plugging a charging cable into a dark car",
    },
    {
      id: "home",
      title: "Home Charging",
      tag: "Charge at Home",
      text: "Enjoy convenient overnight charging with smart home charging solutions.",
      href: "#how-it-works",
      photoAlt: "A white car charging from a Voltera post outside a grey building",
    },
    {
      id: "public",
      title: "Public Charging",
      tag: "On The Go",
      text: "Find accessible charging stations wherever your journey takes you.",
      href: "#network",
      photoAlt: "A double Voltera charger in front of a parked electric car",
    },
    {
      id: "app",
      title: "Smart Charging App",
      tag: "Charge Smarter",
      text: "Locate stations, monitor charging, and manage payments in one place.",
      href: "#how-it-works",
      photoAlt: "A phone showing a charge at 61 percent in the Voltera app, held next to a white car",
    },
  ],
} as const;

export const why = {
  eyebrow: "Why choose us",
  title: ["Better Charging.", "Better Driving."],
  text: "Discover a smarter way to power your vehicle with advanced technology, dependable performance, and effortless convenience.",
  reasons: [
    {
      id: "time",
      title: "More time moving",
      text: "Powerful charging helps make every stop feel shorter and every trip feel easier.",
    },
    {
      id: "smart",
      title: "Smarter by design",
      text: "Intelligent tools make it easier to plan, monitor, and manage every charge.",
    },
    {
      id: "dependable",
      title: "Dependable day/night",
      text: "A reliable charging experience, with access designed around your schedule.",
    },
    {
      id: "footprint",
      title: "A lighter footprint",
      text: "A more thoughtful way to power the journeys that take us forward.",
    },
  ],
} as const;

export const how = {
  eyebrow: "How it works",
  title: "Three Steps to a Smarter Journey.",
  steps: [
    {
      title: "Find Your Station",
      text: "Locate the nearest available charging station using our smart mobile app.",
      photoAlt: "A person smiling at their phone",
    },
    {
      title: "Plug In & Charge",
      text: "Connect your vehicle and start charging with a simple tap.",
      photoAlt: "A charging plug glowing blue in a car’s charging port",
    },
    {
      title: "Pay & Drive Away",
      text: "Complete your payment and enjoy a fully powered journey.",
      photoAlt: "A person driving through a city at dusk",
    },
  ],
};

export type StationStatus = "available" | "maintenance" | "offline";

export const network = {
  eyebrow: "Our network",
  title: ["Power is Always", "Within Reach"],
  points: [
    "Nearby stations",
    "Available chargers",
    "Fast charging",
    "Open when you need it",
  ],
  action: { label: "Explore The Network", href: "#network-map" },
  mapLabel: "Network Preview",
  mapAlt: "Dark relief map of North America",
  statusLabels: {
    available: "Available",
    maintenance: "Under maintenance",
    offline: "Out of service",
  } satisfies Record<StationStatus, string>,
  /** Placeholder stations. The map places them from their coordinates. */
  stations: [
    { city: "Seattle", lon: -122.33, lat: 47.61, status: "available" },
    { city: "Chicago", lon: -87.63, lat: 41.88, status: "maintenance" },
    { city: "New York", lon: -74.01, lat: 40.71, status: "available" },
    { city: "San Francisco", lon: -122.42, lat: 37.77, status: "available" },
    { city: "Houston", lon: -95.37, lat: 29.76, status: "offline" },
  ] satisfies {
    city: string;
    lon: number;
    lat: number;
    status: StationStatus;
  }[],
  highlights: [
    { id: "nearby", lead: "Nearby", label: "Stations" },
    { id: "ready", lead: "Ready", label: "Chargers" },
    { id: "fast", lead: "Fast", label: "Charging" },
    { id: "anytime", lead: "Anytime", label: "Access" },
  ],
} as const;

export const pricing = {
  eyebrow: "Flexible charging",
  title: ["Simple Pricing. Flexible", "Charging for Every Driver."],
  plans: [
    {
      id: "flexible",
      name: "Flexible",
      text: "A reliable charging experience, with access designed around your schedule.",
      price: "$0.35",
      unit: "/kWh",
      features: [
        "No monthly subscription",
        "Pay for what you use",
        "Access public stations",
      ],
      action: { label: "Explore The Network", href: "#network" },
    },
    {
      id: "premium",
      name: "Premium",
      text: "Priority access and deeper insights for drivers who charge often.",
      price: "$19",
      unit: "/month",
      features: [
        "Exclusive charging benefits",
        "Priority station access",
        "Detailed charging insights",
      ],
      action: { label: "Explore Membership", href: "#stay-connected" },
    },
  ],
} as const;

export const closing = {
  eyebrow: "The future is electric",
  title: ["Ready to Power Your", "Next Journey?"],
  text: "Join the electric revolution with smarter, faster, and more convenient charging solutions. Your next journey starts with a single charge.",
  photoAlt: "A compact grey car charging from a Voltera post beside a hedge",
  primary: { label: "Find Your Charger", href: "#network" },
  secondary: { label: "Get Started Today", href: "#pricing" },
};

export const footer = {
  groups: [
    {
      title: "Explore",
      links: [
        { label: "Our Services", href: "#services" },
        { label: "Charging Network", href: "#network" },
        { label: "Home Charging", href: "#home-charging" },
        { label: "Pricing", href: "#pricing" },
        { label: "Locations", href: "#network-map" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "#about" },
        { label: "Our Story", href: null },
        { label: "Careers", href: null },
        { label: "Sustainability", href: null },
        { label: "Contact", href: null },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", href: null },
        { label: "FAQs", href: null },
        { label: "Support Center", href: null },
        { label: "Privacy Policy", href: null },
        { label: "Terms & Conditions", href: null },
      ],
    },
  ] satisfies { title: string; links: SiteLink[] }[],
  newsletter: {
    title: "Stay Charged. Stay Connected.",
    label: "Email Address",
    submit: "Send my email address",
    missing: "Enter your email address first",
    invalid: "That doesn’t look like an email address, like name@example.com",
    notConnected: "Sign-up isn’t connected yet, so nothing was sent",
  },
  socials: [
    { id: "facebook", label: "Facebook", href: null },
    { id: "instagram", label: "Instagram", href: null },
    { id: "x", label: "X", href: null },
    { id: "youtube", label: "YouTube", href: null },
  ] satisfies (SiteLink & { id: string })[],
  location: "New York, USA",
  copyright: "© 2026 Voltera. All Rights Reserved",
  phone: "+1 (123) 456-7890",
};
