import type { Content } from "@/content/types";

export const en: Content = {
  locale: "en",
  dir: "ltr",

  site: {
    name: "Voltera",
    title: "Voltera: EV charging stations across Iran",
    description:
      "{} electric car charging stations in {} Iranian cities and along the freeways, with address, power and plugs. Plan trips between cities with the charging stops you need.",
  },

  otherLanguage: { locale: "fa", label: "فارسی", short: "فا", href: "/" },

  units: {
    kw: "{}\u00a0kW",
    kwUnknown: "Power not published",
    kwh: "{}\u00a0kWh",
    km: "{}\u00a0km",
    metres: "{}\u00a0m",
    minutes: "{}\u00a0min",
    hours: "{}\u00a0h",
    hoursAndMinutes: "{}\u00a0h {}\u00a0min",
    percent: "{}%",
  },

  photoBy: "Photo: {}, {}",

  header: {
    skip: "Skip to content",
    home: "Voltera, back to top",
    navigation: "Main",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    links: [
      { label: "About", href: "#about" },
      { label: "Solutions", href: "#services" },
      { label: "Road Trips", href: "#trips" },
      { label: "Our Network", href: "#network" },
      { label: "Paying & Help", href: "#plans" },
    ],
    action: { label: "Find a Charger", href: "#network" },
  },

  hero: {
    title: ["Charge Smarter.", "Drive Further."],
    text: "{} charging stations in {} Iranian cities and along the freeways, on one map. Know where you will charge, and how much you will have left, before you set off.",
    action: { label: "Find a Charging Station", href: "#network" },
    trip: { label: "Plan a Trip", href: "#trips" },
    status: {
      title: "{} trip",
      level: "Battery level",
      charging: "Charging",
      onTheWay: "On the way",
    },
    journey: ["Milad Tower, Tehran", "Mahtab", "Maral Setareh Qom", "Isfahan"],
  },

  about: {
    eyebrow: "Who we are",
    title: ["Iran’s Charging Stations,", "Side by Side."],
    text: "Charging stations in Iran are spread over several networks. Voltera puts them side by side, with their power, their plugs and the date of the last check, so you know where you can charge before you set off.",
    action: { label: "See the Station Map", href: "#network" },
    points: {
      stations: {
        title: "{} stations in {} cities",
        text: "From Tehran and Mashhad to Kish, Zahedan and Bukan, and along the freeways from Tehran to Qom, Qom to Kashan and Zanjan to Tabriz.",
      },
      certainty: {
        title: "You know how certain each one is",
        text: "{} stations are listed by at least two sources, with no fault reported. The others are marked “Reported”, so nothing catches you out.",
      },
      networks: {
        title: "One search for every network",
        text: "See the stations of MAPNA, Tesla Charge, XV Go and the municipalities together, not in one app each.",
      },
      plugs: {
        title: "The right plug for your car",
        text: "See before you go whether a station has GB/T, CCS2 or Type 2. Some cars have another socket and need an adapter.",
      },
    },
  },

  services: {
    eyebrow: "Our services",
    title: "Charging at Home, in Town and on the Road.",
    items: [
      {
        id: "fast",
        title: "Fast Charging",
        tag: "50 kW and more",
        text: "{} stations in Iran have a fast charger, the strongest {}. Most electric cars sold in Iran reach 80% there in half an hour to an hour.",
        action: { label: "See the Stations", href: "#network" },
      },
      {
        id: "home",
        title: "Home Charging",
        tag: "Overnight",
        text: "A Luna GRE fills up in about 8 hours on a home charger. Plug in at night, set off in the morning.",
        action: { label: "Work Out the Time", href: "#plans" },
      },
      {
        id: "public",
        title: "Public Charging",
        tag: "On the way",
        text: "In city car parks, shopping centres, hotels and motorway services, each with its full address.",
        action: { label: "Find a Station", href: "#network" },
      },
      {
        id: "app",
        title: "Charging App",
        tag: "All in one place",
        text: "See the route, the charging stops and your battery level on arrival on your phone before you set off.",
        action: { label: "See How It Works", href: "#how-it-works" },
      },
    ],
  },

  trips: {
    eyebrow: "Road trips",
    title: ["Tehran to {}", "in the {}"],
    destination: "Destination",
    car: "Car",
    start: "Milad Tower",
    from: "Tehran",
    direct:
      "You get there without a charging stop, with about {} left in the battery.",
    withStops:
      "You get there with {} and about {} of charging, with about {} left in the battery.",
    stops: { one: "one stop", other: "{} stops" },
    impossible: "Not in the {} yet.",
    gap: "Between {} and {} we know of no working fast charger, and that is {}.",
    runsOut: "The battery would run out about {} before the end.",
    nearlyEmpty: "The battery would be nearly empty at the end.",
    noStation: "{} without a working fast charger",
    road: "{}, {}. Highest point about {} above the sea.",
    chart:
      "Height of the road from Tehran to {}, with the charging stations on the way",
    fromTo: "{} to {}",
    stop: "{} to {}, {}",
    atKm: "km {}",
    skipped: "Other stations on this road",
    reported: "Only one source lists this station",
    assumed: "Its power is not published, so the time is worked out for {}",
    note: "Our estimate, at motorway speed and with a full battery at the start. Speed, wind, heat and load change it.",
  },

  how: {
    eyebrow: "How it works",
    title: "Three Steps to a Smarter Journey.",
    steps: {
      find: {
        title: "Find Your Station",
        text: "Type a city or a street and see the power, plugs and status of each station.",
      },
      charge: {
        title: "Plug In & Charge",
        text: "Connect the cable. At MAPNA stations you start by scanning a QR code in the Sharinet app.",
      },
      pay: {
        title: "Pay & Drive Away",
        text: "Pay in the app of the station’s network and carry on with your journey.",
      },
    },
  },

  demo: {
    clock: "9:41",
    search: "City, street or station",
    distance: "{} from Vanak Square",
    charging: "Charging",
    level: "Battery level",
    timeLeft: "Time left",
    added: "Added",
    done: "Charging finished",
    receipt: {
      time: "Time",
      charger: "Charger",
      station: "Station",
      car: "Car",
    },
    example: "Example",
    actions: {
      find: "Start route",
      charge: "Stop charging",
      pay: "Pay now",
      paid: "Paid",
    },
  },

  network: {
    eyebrow: "Our network",
    title: ["Power is Always", "Within Reach"],
    search: "Search a city, street or station",
    clearSearch: "Clear the search",
    filters: "Filters",
    nearby: "Near me",
    fast: "Fast charging",

    stations: { one: "{} station", other: "{} stations" },
    fastStations: { one: "{} fast station", other: "{} fast stations" },
    inTheCountry: "{} in {} Iranian cities and along the freeways",
    ofAtLeast: "{} with {} or more",
    withPlug: "{} with a {} plug",
    showAll: "Show all {}",
    nearestFirst: "Nearest first",
    farAway: "The nearest station is {} away from you.",
    locating: "Asking your browser for your location",
    notLocated:
      "Your browser didn’t share your location. Search for a city, a street or a neighbourhood instead.",
    noResults: "No station matches that.",
    reset: "Start over",
    regions: "Other cities and roads",

    map: {
      label: "Network Preview",
      alt: "Map of Iran at night, with lit freeways and a light for each city that has charging stations",
      cityAlt: "Street map of {} at night",
      regionAlt: "Road map of {} at night",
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
    status: {
      confirmed: {
        name: "Confirmed",
        meaning: "At least two sources list it.",
      },
      reported: {
        name: "Reported",
        meaning: "Only one source lists it. Make sure before you go.",
      },
      partly: {
        name: "Partly working",
        meaning: "Some of its chargers are reported not to work.",
      },
      fault: {
        name: "Fault reported",
        meaning: "Its charger is reported to be broken.",
      },
      planned: {
        name: "Not open yet",
        meaning: "It has only been announced.",
      },
      closed: {
        name: "Out of service",
        meaning: "It no longer works.",
      },
    },
    orMore: "{} or more",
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
      status: "Status",
      checked: "Last checked: {}",
      sources: "Sources",
      approximate: "Its place on the map is approximate.",
      directionsWith: "Open in {}",
      maps: { google: "Google Maps", balad: "Balad" },
      newTab: "opens in a new tab",
    },

    note: "These stations are run by other networks. Check their status in the network’s own app before you go.",
  },

  plans: {
    eyebrow: "Charging and paying",
    title: ["Flexible Charging", "for Every Driver."],
    flexible: {
      name: "Flexible",
      text: "Choose your car and see how long each stop takes.",
      features: [
        "No monthly subscription",
        "Pay for what you use",
        "Access public stations",
      ],
      action: { label: "Explore The Network", href: "#network" },
    },
    support: {
      title: "Paying and Help",
      payment: {
        title: "Paying with Sharinet",
        text: "At {} MAPNA stations you use the Sharinet app: buy credit, reserve a charger and start charging with its QR code.",
        others:
          "Other networks have their own way to pay, so ask before you go.",
        action: {
          label: "Sharinet on Cafe Bazaar",
          href: "https://cafebazaar.ir/app/com.emapna.chargerApplication",
        },
      },
      road: {
        title: "Numbers for the road",
        numbers: [
          { number: "141", label: "Road conditions" },
          { number: "110", label: "Police" },
          { number: "115", label: "Ambulance" },
          { number: "112", label: "Red Crescent rescue" },
          { number: "125", label: "Fire brigade" },
        ],
      },
    },
  },

  calculator: {
    car: "Car",
    battery: "{} battery",
    range: "stated range {}",
    charger: "Charger",
    chargers: [
      { label: "Home", kw: 7 },
      { label: "Public", kw: 30 },
      { label: "Fast", kw: 60 },
      { label: "High power", kw: 120 },
    ],
    from: "Battery now",
    to: "Charge to",
    time: "Time",
    energy: "Energy",
    reach: "Enough on the motorway for",
    about: "about {}",
    note: "An estimate. Fast charging slows down above 80%, and every car is different.",
  },

  closing: {
    eyebrow: "{} from Tehran",
    title: ["Ready to Power Your", "Next Journey?"],
    text: "In an {}, {} is enough to get from Milad Tower to Khaju Bridge. Now try your own car and destination.",
    primary: { label: "Find Your Charger", href: "#network" },
    secondary: { label: "Plan a Trip", href: "#trips" },
  },

  footer: {
    stations: "Stations",
    trips: "Trips",
    tripTo: "Tehran to {}",
    help: {
      title: "Help",
      links: [
        { label: "How charging works", href: "#how-it-works" },
        { label: "Charging at home", href: "#home-charging" },
        { label: "Work out the time", href: "#plans" },
        { label: "Paying with Sharinet", href: "#payment" },
        { label: "Numbers for the road", href: "#road-numbers" },
        { label: "About Voltera", href: "#about" },
      ],
    },
    updates: {
      title: "Stay Charged. Stay Connected.",
      label: "Mobile number, for news of new stations",
      placeholder: "0912 000 0000",
      submit: "Send my mobile number",
      missing: "Enter your mobile number first",
      invalid: "Iranian mobile numbers start with 09 and have 11 digits",
      notConnected: "Sign-up isn’t connected yet, so nothing was sent",
    },
    socials: [
      { id: "instagram", label: "Instagram", href: null },
      { id: "telegram", label: "Telegram", href: null },
      { id: "aparat", label: "Aparat", href: null },
      { id: "linkedin", label: "LinkedIn", href: null },
    ],
    location: "Tehran, Iran",
    copyright: "© 2026 Voltera. All Rights Reserved",
    phone: "+98 21 0000 0000",
    example: "sample number",
  },

  notFound: {
    title: "This page isn’t here",
    text: "The address may have changed, or it never existed.",
    action: "Go to the home page",
  },
};
