import type { Plug } from "@/content/stations/types";
import type { Status } from "@/lib/stations";

/**
 * What every language has to say. `fa.ts` and `en.ts` each fill in all of it.
 *
 * `{}` in a text is where a number or a name goes, in the order of the comment
 * next to it. Numbers about the stations are never written into a text: they
 * are counted in `content/stations`.
 */

export type Locale = "fa" | "en";

export type Link = { label: string; href: string };

/** The texts for one and for any other number. */
export type Counted = { one: string; other: string };

type Lines = [first: string, second: string];
type Point = { title: string; text: string };

export type Content = {
  locale: Locale;
  dir: "rtl" | "ltr";

  /** `description`: stations, towns */
  site: { name: string; title: string; description: string };

  /** The same page in the other language. */
  otherLanguage: OtherLanguage;

  units: {
    kw: string;
    /** In its place where no source gives the power. */
    kwUnknown: string;
    kwh: string;
    km: string;
    metres: string;
    minutes: string;
    hours: string;
    hoursAndMinutes: string;
    percent: string;
  };

  /** Between the name of a photographer and the licence of the photo. */
  photoBy: string;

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
    /** stations, towns */
    text: string;
    action: Link;
    trip: Link;
    /** The dial shows a trip with one of the cars: its name */
    status: {
      title: string;
      level: string;
      charging: string;
      onTheWay: string;
    };
    /** The start, two stations on the way and the end. */
    journey: [string, string, string, string];
  };

  about: {
    eyebrow: string;
    title: Lines;
    text: string;
    action: Link;
    points: {
      /** `title`: stations, towns */
      stations: Point;
      /** `text`: confirmed stations */
      certainty: Point;
      networks: Point;
      plugs: Point;
    };
  };

  services: {
    eyebrow: string;
    title: string;
    /** `text` of the fast ones: stations, power of the strongest */
    items: {
      id: ServiceId;
      title: string;
      tag: string;
      text: string;
      action: Link;
    }[];
  };

  trips: {
    eyebrow: string;
    /** The place to choose the destination, the place to choose the car */
    title: Lines;
    destination: string;
    car: string;
    /** Where every trip starts: the place and its city. */
    start: string;
    from: string;
    /** battery level on arrival */
    direct: string;
    /** stops, time, battery level on arrival */
    withStops: string;
    stops: Counted;
    /** name of the car */
    impossible: string;
    /** start and end of the gap, its length */
    gap: string;
    /** how far before the end of the gap */
    runsOut: string;
    nearlyEmpty: string;
    /** length of the gap, on the chart */
    noStation: string;
    /** the road, its length, height of the highest point */
    road: string;
    chart: string;
    /** battery level on arrival and on leaving */
    fromTo: string;
    /** the same, and the time that it takes */
    stop: string;
    atKm: string;
    skipped: string;
    reported: string;
    /** the power that the time is worked out for */
    assumed: string;
    note: string;
  };

  how: {
    eyebrow: string;
    title: string;
    steps: Record<"find" | "charge" | "pay", Point>;
  };

  /** The app on the phone in "How it works". */
  demo: {
    clock: string;
    search: string;
    /** distance from the example's start */
    distance: string;
    charging: string;
    level: string;
    timeLeft: string;
    added: string;
    done: string;
    receipt: { time: string; charger: string; station: string; car: string };
    example: string;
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
    /** Under the search, about all of them: stations, towns */
    inTheCountry: string;
    /** stations, power */
    ofAtLeast: string;
    /** stations, plug */
    withPlug: string;
    showAll: string;
    nearestFirst: string;
    farAway: string;
    locating: string;
    notLocated: string;
    noResults: string;
    reset: string;
    regions: string;

    map: {
      label: string;
      alt: string;
      cityAlt: string;
      regionAlt: string;
      backToCountry: string;
      stationOnMap: string;
      you: string;
    };

    plugs: Record<Plug, string>;
    status: Record<Status, { name: string; meaning: string }>;
    /** power, next to the mark of the fast stations */
    orMore: string;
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
      status: string;
      checked: string;
      sources: string;
      approximate: string;
      /** name of the map */
      directionsWith: string;
      maps: { google: string; balad: string };
      newTab: string;
    };

    note: string;
  };

  plans: {
    eyebrow: string;
    title: Lines;
    flexible: { name: string; text: string; features: string[]; action: Link };
    support: {
      title: string;
      /** `text`: stations of MAPNA */
      payment: { title: string; text: string; others: string; action: Link };
      road: { title: string; numbers: { number: string; label: string }[] };
    };
  };

  calculator: {
    car: string;
    /** its size */
    battery: string;
    /** as its maker states it */
    range: string;
    charger: string;
    chargers: { label: string; kw: number }[];
    from: string;
    to: string;
    time: string;
    energy: string;
    reach: string;
    /** a distance */
    about: string;
    note: string;
  };

  closing: {
    /** kilometres */
    eyebrow: string;
    title: Lines;
    /** name of the car, stops */
    text: string;
    primary: Link;
    secondary: Link;
  };

  footer: {
    stations: string;
    trips: string;
    /** name of the destination */
    tripTo: string;
    help: { title: string; links: Link[] };
    updates: {
      title: string;
      label: string;
      placeholder: string;
      submit: string;
      missing: string;
      invalid: string;
      notConnected: string;
    };
    /** Without an address (`null`) the icon is no link yet. */
    socials: { id: SocialId; label: string; href: string | null }[];
    location: string;
    copyright: string;
    phone: string;
    example: string;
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
export type SocialId = "instagram" | "telegram" | "aparat" | "linkedin";
