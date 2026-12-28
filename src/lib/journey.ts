import type { StaticImageData } from "next/image";

import { cars, type Car } from "@/content/cars";
import { destinationPhotos } from "@/content/photos";
import { stations } from "@/content/stations";
import { trips, type Trip } from "@/content/trips";
import type { Locale } from "@/content/types";
import type { Position } from "@/lib/geo";
import { stationIndex } from "@/lib/station-index";
import { powerOnTrips, statusOf, strongest, type Status } from "@/lib/stations";

export type TripView = Omit<Trip, "name" | "road" | "towns"> & {
  name: string;
  /** For a search in a map of another service. */
  englishName: string;
  road: string;
  towns: { name: string; km: number }[];
  /** Taken at the destination. */
  photo: {
    src: StaticImageData;
    alt: string;
    /** Where in the picture the place is, as shares from its left and top. */
    focus: [number, number];
    place: string;
  };
};

export type CarView = Omit<Car, "name"> & { name: string };

export type StationOnTheWay = {
  id: string;
  name: string;
  at: Position;
  /** `null` where it was not published. */
  kw: number | null;
  /** The power that a plan reckons with, `null` if it does not stop there. */
  tripKw: number | null;
  status: Status;
  /** What to search the network for so that this station comes first. */
  query: string;
};

export type JourneyData = {
  trips: TripView[];
  cars: CarView[];
  stations: StationOnTheWay[];
  /** Where every trip begins. */
  start: Position;
};

/** All trips begin at the tower, and it has a station of its own. */
const START = stations.find(({ id }) => id === "tehran-milad-tower")!.at;

const onTheWay = new Set(
  trips.flatMap(({ stops }) => stops.map(({ station }) => station)),
);

/** Everything that a trip needs, in one language. */
export function journeyIn(locale: Locale): JourneyData {
  const index = stationIndex(locale);

  return {
    start: START,
    trips: trips.map((trip) => {
      const { src, alt, place, focus } = destinationPhotos[trip.id];
      return {
        ...trip,
        name: trip.name[locale],
        englishName: trip.name.en,
        road: trip.road[locale],
        towns: trip.towns.map(({ name, km }) => ({ name: name[locale], km })),
        photo: { src, focus, alt: alt[locale], place: place[locale] },
      };
    }),
    cars: cars.map((car) => ({ ...car, name: car.name[locale] })),
    stations: stations
      .filter(({ id }) => onTheWay.has(id))
      .map((station) => ({
        id: station.id,
        name: station.name[locale],
        at: station.at,
        kw: strongest(station) || null,
        tripKw: powerOnTrips(station),
        status: statusOf(station),
        query:
          index.stations.find(({ id }) => id === station.id)?.query ??
          station.name[locale],
      })),
  };
}
