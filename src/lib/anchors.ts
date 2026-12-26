import type { AreaId } from "@/content/stations/types";
import type { TripId } from "@/content/trips";

/** Addresses on this page: a trip in the planner, an area of the network. */
export const tripAnchor = (id: TripId) => `trip-${id}`;
export const areaAnchor = (id: AreaId) => `stations-${id}`;
