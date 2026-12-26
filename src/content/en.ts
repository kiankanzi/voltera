import type { Content } from "@/content/types";

export const en: Content = {
  locale: "en",
  dir: "ltr",

  site: {
    name: "Voltera",
    title: "Voltera: Charge Smarter. Drive Further.",
    description:
      "Seamless electric vehicle charging, made for real life. Find your next stop and get more from every journey.",
  },

  otherLanguage: { locale: "fa", label: "فارسی", short: "فا", href: "/" },

  units: {
    kw: "{} kW",
    kwh: "{} kWh",
    km: "{} km",
    minutes: "{} min",
    hoursAndMinutes: "{} h {} min",
    percent: "{}%",
    money: "${}",
  },

  header: {
    skip: "Skip to content",
    home: "Voltera, back to top",
    navigation: "Main",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    links: [
      { label: "Home", href: "#top" },
      { label: "About", href: "#about" },
      { label: "Solutions", href: "#services" },
      { label: "Our Network", href: "#network" },
      { label: "Pricing", href: "#pricing" },
    ],
    action: { label: "Find a Charger", href: "#network" },
  },

  hero: {
    title: ["Charge Smarter.", "Drive Further."],
    text: "Seamless electric vehicle charging, made for real life. Find your next stop and get more from every journey.",
    action: { label: "Find a Charging Station", href: "#network" },
    photoAlt:
      "A white electric car plugged in to a Voltera charger beside a dark glass building",
    status: {
      title: "Charging Status",
      level: "Battery Level",
      state: "Charging",
    },
    journey: [
      "Find a Station",
      "Choose a Charger",
      "Plug In",
      "Track Charging",
      "Drive away",
    ],
  },

  about: {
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
  },

  services: {
    eyebrow: "Our services",
    title: "Everything You Need for a Smarter Electric Charging Experience.",
    more: "Learn More",
    moreAbout: "about {}",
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
  },

  why: {
    eyebrow: "Why choose us",
    title: ["Better Charging.", "Better Driving."],
    text: "Discover a smarter way to power your vehicle with advanced technology, dependable performance, and effortless convenience.",
    photoAlt:
      "A charging plug in the side of a car, next to four charge lights",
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
  },

  how: {
    eyebrow: "How it works",
    title: "Three Steps to a Smarter Journey.",
    steps: {
      find: {
        title: "Find Your Station",
        text: "Locate the nearest available charging station using our smart mobile app.",
        photoAlt: "A person smiling at their phone",
      },
      charge: {
        title: "Plug In & Charge",
        text: "Connect your vehicle and start charging with a simple tap.",
        photoAlt: "A charging plug glowing blue in a car’s charging port",
      },
      pay: {
        title: "Pay & Drive Away",
        text: "Complete your payment and enjoy a fully powered journey.",
        photoAlt: "A person driving through a city at dusk",
      },
    },
  },

  demo: {
    clock: "9:41",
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
  },

  network: {
    eyebrow: "Our network",
    title: ["Power is Always", "Within Reach"],
    search: "Search a street or station",
    clearSearch: "Clear the search",
    filters: "Filters",
    nearby: "Nearby stations",
    fast: "Fast charging",

    stations: { one: "{} station", other: "{} stations" },
    fastStations: { one: "{} fast station", other: "{} fast stations" },
    inFiveCities: "{} in Iran’s five largest cities",
    ofAtLeast: "{} with {} or more",
    showAll: "Show all {}",
    nearestFirst: "Nearest first",
    farAway: "The nearest station is {} away from you.",
    locating: "Asking your browser for your location",
    notLocated:
      "Your browser didn’t share your location. Search for a street or a neighbourhood instead.",
    noResults: "No station matches that.",
    reset: "Start over",

    map: {
      label: "Network Preview",
      alt: "Map of Iran at night, with lit highways between its five largest cities",
      cityAlt: "Street map of {} at night",
      backToCountry: "Map of Iran",
      stationOnMap: "{} on the map",
      you: "You are here",
    },

    plugs: {
      "gbt-dc": "GB/T DC",
      ccs2: "CCS2",
      dc: "DC fast charger",
      chademo: "CHAdeMO",
      type2: "Type 2",
      "gbt-ac": "GB/T AC",
    },
    details: {
      plugs: "Chargers",
      plugCount: { one: "{} plug", other: "{} plugs" },
      plugsUnknown: "Kind and power not published",
      operator: "Run by",
      operatorUnknown: "Not published",
      hours: "Hours",
      allDay: "Open 24 hours",
      fromTo: "{}:00 to {}:00",
      access: "Access",
      customers: "Guests and customers only",
      privateCars: "Private cars only",
      approximate: "Its place on the map is approximate.",
      directions: "Directions",
      newTab: "opens in a new tab",
    },

    note: "These stations are run by other networks. Check their status in the network’s own app before you go.",
  },

  pricing: {
    eyebrow: "Flexible charging",
    title: ["Simple Pricing. Flexible", "Charging for Every Driver."],
    rate: 0.35,
    flexible: {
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
    premium: {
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
  },

  calculator: {
    battery: "Battery size, kWh",
    charger: "Charger",
    chargers: [
      { label: "Public", kw: 50 },
      { label: "Fast", kw: 150 },
    ],
    from: "Battery now",
    to: "Charge to",
    cost: "Cost",
    energy: "Energy",
    time: "Time",
    note: "An estimate. Charging slows down above 80%, and every car is different.",
  },

  closing: {
    eyebrow: "The future is electric",
    title: ["Ready to Power Your", "Next Journey?"],
    text: "Join the electric revolution with smarter, faster, and more convenient charging solutions. Your next journey starts with a single charge.",
    photoAlt: "A compact grey car charging from a Voltera post beside a hedge",
    primary: { label: "Find Your Charger", href: "#network" },
    secondary: { label: "Get Started Today", href: "#pricing" },
  },

  footer: {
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
    ],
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
    ],
    location: "New York, USA",
    copyright: "© 2026 Voltera. All Rights Reserved",
    phone: { label: "+1 (123) 456-7890", href: "tel:+11234567890" },
  },

  notFound: {
    title: "This page isn’t here",
    text: "The address may have changed, or it never existed.",
    action: "Go to the home page",
  },
};
