import type { MapArea } from "@/content/stations/maps";

export type Position = [latitude: number, longitude: number];

/** A point of a map, as shares of its width and height. */
export type Place = { x: number; y: number };

export function placeOn(map: MapArea, [latitude, longitude]: Position): Place {
  return {
    x: (longitude - map.west) / (map.east - map.west),
    y: (map.north - latitude) / (map.north - map.south),
  };
}

export function isOn(map: MapArea, position: Position) {
  const { x, y } = placeOn(map, position);
  return x > 0 && x < 1 && y > 0 && y < 1;
}

export function centreOf(map: MapArea): Position {
  return [(map.north + map.south) / 2, (map.east + map.west) / 2];
}

const EARTH_RADIUS_KM = 6371;
const rad = (degrees: number) => (degrees * Math.PI) / 180;

/** Distance as the crow flies. */
export function kmBetween(from: Position, to: Position) {
  const up = Math.sin(rad(to[0] - from[0]) / 2) ** 2;
  const across = Math.sin(rad(to[1] - from[1]) / 2) ** 2;
  const a = up + Math.cos(rad(from[0])) * Math.cos(rad(to[0])) * across;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
}
