import type { StaticImageData } from "next/image";

import iran from "@/assets/maps/iran.webp";
import isfahan from "@/assets/maps/isfahan.webp";
import karaj from "@/assets/maps/karaj.webp";
import mashhad from "@/assets/maps/mashhad.webp";
import shiraz from "@/assets/maps/shiraz.webp";
import tehran from "@/assets/maps/tehran.webp";
import type { CityId } from "@/content/stations/types";

export type MapArea = {
  image: StaticImageData;
  west: number;
  east: number;
  north: number;
  south: number;
};

/**
 * What each map shows, in degrees. Longitude and latitude run evenly across
 * all of them, and all are ten wide and nine high.
 */
export const maps: Record<"iran" | CityId, MapArea> = {
  iran: {
    image: iran,
    west: 42.12728,
    east: 65.37272,
    north: 41.1775,
    south: 23.5225,
  },
  tehran: {
    image: tehran,
    west: 51.0723,
    east: 51.6477,
    north: 35.93556,
    south: 35.51444,
  },
  mashhad: {
    image: mashhad,
    west: 59.3293,
    east: 59.7307,
    north: 36.47078,
    south: 36.17922,
  },
  isfahan: {
    image: isfahan,
    west: 51.49362,
    east: 51.85638,
    north: 32.79268,
    south: 32.51732,
  },
  karaj: {
    image: karaj,
    west: 50.71948,
    east: 51.14052,
    north: 35.98387,
    south: 35.67613,
  },
  shiraz: {
    image: shiraz,
    west: 52.37064,
    east: 52.63936,
    north: 29.74028,
    south: 29.52972,
  },
};
