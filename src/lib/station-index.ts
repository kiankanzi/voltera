import { areas, operators } from "@/content/stations";
import type { AreaId, OperatorId } from "@/content/stations/types";
import type { Locale } from "@/content/types";
import {
  hasWords,
  isFast,
  isOpen,
  searchWords,
  statusOf,
  strongest,
  suits,
  type Status,
} from "@/lib/stations";

/** A station that is open, as the search and the pictures of the areas need it. */
export type IndexedStation = {
  id: string;
  area: AreaId;
  name: string;
  /** Its city or town; for one beside a road, its part of the country. */
  place: string;
  address: string;
  /** The network that it belongs to, or an empty text. */
  operator: string;
  operatorId: OperatorId | null;
  status: Status;
  /** `null` where it was not published. */
  kw: number | null;
  fast: boolean;
  gbt: boolean;
  ccs2: boolean;
  /** What to search the network for so that this station comes first. */
  query: string;
};

export type IndexedArea = { id: AreaId; name: string; count: number };

export type StationIndex = {
  areas: IndexedArea[];
  stations: IndexedStation[];
};

const made = new Map<Locale, StationIndex>();

/** The same object every time, so the page carries it only once. */
export function stationIndex(locale: Locale): StationIndex {
  const known = made.get(locale);
  if (known) return known;

  // What the network's own search looks through, in its order.
  const listed = areas.flatMap((area) =>
    area.stations.map((station) => ({
      id: station.id,
      name: station.name[locale],
      town: station.town?.[locale] ?? "",
      address: station.address[locale],
      text: `${area.name[locale]} ${station.town?.[locale] ?? ""} ${station.name[locale]} ${station.address[locale]} ${station.operator ? operators[station.operator][locale] : ""}`,
    })),
  );
  const first = (query: string) =>
    listed.find(({ text }) => hasWords(text, searchWords(query)))?.id;

  const stations = areas.flatMap((area) =>
    area.stations
      .filter((station) => isOpen(statusOf(station)))
      .map((station) => {
        const { id, name, town, address } = listed.find(
          (one) => one.id === station.id,
        )!;
        const query =
          [name, `${name} ${town || area.name[locale]}`].find(
            (query) => first(query) === id,
          ) ?? `${name} ${address}`;
        return {
          id,
          area: area.id,
          name,
          place: town || area.name[locale],
          address,
          operator: station.operator ? operators[station.operator][locale] : "",
          operatorId: station.operator,
          status: statusOf(station),
          kw: strongest(station) || null,
          fast: isFast(station),
          gbt: suits(station, { fast: false, socket: "gbt" }),
          ccs2: suits(station, { fast: false, socket: "ccs2" }),
          query,
        };
      }),
  );

  const index = {
    areas: areas.map(({ id, name }) => ({
      id,
      name: name[locale],
      count: stations.filter(({ area }) => area === id).length,
    })),
    stations,
  };
  made.set(locale, index);
  return index;
}
