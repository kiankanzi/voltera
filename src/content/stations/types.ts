import type { Locale } from "@/content/types";
import type { Position } from "@/lib/geo";

export type InBothLanguages = Record<Locale, string>;

export type CityId = "tehran" | "mashhad" | "isfahan" | "karaj" | "shiraz";

export type OperatorId = "mapna" | "xvgo" | "tesla" | "mashhad" | "isfahan";

/** `dc` is a fast charger whose kind of plug no source names. */
export type Plug = "gbt-dc" | "ccs2" | "dc" | "chademo" | "type2" | "gbt-ac";

export type Station = {
  id: string;
  name: InBothLanguages;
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
};
