import type { SourceId } from "@/content/stations/sources";
import type { Locale } from "@/content/types";
import type { Position } from "@/lib/geo";

export type InBothLanguages = Record<Locale, string>;

export type CityId = "tehran" | "mashhad" | "isfahan" | "karaj" | "shiraz";

/** The rest of the country, in parts that fit on a map each. */
export type RegionId = "north" | "west" | "qom" | "east" | "south";

export type AreaId = CityId | RegionId;

export type OperatorId = "mapna" | "xvgo" | "tesla" | "mashhad" | "isfahan";

/** `dc` is a fast charger whose kind of plug no source names. */
export type Plug = "gbt-dc" | "ccs2" | "dc" | "chademo" | "type2" | "gbt-ac";

/** What is known to be wrong with a station, or that nobody can use it yet. */
export type Condition = "partly" | "fault" | "planned" | "closed";

export type Station = {
  id: string;
  name: InBothLanguages;
  /** In a region: its town. Left out for a station beside a road. */
  town?: InBothLanguages;
  address: InBothLanguages;
  at: Position;
  /** Set when only the street or square is known, not the exact spot. */
  approximate?: true;
  /** `null` if no source names one. */
  operator: OperatorId | null;
  /** Power in kW and number of plugs, `null` if no source gives them. */
  plugs: [kind: Plug, kw: number | null, count: number | null][];
  /** All day, or from one hour to another. Left out if unknown. */
  hours?: "always" | [from: number, to: number];
  /** Left out if everybody can charge there. */
  access?: "customers" | "private-cars";
  /** Left out if nothing is known to be wrong. */
  condition?: Condition;
  /** Its number on Open Charge Map. */
  openChargeMap?: number;
  /** Who else lists it. */
  sources: SourceId[];
  /** Date of the last check that a source gives, not a visit by Voltera. */
  checked?: string;
  note?: InBothLanguages;
};
