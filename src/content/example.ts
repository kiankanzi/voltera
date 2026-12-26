import { cars } from "@/content/cars";
import { stations } from "@/content/stations";
import { trips } from "@/content/trips";
import { powerOnTrips } from "@/lib/stations";
import { planTrip } from "@/lib/trip";

/** The trip that the page tells from the first screen to the last. */
export const car = cars.find(({ id }) => id === "avatr11")!;
export const trip = trips.find(({ id }) => id === "isfahan")!;

const plan = planTrip(
  trip,
  car,
  stations.map((station) => ({
    id: station.id,
    tripKw: powerOnTrips(station),
  })),
);
if (plan.gap) throw new Error("The example trip needs a way to get there");

export const { stops, arrive } = plan;
