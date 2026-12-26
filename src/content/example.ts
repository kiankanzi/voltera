import { cars } from "@/content/cars";
import { stations } from "@/content/stations";
import { trips } from "@/content/trips";
import { strongest } from "@/lib/stations";
import { planTrip } from "@/lib/trip";

/** The stations that a trip can count on: open, with no known problem. */
const usable = stations
  .filter(({ condition }) => !condition)
  .map((station) => ({ station: station.id, kw: strongest(station) }));

/** The trip that the page tells from the first screen to the last. */
export const car = cars.find(({ id }) => id === "avatr11")!;
export const trip = trips.find(({ id }) => id === "isfahan")!;

const plan = planTrip(trip, car, usable);
if (plan.gap) throw new Error("The example trip needs a way to get there");

export const { stops, arrive } = plan;
