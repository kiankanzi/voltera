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
  status: {
    title: "Charging Status",
    level: "Battery Level",
    state: "Charging",
  },
  /** `at` is the stop's position along the line, from 0 to 1. */
  journey: [
    { label: "Find a Station", at: 0, align: "start" },
    { label: "Choose a Charger", at: 0.2333, align: "start" },
    { label: "Plug In", at: 0.5, align: "center" },
    { label: "Track Charging", at: 0.694, align: "start" },
    { label: "Drive away", at: 1, align: "end" },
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
      text: "More places to plug in where you already stop: at work, at the store and along the highway.",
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
      photoAlt:
        "A white car charging from a Voltera post outside a grey building",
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
      photoAlt:
        "A phone showing a charge at 61 percent in the Voltera app, held next to a white car",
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

/** The app on the phone in "How it works". Example data for one charge. */
export const demo = {
  search: "Find a station",
  station: "Voltera Riverside",
  distance: "4 min away",
  facts: ["6 free", "150 kW", "$0.35/kWh"],
  charging: "Charging",
  level: "Battery level",
  timeLeft: "Time left",
  added: "Added",
  full: "Fully charged",
  total: "$19.11",
  receipt: [
    ["Energy", "54.6 kWh"],
    ["Price", "$0.35/kWh"],
    ["Station", "Voltera Riverside"],
  ],
  actions: {
    find: "Start route",
    charge: "Stop charging",
    pay: "Pay $19.11",
    paid: "Paid",
  },
} as const;

export type StationStatus = "available" | "maintenance" | "offline";

export type Station = {
  city: string;
  region: string;
  lon: number;
  lat: number;
  status: StationStatus;
  /** Chargers nobody is using, out of all chargers. */
  free: number;
  total: number;
  /** The strongest charger, in kW. */
  power: number;
  /** `null` is open around the clock. */
  hours: string | null;
};

/** Placeholder stations. The map places them from their coordinates. */
const stations: Station[] = [
  {
    city: "Seattle",
    region: "WA",
    lon: -122.33,
    lat: 47.61,
    status: "available",
    free: 4,
    total: 6,
    power: 150,
    hours: null,
  },
  {
    city: "San Francisco",
    region: "CA",
    lon: -122.42,
    lat: 37.77,
    status: "available",
    free: 3,
    total: 8,
    power: 150,
    hours: null,
  },
  {
    city: "New York",
    region: "NY",
    lon: -74.01,
    lat: 40.71,
    status: "available",
    free: 2,
    total: 10,
    power: 150,
    hours: null,
  },
  {
    city: "Chicago",
    region: "IL",
    lon: -87.63,
    lat: 41.88,
    status: "maintenance",
    free: 0,
    total: 6,
    power: 150,
    hours: null,
  },
  {
    city: "Houston",
    region: "TX",
    lon: -95.37,
    lat: 29.76,
    status: "offline",
    free: 0,
    total: 4,
    power: 50,
    hours: null,
  },
  {
    city: "Los Angeles",
    region: "CA",
    lon: -118.24,
    lat: 34.05,
    status: "available",
    free: 7,
    total: 12,
    power: 150,
    hours: null,
  },
  {
    city: "Denver",
    region: "CO",
    lon: -104.99,
    lat: 39.74,
    status: "available",
    free: 2,
    total: 4,
    power: 50,
    hours: "6 am to 11 pm",
  },
  {
    city: "Dallas",
    region: "TX",
    lon: -96.8,
    lat: 32.78,
    status: "available",
    free: 5,
    total: 8,
    power: 150,
    hours: null,
  },
  {
    city: "Atlanta",
    region: "GA",
    lon: -84.39,
    lat: 33.75,
    status: "available",
    free: 4,
    total: 6,
    power: 150,
    hours: null,
  },
  {
    city: "Miami",
    region: "FL",
    lon: -80.19,
    lat: 25.76,
    status: "available",
    free: 1,
    total: 4,
    power: 50,
    hours: "7 am to 10 pm",
  },
  {
    city: "Minneapolis",
    region: "MN",
    lon: -93.27,
    lat: 44.98,
    status: "available",
    free: 3,
    total: 4,
    power: 50,
    hours: "6 am to 11 pm",
  },
  {
    city: "Toronto",
    region: "ON",
    lon: -79.38,
    lat: 43.65,
    status: "available",
    free: 6,
    total: 8,
    power: 150,
    hours: null,
  },
];

export const network = {
  eyebrow: "Our network",
  title: ["Power is Always", "Within Reach"],
  filters: [
    { id: "nearby", label: "Nearby stations" },
    { id: "available", label: "Available chargers" },
    { id: "fast", label: "Fast charging" },
    { id: "anytime", label: "Open when you need it" },
  ],
  search: "Search for a city",
  listLabel: "Stations",
  showAll: "Show all",
  nearestFirst: "Nearest first",
  locating: "Asking your browser for your location",
  notLocated:
    "Your browser didn’t share your location. Search for a city instead.",
  noResults: "No station matches that yet.",
  reset: "Start over",
  wholeMap: "Show the whole map",
  mapLabel: "Network Preview",
  mapAlt: "Dark relief map of North America",
  statusLabels: {
    available: "Available",
    maintenance: "Under maintenance",
    offline: "Out of service",
  } satisfies Record<StationStatus, string>,
  details: {
    chargers: "Free chargers",
    power: "Power",
    hours: "Hours",
    price: "Price",
    alwaysOpen: "Open 24 hours",
  },
  price: "$0.35/kWh",
  stations,
  /** Lines on the map, from stop to stop. */
  routes: [
    ["Seattle", "San Francisco", "Los Angeles", "Dallas", "Houston"],
    ["Seattle", "Minneapolis", "Chicago", "Toronto", "New York"],
    ["San Francisco", "Denver", "Chicago"],
    ["Denver", "Dallas", "Atlanta"],
    ["New York", "Atlanta", "Miami"],
  ],
} as const;

export const pricing = {
  /** Per kWh, in dollars. The calculator uses it too. */
  rate: 0.35,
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

export const calculator = {
  battery: { label: "Battery size", unit: "kWh", options: [40, 60, 80, 100] },
  charger: {
    label: "Charger",
    options: [
      { label: "Public", kw: 50 },
      { label: "Fast", kw: 150 },
    ],
  },
  from: "Battery now",
  to: "Charge to",
  cost: "Cost",
  energy: "Energy",
  time: "Time",
  note: "An estimate. Charging slows down above 80%, and every car is different.",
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
        { label: "Locations", href: "#network" },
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
  credit: "Designed and Developed by Ravand",
};
