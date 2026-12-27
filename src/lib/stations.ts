import type { Landmark, MapArea } from "@/content/stations/maps";
import type {
  AreaId,
  Condition,
  Plug,
  Station,
} from "@/content/stations/types";
import type { Link, Locale } from "@/content/types";
import { latinDigits } from "@/lib/digits";
import { formatNumber } from "@/lib/format";
import type { Place } from "@/lib/geo";

/** A station in one language, with its place on the maps. */
export type StationView = Pick<
  Station,
  "id" | "at" | "approximate" | "plugs" | "hours" | "access"
> & {
  area: AreaId;
  name: string;
  town?: string;
  address: string;
  operator: string | null;
  status: Status;
  /** Month of the last check that a source gives. */
  checked?: string;
  sources: Link[];
  note?: string;
  /** On the map of its area and on the map of the country. */
  place: Place;
  inIran: Place;
};

export type AreaView = {
  id: AreaId;
  name: string;
  /** One of the five cities, not a part of the country. */
  isCity: boolean;
  map: MapArea;
  /** Where the middle of its map is on the map of the country. */
  place: Place;
  /** How much of the country's width its map covers. */
  share: number;
  stations: StationView[];
  /** Towns on the map of a part of the country. */
  landmarks: (Pick<Landmark, "side" | "leaveOut"> & {
    name: string;
    place: Place;
  })[];
};

/** From this power on, in kW, a direct-current charger counts as fast. */
export const FAST_KW = 50;

const alternating: Plug[] = ["type2", "gbt-ac"];

type Plugs = Pick<Station, "plugs">;

export function strongest({ plugs }: Plugs) {
  return Math.max(0, ...plugs.map(([, kw]) => kw ?? 0));
}

/** What a trip plans with, in kW, where no source gives a charger's power. */
const CAUTIOUS_KW = 30;

/**
 * The power in kW that a trip can plan with, `null` where it should not plan a
 * stop: the station has a known problem or is not open, or no source says that
 * it has a direct-current charger.
 */
export function powerOnTrips({
  condition,
  plugs,
}: Pick<Station, "condition" | "plugs">) {
  const direct = plugs.filter(([kind]) => !alternating.includes(kind));
  if (condition || direct.length === 0) return null;
  return strongest({ plugs: direct }) || CAUTIOUS_KW;
}

const isFastPlug = ([kind, kw]: Station["plugs"][number]) =>
  !alternating.includes(kind) && (kw ?? 0) >= FAST_KW;

export const isFast = ({ plugs }: Plugs) => plugs.some(isFastPlug);

/** The sockets of the cars in Iran, and the plugs that go into each. */
export const sockets = {
  gbt: { name: "GB/T", plugs: ["gbt-dc", "gbt-ac"] },
  ccs2: { name: "CCS2", plugs: ["ccs2"] },
  type2: { name: "Type 2", plugs: ["type2"] },
} satisfies Record<string, { name: string; plugs: Plug[] }>;

export type SocketId = keyof typeof sockets;

/** Whether one of the plugs is all that somebody asks for. */
export function suits(
  { plugs }: Plugs,
  { fast, socket }: { fast: boolean; socket: SocketId | null },
) {
  if (!fast && !socket) return true;
  const fitting: Plug[] | null = socket && sockets[socket].plugs;
  return plugs.some(
    (plug) =>
      (!fast || isFastPlug(plug)) && (!fitting || fitting.includes(plug[0])),
  );
}

/** Confirmed: at least two sources list it, and none knows of a problem. */
export type Status = "confirmed" | "reported" | Condition;

export function statusOf({
  condition,
  openChargeMap,
  sources,
}: Pick<Station, "condition" | "openChargeMap" | "sources">): Status {
  if (condition) return condition;
  const listed = sources.length + (openChargeMap ? 1 : 0);
  return listed >= 2 ? "confirmed" : "reported";
}

/** Not one that is still being built or has closed. */
export const isOpen = (status: Status) =>
  status !== "planned" && status !== "closed";

/**
 * Leaves out what people write in different ways: capitals, accents, Arabic
 * forms of Persian letters, joined or separate words and the kind of digits.
 */
function plain(text: string) {
  return latinDigits(text)
    .normalize("NFKD")
    .replace(/[\p{M}\u200c-\u200f]/gu, "")
    .replace(/[\u064a\u0649]/g, "\u06cc")
    .replace(/\u0643/g, "\u06a9")
    .replace(/[\u0629\u06d5]/g, "\u0647")
    .toLowerCase();
}

/** The words that a station has to contain, each somewhere. */
export function searchWords(query: string) {
  return plain(query).split(/\s+/).filter(Boolean);
}

export function hasWords(text: string, words: string[]) {
  if (words.length === 0) return true;
  const joined = plain(text).replace(/\s+/g, "");
  return words.every((word) => joined.includes(word));
}

const partsOf = (text: string) =>
  plain(text)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

/** Whether each word of a query begins one in the text: Yazd, not sizdahom. */
export function startsWords(text: string, query: string) {
  const parts = partsOf(text);
  const words = partsOf(query);
  return (
    words.length > 0 &&
    words.every((word) => parts.some((part) => part.startsWith(word)))
  );
}

/** 3.2 km, but 24 km. */
export const kmDigits = (km: number, locale: Locale) =>
  formatNumber(km, locale, { maximumFractionDigits: km < 10 ? 1 : 0 });
