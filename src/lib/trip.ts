import type { Car } from "@/content/cars";
import type { Trip } from "@/content/trips";
import { estimateCharge } from "@/lib/charge";

/** How much of its stated range a car reaches on a motorway. */
const MOTORWAY_SHARE = 0.65;

/** How far a part of its battery, in %, takes a car on a level motorway. */
export const motorwayKm = (car: Pick<Car, "km">, percent: number) =>
  (car.km * MOTORWAY_SHARE * percent) / 100;

/** What a metre of climbing takes, and what a metre downhill gives back. */
const KWH_PER_METRE_UP = 0.006;
const KWH_PER_METRE_DOWN = 0.0033;
/** What a leg has to leave in the battery, in %. */
const LEAST = 5;
/** A stop charges enough to arrive at the next one with this much, if it can. */
const COMFORTABLE = 15;
/** Stops charge up to a multiple of this, in %. */
const STEP = 5;
/** What a stop takes besides charging, in minutes. */
const STOP_MINUTES = 15;

/** A station and the power in kW to plan with, `null` for no stop there. */
type Powered = { id: string; tripKw: number | null };

export type Stop = {
  station: string;
  km: number;
  /** Battery level in % on arrival and on leaving. */
  arrive: number;
  leave: number;
  minutes: number;
};

/** A part of the way without a station that is too long for the car. */
export type Gap = {
  /** `null` for the start and the end of the trip. */
  from: string | null;
  to: string | null;
  start: number;
  km: number;
  /** What it would take, in % of a full battery. */
  needs: number;
};

/** With a gap, the stops are those up to its start, the last one to 100%. */
export type Plan =
  | { stops: Stop[]; arrive: number; gap: null }
  | { stops: Stop[]; arrive: null; gap: Gap };

type Point = { km: number; up: number; down: number };
type StationOnTheWay = Point & { station: string; kw: number };

type Way = {
  /** The start or the last stop, and the battery level in % on leaving it. */
  from: Point;
  level: number;
  stops: Stop[];
  /** Its time in minutes, and some more for arriving with little left. */
  price: number;
};

const best = <Priced extends { price: number }>(ways: Priced[]) =>
  ways.reduce<Priced | null>(
    (one, other) => (one && one.price <= other.price ? one : other),
    null,
  );

/**
 * The charging stops that get a car to the end of a trip soonest, or the first
 * stretch that it cannot do. An estimate: wind, heat, speed and load change it.
 */
export function planTrip(
  trip: Pick<Trip, "km" | "up" | "down" | "stops">,
  car: Pick<Car, "kwh" | "km">,
  powered: Powered[],
): Plan {
  const start: Point = { km: 0, up: 0, down: 0 };
  const stations = trip.stops.flatMap((stop): StationOnTheWay[] => {
    const kw = powered.find(({ id }) => id === stop.station)?.tripKw;
    return kw ? [{ ...stop, kw }] : [];
  });

  const kwhPerKm = car.kwh / (car.km * MOTORWAY_SHARE);
  /** What the way from one point to another takes, in % of the battery. */
  const needs = (from: Point, to: Point) =>
    (((to.km - from.km) * kwhPerKm +
      (to.up - from.up) * KWH_PER_METRE_UP -
      (to.down - from.down) * KWH_PER_METRE_DOWN) /
      car.kwh) *
    100;

  function stopAt(
    { station, km, kw }: StationOnTheWay,
    arrive: number,
    leave: number,
  ): Stop {
    const { minutes } = estimateCharge({
      from: arrive,
      to: leave,
      batteryKwh: car.kwh,
      chargerKw: kw,
    });
    return { station, km, arrive, leave, minutes };
  }

  // The best way to leave each station with each battery level, as far as the
  // road has been driven.
  const ways: Way[] = [{ from: start, level: 100, stops: [], price: 0 }];

  /** Those that have charged enough to get to a point. */
  const arriveAt = (to: Point) =>
    ways.flatMap(({ from, level, stops, price }) => {
      const arrive = level - needs(from, to);
      const missing = Math.max(0, COMFORTABLE - arrive);
      if (arrive < LEAST || (missing > 0 && level < 100)) return [];
      return [{ stops, arrive, price: price + missing ** 2 }];
    });

  for (const station of stations) {
    const arrivals = arriveAt(station);
    for (let level = STEP; level <= 100; level += STEP) {
      const way = best(
        arrivals
          .filter(({ arrive }) => arrive < level)
          .map(({ stops, arrive, price }): Way => {
            const stop = stopAt(station, arrive, level);
            return {
              from: station,
              level,
              stops: [...stops, stop],
              price: price + STOP_MINUTES + stop.minutes,
            };
          }),
      );
      if (way) ways.push(way);
    }
  }

  const whole = best(arriveAt(trip));
  if (whole) return { stops: whole.stops, arrive: whole.arrive, gap: null };

  // The first point that is out of reach, and the last one before it.
  const points: (Point & { station?: string })[] = [start, ...stations, trip];
  const missed = points.findIndex(
    (to, index) => index > 0 && needs(points[index - 1], to) > 100 - LEAST,
  );
  const [from, to] = [points[missed - 1], points[missed]];
  const { stops } = ways.find((way) => way.from === from && way.level === 100)!;
  return {
    stops,
    arrive: null,
    gap: {
      from: from.station ?? null,
      to: to.station ?? null,
      start: from.km,
      km: to.km - from.km,
      needs: needs(from, to),
    },
  };
}

export function minutesOf({ stops }: Pick<Plan, "stops">) {
  return stops.reduce((sum, stop) => sum + stop.minutes, 0);
}

/** Where the car is, its battery level in % and whether it is charging. */
type Moment = { km: number; level: number; charging: boolean };

/** The part of a drive that each stop gets, whatever its length on the road. */
const STOP_SHARE = 0.12;

/**
 * The trip as one movement from 0 to 1. A car that cannot get there ends where
 * its battery is empty. Between two points the level falls evenly, although on
 * the road it falls faster uphill.
 */
export function driveOf(plan: Plan, tripKm: number) {
  const { stops, gap } = plan;
  const last = stops.at(-1)?.leave ?? 100;
  const end = gap
    ? { km: gap.start + gap.km * Math.min(1, last / gap.needs), level: 0 }
    : { km: tripKm, level: plan.arrive };
  if (gap && gap.needs < last) end.level = last - gap.needs;

  const driving = 1 - stops.length * STOP_SHARE;
  const parts: { until: number; from: Moment; to: Moment }[] = [];
  let at = { km: 0, level: 100 };
  let until = 0;

  function add(to: typeof at, share: number, charging: boolean) {
    until += share;
    parts.push({ until, from: { ...at, charging }, to: { ...to, charging } });
    at = to;
  }

  for (const stop of stops) {
    const share = ((stop.km - at.km) / end.km) * driving;
    add({ km: stop.km, level: stop.arrive }, share, false);
    add({ km: stop.km, level: stop.leave }, STOP_SHARE, true);
  }
  add(end, ((end.km - at.km) / end.km) * driving, false);

  return function momentAt(progress: number): Moment {
    const index = parts.findIndex((part) => progress < part.until);
    if (index < 0) return parts.at(-1)!.to;
    const { from, to } = parts[index];
    const since = parts[index - 1]?.until ?? 0;
    const share = (progress - since) / (parts[index].until - since);
    return {
      km: from.km + (to.km - from.km) * share,
      level: from.level + (to.level - from.level) * share,
      charging: from.charging,
    };
  };
}
