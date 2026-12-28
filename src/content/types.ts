import type { Plug } from "@/content/stations/types";
import type { LensId } from "@/lib/lenses";
import type { SocketId, Status } from "@/lib/stations";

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

  /** the photographer */
  photoBy: string;
  /** Said of a photo whose licence asks for it. */
  photoEdited: string;

  header: {
    skip: string;
    home: string;
    navigation: string;
    menu: string;
    openMenu: string;
    closeMenu: string;
    /** `menu`: what the item opens besides its section. */
    links: (Link & { menu?: MenuId })[];
    /** label of the item */
    more: string;
    action: Link;
  };

  hero: {
    title: string;
    /** stations, towns */
    text: string;
  };

  /** The trip and the car that every section speaks of. */
  journey: {
    label: string;
    destination: string;
    car: string;
    /** size of the battery, in the list of the cars */
    battery: string;
    distance: string;
    charging: string;
    /** In the place of a time. */
    arrival: string;
    /** The link to its trip. */
    plan: string;
    directions: string;
    share: string;
    shared: string;
    /** the address, which somebody has to copy by hand */
    notShared: string;
  };

  /** The search on the first screen. */
  search: {
    label: string;
    placeholder: string;
    submit: string;
    none: string;
    all: string;
    cities: string;
  };

  about: {
    eyebrow: string;
    title: Lines;
    /** stations, towns */
    text: string;
    /** What the switches do; each is one of the lenses. */
    sizeBy: string;
    lenses: Record<LensId, string>;
    /** What the pictures say, in one sentence for each lens. */
    readings: {
      /** stations of the first two areas, all, their names */
      all: string;
      /** Before it, as long as no picture is open. */
      sizes: string;
      /** stations, power that counts as fast, the strongest, their power */
      fast: string;
      /** stations */
      confirmed: string;
      /** For a network: stations, network, area */
      onlyIn: string;
      /** For a network: network, areas, area with the most, its stations */
      everywhere: string;
      /** For a network: stations of the area with the most, all, network, area */
      mostIn: string;
    };
    /** In the place of a number of stations. */
    none: string;
    /** lens, area */
    noneHere: string;
    fast: string;
    /** After `fast` where there is room: power of the strongest */
    upTo: string;
    confirmed: string;
    /** stations with such a plug */
    gbt: string;
    ccs2: string;
    /** For stations of which no source names the network. */
    otherNetworks: string;
    /** Below a part of the stations: all of the area */
    ofAll: Counted;
    /** The last name of a list */
    and: string;
    /** After the first names of a list */
    moreTowns: string;
    moreStations: string;
    /** stations of the area */
    onMap: string;
    all: string;
  };

  services: {
    eyebrow: string;
    title: Lines;
    /** What a number about a service says. */
    facts: {
      /** name of the car */
      night: string;
      nightKm: string;
      /** two battery levels, power */
      fast: string;
      /** towns */
      towns: string;
      confirmed: string;
      /** all destinations, name of the car */
      reachable: string;
      destinations: Counted;
      /** name of the farthest of them */
      farthest: string;
    };
    /** Below numbers that are worked out for a car. */
    estimate: string;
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
    /** After it, if the car arrives with very little. */
    reserve: string;
    /** name of the car */
    impossible: string;
    /** In place of the distance to where the chosen car cannot go. */
    notYet: string;
    /** name of a car that gets there */
    withOther: string;
    /** start and end of the gap, its length */
    gap: string;
    /** how far before the end of the gap */
    runsOut: string;
    nearlyEmpty: string;
    /** length of the gap, on the chart */
    noStation: string;
    /** what the height of the highest point is measured from */
    above: string;
    /** no stops */
    none: string;
    chart: string;
    /** battery level on arrival and on leaving, and the time that it takes */
    stop: string;
    full: string;
    onMap: string;
    /** Two more numbers about the road. */
    highest: string;
    stretch: string;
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
    /** What the sockets of cars look like. */
    socket: {
      question: string;
      about: Record<SocketId, string>;
      /** name of the socket */
      alt: string;
      power: string;
    };
    /** What to pay with at the stations of MAPNA. */
    app: Link;
    /** name of a city */
    open: string;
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

  closing: {
    /** kilometres */
    eyebrow: string;
    title: Lines;
    /** name of the car, destination, stops */
    text: string;
    /** name of the car, destination */
    direct: string;
    notYet: string;
    primary: Link;
    secondary: Link;
  };

  footer: {
    line: string;
    nearby: string;
    stations: string;
    trips: string;
    help: { title: string; links: Link[] };
    contact: string;
    updates: {
      title: string;
      label: string;
      placeholder: string;
      submit: string;
      missing: string;
      invalid: string;
      notConnected: string;
    };
    location: string;
    copyright: string;
  };

  notFound: { title: string; text: string; action: string };
};

export type OtherLanguage = {
  locale: Locale;
  label: string;
  short: string;
  href: "/" | "/en";
};

/** The lists that the menu of the header can open. */
export type MenuId = "trips" | "stations";

export type ServiceId = "fast" | "home" | "public" | "app";
export type SocialId = "instagram" | "telegram" | "aparat" | "linkedin";
