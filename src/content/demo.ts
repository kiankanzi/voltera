import image from "@/assets/maps/milad-tower.webp";
import { cars } from "@/content/cars";
import { stations } from "@/content/stations";
import type { MapArea } from "@/content/stations/maps";
import { isOn, placeOn } from "@/lib/geo";
import { estimateCharge } from "@/lib/charge";
import { isOpen, statusOf, strongest } from "@/lib/stations";

/*
 * The example in the app on the phone. The station, its street map and the way
 * there are real, the visit is not.
 */

export const station = stations.find(({ id }) => id === "tehran-milad-tower")!;
export const car = cars.find(({ id }) => id === "gre")!;
export const levels = { from: 20, to: 80 };

export const charge = estimateCharge({
  ...levels,
  batteryKwh: car.kwh,
  chargerKw: strongest(station),
});

/** Streets of OpenStreetMap, 302 × 620 like the screen of the phone. */
const map: MapArea = {
  image,
  west: 51.366818,
  east: 51.417629,
  north: 35.785962,
  south: 35.70116,
};

/** By car from Vanak Square, on the same streets. */
export const route = {
  km: 5.9,
  start: { x: 256.7, y: 208.5 },
  path: "M257.7 210.6 259.2 209.2 259.5 207.4 258.5 205.5 256.4 204.7 254.7 205.3 253.4 207.4 251.5 208.3 217.5 211.1 218.7 224.2 220.1 229.9 220.5 246.5 219.2 249.7 216.4 251.6 58.3 264.4 50.6 263.3 36 258.1 28.4 258.7 23.2 261.7 19.5 266.7 18.2 272.6 19.9 283.8 18.6 291.9 16.2 296.2 10.1 298.8 9.1 300.8 9.4 303.2 11.3 305.5 13.5 306.4 20.6 307.4 23 306.9 25.6 303.8 25.2 295.2 27.2 291.4 36.5 287.7 46 286.5",
};

const onScreen = (at: typeof station.at) => {
  const { x, y } = placeOn(map, at);
  return { x: Math.round(x * 302), y: Math.round(y * 620) };
};

export const streets = {
  image,
  goal: onScreen(station.at),
  others: stations
    .filter((other) => other !== station && isOpen(statusOf(other)))
    .filter(({ at }) => isOn(map, at))
    .map(({ at }) => onScreen(at)),
};
