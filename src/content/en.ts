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

  photoBy: "Photo: {}",
  photoEdited: "edited",

  header: {
    skip: "Skip to main content",
    home: "Voltera, back to the top of the page",
    navigation: "Sections of the page",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    links: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Road trips", href: "#trips", menu: "trips" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Charging network", href: "#network", menu: "stations" },
    ],
    more: "{} menu",
    action: { label: "Find a station", href: "#network" },
  },

  hero: {
    title: "Explore Iran by Electric Car",
    text: "Charge smarter. Drive further. {} charging stations in {} Iranian cities and along the freeways, on one map.",
  },

  journey: {
    label: "Your trip from Tehran",
    destination: "Destination",
    car: "Your car",
    battery: "{} battery",
    distance: "Distance",
    charging: "Charging on the way",
    arrival: "Battery on arrival",
    plan: "See the trip",
    directions: "Route in Google Maps",
    share: "Share this trip",
    shared: "Link to the trip copied",
    notShared: "Link to this trip: {}",
  },

  search: {
    label: "Search for a charging station",
    placeholder: "City, street or station",
    submit: "Search",
    none: "No station found by that name. Try another city or street.",
    all: "See all results on the map",
    cities: "Cities",
  },

  about: {
    eyebrow: "About Voltera",
    title: ["Where Are Iran’s", "Charging Stations?"],
    text: "Voltera brings {} stations from MAPNA, Tesla Charge, XV Go, the municipalities and others together, in {} cities and along the freeways, so you know where you can charge before you set off.",
    sizeBy: "Size the pictures by the number of",
    lenses: {
      all: "All",
      fast: "Fast",
      confirmed: "Confirmed",
      mapna: "MAPNA",
      tesla: "Tesla Charge",
    },
    readings: {
      all: "{} of the {} stations are in {} and {}.",
      sizes: "The more stations, the larger the picture:",
      fast: "{} stations have a charger of {} or more, and {} of them reach {}.",
      confirmed:
        "At least two sources list {} of the stations, and none of them reports a fault there.",
      onlyIn: "All {} {} stations are in {}.",
      everywhere:
        "{} has stations in all {} areas, more in {} than anywhere else: {}.",
      mostIn: "{} of the {} {} stations are in {}.",
    },
    none: "None",
    noneHere: "{}: no station in {}.",
    fast: "{} fast",
    upTo: ", up to {}",
    confirmed: "{}\u00a0confirmed",
    gbt: "GB/T plug at {}",
    ccs2: "CCS2 at {}",
    otherNetworks: "Network not published",
    ofAll: { one: "of {} station", other: "of {} stations" },
    and: "and {}",
    moreTowns: "and {} more cities",
    moreStations: "and {} more stations",
    onMap: "See all {} on the map",
    all: "All stations on the map",
  },

  services: {
    eyebrow: "Services",
    title: ["At Home, in Town", "and on the Road"],
    facts: {
      night: "of the {} battery in an 8-hour night",
      nightKm: "of freeway driving from that one night",
      fast: "from {} to {} on {}",
      towns: "in {} cities and along the freeways",
      confirmed: "listed by at least two sources",
      reachable: "of {} within reach in the {}",
      destinations: {
        one: "{}\u00a0destination",
        other: "{}\u00a0destinations",
      },
      farthest: "to {}, the farthest of them",
    },
    estimate: "Our estimate. Temperature, speed and the car itself change it.",
    items: [
      {
        id: "home",
        title: "Home Charging",
        tag: "Overnight",
        text: "Plug in at night, set off in the morning. A 7\u00a0kW home charger puts about 45\u00a0kWh into the battery overnight.",
        action: { label: "Plan a trip on a full battery", href: "#trips" },
      },
      {
        id: "fast",
        title: "Fast Charging",
        tag: "50 kW and more",
        text: "{} stations on our list have a fast charger. Charging slows down above 80%, so on a trip it is usually better to drive on from there.",
        action: { label: "See the stations", href: "#network" },
      },
      {
        id: "public",
        title: "Public Charging",
        tag: "On the way",
        text: "In city car parks, shopping centres, hotels and freeway service areas, each with its full address.",
        action: { label: "Find a station", href: "#network" },
      },
      {
        id: "app",
        title: "Map and Trip Planner",
        tag: "Nothing to install",
        text: "See the route, the charging stops and your battery level on arrival before you set off, right here on this page.",
        action: { label: "Plan a trip", href: "#trips" },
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
      "You get there without a charging stop. About {} is left in the battery.",
    withStops:
      "You get there with {} and about {} of charging. About {} is left in the battery.",
    stops: { one: "one stop", other: "{} stops" },
    reserve: "That leaves almost no reserve, so drive slower than usual.",
    impossible: "Not in the {} yet.",
    gap: "No working DC charger is listed between {} and {}, a stretch of {}.",
    runsOut: "The battery would run out about {} before the end.",
    nearlyEmpty: "The battery would be nearly empty at the end.",
    notYet: "Not yet",
    withOther: "Try the {}",
    noStation: "{} without a working DC charger",
    above: "Above sea level",
    none: "No stops",
    chart:
      "Height of the road from Tehran to {}, with the charging stations on the way",
    stop: "{} to {} in {}",
    full: "Full battery at the start",
    onMap: "On the map",
    highest: "Highest point",
    stretch: "Without a DC charger",
    atKm: "km {}",
    skipped: "Other stations on this road",
    reported: "Only one source lists this station",
    assumed: "Its power is not published, so the time is worked out for {}",
    note: "Our estimate for freeway speed and a full battery at the start. Speed, wind, heat and load all change it. Check that the plug fits your car before you go.",
  },

  how: {
    eyebrow: "How it works",
    title: "Three Steps to a Smarter Journey",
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
        text: "At MAPNA stations you pay with credit in the Sharinet app. Other networks have their own way to pay.",
      },
    },
    socket: {
      question: "Which socket does your car have?",
      about: {
        gbt: "The Chinese standard, for fast charging. These cars have a second socket for slow charging.",
        ccs2: "The European standard. The upper part is for slow charging, the two large pins below it for fast charging.",
        type2:
          "The European standard for slow charging. It is the upper part of CCS2.",
      },
      alt: "The {} socket of a car, seen from the front",
      power: "The green pins carry the power.",
    },
    app: {
      label: "Sharinet on Cafe Bazaar",
      href: "https://cafebazaar.ir/app/com.emapna.chargerApplication",
    },
    open: "Stations in {} on the map",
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

  closing: {
    eyebrow: "{} from Tehran",
    title: ["Ready to Power Your", "Next Journey?"],
    text: "In the {}, you get from Milad Tower to {} with {} for charging.",
    direct:
      "In the {}, you get from Milad Tower to {} without a charging stop.",
    notYet:
      "For the {}, the road from Milad Tower to {} does not have enough chargers yet.",
    primary: { label: "Plan a trip", href: "#trips" },
    secondary: { label: "Find a station", href: "#network" },
  },

  footer: {
    line: "Iran’s charging stations, on one map",
    nearby: "Find the station nearest to me",
    stations: "Stations",
    trips: "Trips from Tehran",
    help: {
      title: "Help",
      links: [
        { label: "How charging works", href: "#how-it-works" },
        { label: "Charging at home", href: "#home-charging" },
        { label: "Fast charging", href: "#fast-charging" },
        { label: "Plan a trip", href: "#trips" },
        { label: "About Voltera", href: "#about" },
      ],
    },
    contact: "Contact",
    updates: {
      title: "Stay Charged. Stay Connected.",
      label: "Mobile number, for news of new stations",
      placeholder: "0912 000 0000",
      submit: "Send my mobile number",
      missing: "Enter your mobile number first",
      invalid: "Iranian mobile numbers start with 09 and have 11 digits",
      notConnected: "Sign-up isn’t connected yet, so nothing was sent",
    },
    location: "Tehran, Iran",
    copyright: "© 2026 Voltera. All rights reserved",
  },

  notFound: {
    title: "This page isn’t here",
    text: "The address may have changed, or it never existed.",
    action: "Go to the home page",
  },
};
