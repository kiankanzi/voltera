/**
 * Albers equal-area projection, fitted to the relief map in
 * `assets/network-map.webp` (800 × 720 units). Turns a longitude and latitude
 * into a position on that image, in percent.
 */
const WIDTH = 800;
const HEIGHT = 720;
const EARTH_RADIUS_KM = 6371;
const VISIBLE_WIDTH_KM = 5350;

const rad = (degrees: number) => (degrees * Math.PI) / 180;

const parallel1 = Math.sin(rad(29.5));
const n = (parallel1 + Math.sin(rad(45.5))) / 2;
const c = 1 - parallel1 ** 2 + 2 * n * parallel1;
const radiusAt = (lat: number) => Math.sqrt(c - 2 * n * Math.sin(rad(lat))) / n;

const centerLon = -97.5;
const centerRadius = radiusAt(38.6);
const unitsPerRadian = (EARTH_RADIUS_KM / VISIBLE_WIDTH_KM) * WIDTH;

export function projectToMap(lon: number, lat: number) {
  const angle = n * rad(lon - centerLon);
  const radius = radiusAt(lat);
  const x = WIDTH / 2 + radius * Math.sin(angle) * unitsPerRadian;
  const y =
    HEIGHT * 0.485 - (centerRadius - radius * Math.cos(angle)) * unitsPerRadian;

  return { x: (x / WIDTH) * 100, y: (y / HEIGHT) * 100 };
}

const EARTH_RADIUS_MI = 3959;

export type Position = { lon: number; lat: number };

/** Distance as the crow flies, in miles. */
export function milesBetween(from: Position, to: Position) {
  const across = Math.sin(rad(to.lon - from.lon) / 2) ** 2;
  const up = Math.sin(rad(to.lat - from.lat) / 2) ** 2;
  const a = up + Math.cos(rad(from.lat)) * Math.cos(rad(to.lat)) * across;
  return 2 * EARTH_RADIUS_MI * Math.asin(Math.sqrt(a));
}
