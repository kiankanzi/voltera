import type { Plug } from "@/content/stations/types";

/**
 * What every language has to say. `fa.ts` and `en.ts` each fill in all of it.
 *
 * `{}` in a text is where a number or a name goes. A link with `href: null` has
 * no page yet and renders as plain text.
 */

export type Locale = "fa" | "en";

type Link = { label: string; href: string };
export type SiteLink = { label: string; href: string | null };

/** The texts for one and for any other number. */
export type Counted = { one: string; other: string };

type Lines = [first: string, second: string];

export type Content = {
  locale: Locale;
  dir: "rtl" | "ltr";

  site: { name: string; title: string; description: string };

  /** The same page in the other language. */
  otherLanguage: OtherLanguage;

  units: {
    kw: string;
    kwh: string;
    km: string;
    minutes: string;
    hoursAndMinutes: string;
    percent: string;
    /** An amount in the currency of the prices. */
    money: string;
  };

  header: {
    skip: string;
    home: string;
    navigation: string;
    menu: string;
    openMenu: string;
    closeMenu: string;
    links: Link[];
    action: Link;
  };

  hero: {
    title: Lines;
    text: string;
    action: Link;
    photoAlt: string;
    status: { title: string; level: string; state: string };
    /** The five stops of a trip, in order. */
    journey: [string, string, string, string, string];
  };

  about: {
    eyebrow: string;
    title: Lines;
    text: string;
    action: Link;
    caption: string;
    photoAlt: string;
    points: { title: string; text: string }[];
  };

  services: {
    eyebrow: string;
    title: string;
    /** `more` is what the link shows, `moreAbout` what it adds when read out. */
    more: string;
    moreAbout: string;
    items: {
      id: ServiceId;
      title: string;
      tag: string;
      text: string;
      href: string;
      photoAlt: string;
    }[];
  };

  why: {
    eyebrow: string;
    title: Lines;
    text: string;
    photoAlt: string;
    reasons: { id: ReasonId; title: string; text: string }[];
  };

  how: {
    eyebrow: string;
    title: string;
    steps: Record<
      "find" | "charge" | "pay",
      { title: string; text: string; photoAlt: string }
    >;
  };

  /** The app on the phone in "How it works". Example data for one charge. */
  demo: {
    clock: string;
    search: string;
    station: string;
    distance: string;
    facts: [string, string, string];
    charging: string;
    level: string;
    timeLeft: string;
    added: string;
    full: string;
    total: string;
    receipt: [label: string, value: string][];
    actions: { find: string; charge: string; pay: string; paid: string };
  };

  /** The stations themselves are in `content/stations`. */
  network: {
    eyebrow: string;
    title: Lines;
    search: string;
    clearSearch: string;
    filters: string;
    nearby: string;
    fast: string;

    stations: Counted;
    fastStations: Counted;
    /** Under the search, about all of them. */
    inFiveCities: string;
    ofAtLeast: string;
    showAll: string;
    nearestFirst: string;
    farAway: string;
    locating: string;
    notLocated: string;
    noResults: string;
    reset: string;

    map: {
      label: string;
      alt: string;
      cityAlt: string;
      backToCountry: string;
      stationOnMap: string;
      you: string;
    };

    plugs: Record<Plug, string>;
    details: {
      plugs: string;
      plugCount: Counted;
      plugsUnknown: string;
      operator: string;
      operatorUnknown: string;
      hours: string;
      allDay: string;
      fromTo: string;
      access: string;
      customers: string;
      privateCars: string;
      approximate: string;
      directions: string;
      newTab: string;
    };

    note: string;
  };

  pricing: {
    eyebrow: string;
    title: Lines;
    /** Per kWh, in the currency of `units.money`. Used by the calculator. */
    rate: number;
    flexible: Plan;
    premium: Plan;
  };

  calculator: {
    battery: string;
    charger: string;
    chargers: { label: string; kw: number }[];
    from: string;
    to: string;
    cost: string;
    energy: string;
    time: string;
    note: string;
  };

  closing: {
    eyebrow: string;
    title: Lines;
    text: string;
    photoAlt: string;
    primary: Link;
    secondary: Link;
  };

  footer: {
    groups: { title: string; links: SiteLink[] }[];
    newsletter: {
      title: string;
      label: string;
      submit: string;
      missing: string;
      invalid: string;
      notConnected: string;
    };
    socials: (SiteLink & { id: SocialId })[];
    location: string;
    copyright: string;
    phone: Link;
  };

  notFound: { title: string; text: string; action: string };
};

export type OtherLanguage = {
  locale: Locale;
  label: string;
  short: string;
  href: "/" | "/en";
};

export type ServiceId = "fast" | "home" | "public" | "app";
export type ReasonId = "time" | "smart" | "dependable" | "footprint";
export type SocialId = "facebook" | "instagram" | "x" | "youtube";

export type Plan = {
  name: string;
  text: string;
  price: string;
  unit: string;
  features: string[];
  action: Link;
};
