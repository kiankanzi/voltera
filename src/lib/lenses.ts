import type { IndexedStation } from "@/lib/station-index";

/** What the pictures of the areas can count: all, a kind or a network. */
export const lenses = {
  all: () => true,
  fast: ({ fast }) => fast,
  confirmed: ({ status }) => status === "confirmed",
  mapna: ({ operatorId }) => operatorId === "mapna",
  tesla: ({ operatorId }) => operatorId === "tesla",
} satisfies Record<string, (station: IndexedStation) => boolean>;

export type LensId = keyof typeof lenses;

export const lensIds = Object.keys(lenses) as LensId[];
