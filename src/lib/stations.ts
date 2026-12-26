import type { MapArea } from "@/content/stations/maps";
import type { CityId, Plug, Station } from "@/content/stations/types";
import type { Locale } from "@/content/types";
import { formatNumber } from "@/lib/format";
import type { Place } from "@/lib/geo";

/** A station in one language, with its place on the map of its city. */
export type StationView = Pick<
  Station,
  "id" | "at" | "approximate" | "plugs" | "hours" | "access"
> & {
  city: CityId;
  name: string;
  address: string;
  operator: string | null;
  place: Place;
};

export type CityView = {
  id: CityId;
  name: string;
  area: MapArea;
  /** Where the middle of its map is on the map of the country. */
  place: Place;
  /** How much of the country's width its map covers. */
  share: number;
  stations: StationView[];
};

/** From this power on, in kW, a direct-current charger counts as fast. */
export const FAST_KW = 50;

const alternating: Plug[] = ["type2", "gbt-ac"];

type Plugs = Pick<Station, "plugs">;

export function strongest({ plugs }: Plugs) {
  return Math.max(0, ...plugs.map(([, kw]) => kw ?? 0));
}

export function isFast({ plugs }: Plugs) {
  return plugs.some(
    ([kind, kw]) => !alternating.includes(kind) && (kw ?? 0) >= FAST_KW,
  );
}

/**
 * Leaves out what people write in different ways: capitals, accents, Arabic
 * forms of Persian letters, joined or separate words and the kind of digits.
 */
function plain(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[\p{M}\u200c-\u200f]/gu, "")
    .replace(/[\u064a\u0649]/g, "\u06cc")
    .replace(/\u0643/g, "\u06a9")
    .replace(/[\u0629\u06d5]/g, "\u0647")
    .replace(/[\u06f0-\u06f9\u0660-\u0669]/g, (digit) =>
      String(digit.charCodeAt(0) & 15),
    )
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

/** 3.2 km, but 24 km. */
export const kmDigits = (km: number, locale: Locale) =>
  formatNumber(km, locale, { maximumFractionDigits: km < 10 ? 1 : 0 });
