"use client";

import { ChevronDownIcon } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { Eyebrow } from "@/components/eyebrow";
import { isLive, useScene } from "@/components/scene";
import { RoadProfile } from "@/components/sections/road-profile";
import type { Car, CarId } from "@/content/cars";
import type { Trip, TripId } from "@/content/trips";
import type { Content, Locale } from "@/content/types";
import { tripAnchor } from "@/lib/anchors";
import { comma, fill, formatCount, formatNumber } from "@/lib/format";
import type { Status } from "@/lib/stations";
import { minutesOf, planTrip, type Plan, type Stop } from "@/lib/trip";
import { useCar } from "@/lib/use-car";

export type TripView = Omit<Trip, "name" | "road" | "towns"> & {
  name: string;
  road: string;
  towns: { name: string; km: number }[];
};

export type StationOnTheWay = {
  id: string;
  name: string;
  /** `null` where it was not published. */
  kw: number | null;
  /** The power that a plan reckons with, `null` if it does not stop there. */
  tripKw: number | null;
  status: Status;
};

type CarView = Omit<Car, "name"> & { name: string };

/**
 * Where to and in which car: the headline is the form. Below it is the answer,
 * and the road with the stops that it takes.
 */
export function TripPlanner({
  trips,
  cars,
  stations,
  text,
  statuses,
  units,
  locale,
  children,
}: {
  trips: TripView[];
  cars: CarView[];
  stations: StationOnTheWay[];
  text: Content["trips"];
  statuses: Content["network"]["status"];
  units: Content["units"];
  locale: Locale;
  /** Where the photo was taken. */
  children: ReactNode;
}) {
  const [tripId, setTripId] = useState<TripId>(trips[0].id);
  const [carId, setCarId] = useCar();
  const { seek } = useScene();
  const frame = useRef<HTMLDivElement>(null);

  /** A new answer that the screen cannot hold is read from its start again. */
  function readAgain() {
    requestAnimationFrame(() => {
      if (isLive() && frame.current!.offsetHeight > window.innerHeight) seek(0);
    });
  }

  // The footer links to each trip.
  useEffect(() => {
    function openLinked() {
      const hash = window.location.hash.slice(1);
      const linked = trips.find(({ id }) => tripAnchor(id) === hash);
      if (linked) setTripId(linked.id);
    }

    openLinked();
    window.addEventListener("hashchange", openLinked);
    return () => window.removeEventListener("hashchange", openLinked);
  }, [trips]);

  const trip = trips.find(({ id }) => id === tripId)!;
  const car = cars.find(({ id }) => id === carId)!;
  const plan = useMemo(
    () => planTrip(trip, car, stations),
    [trip, car, stations],
  );

  const say = sayIn({ text, units, locale });
  const stationOf = (id: string) => stations.find((one) => one.id === id)!;
  const stops = plan.stops.map((stop) => {
    const { name, kw, tripKw, status } = stationOf(stop.station);
    const remarks: string[] = [];
    if (!plan.gap && !kw && tripKw) {
      remarks.push(fill(text.assumed, say.kw(tripKw)));
    }
    if (status === "reported") remarks.push(text.reported);
    return {
      id: stop.station,
      name,
      charging: plan.gap ? null : say.stop(stop),
      remarks,
    };
  });
  const skipped = trip.stops
    .filter(
      ({ station }) => !plan.stops.some((stop) => stop.station === station),
    )
    .map(({ station }) => stationOf(station))
    .map(({ name, status }) =>
      status === "confirmed" ? name : `${name} (${statuses[status].name})`,
    );

  return (
    <div ref={frame} data-content className="trips-frame shell">
      <div>
        <Eyebrow>{text.eyebrow}</Eyebrow>
        <h2 className="trips-title mt-3 font-[450]">
          <Around text={text.title[0]}>
            <Choice
              label={text.destination}
              options={trips}
              value={tripId}
              onChange={(id: TripId) => {
                setTripId(id);
                readAgain();
              }}
            />
          </Around>
          <br />
          <Around text={text.title[1]}>
            <Choice
              label={text.car}
              options={cars}
              value={carId}
              onChange={(id: CarId) => {
                setCarId(id);
                readAgain();
              }}
            />
          </Around>
        </h2>
        <p
          role="status"
          className="trips-verdict type-lead mt-4 text-white lg:mt-5"
        >
          {verdict({ plan, trip, car, say, stationOf, text })}
        </p>
        <p className="trips-road type-body mt-2 text-white/80">
          {fill(
            text.road,
            trip.road,
            say.km(trip.km),
            fill(
              units.metres,
              formatNumber(Math.round(trip.highest.metres / 10) * 10, locale),
            ),
          )}
        </p>
      </div>

      <RoadProfile
        trip={trip}
        plan={plan}
        stations={trip.stops.map(({ station, km }) => ({
          ...stationOf(station),
          km,
          statusName: statuses[stationOf(station).status].name,
        }))}
        text={text}
        units={units}
        locale={locale}
        stopText={(stop) => say.stop(stop)}
      />

      <ol className="trips-stops">
        {stops.map(({ id, name, charging, remarks }, index) => (
          <li key={id} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-volt text-sm font-medium text-black"
            >
              {formatNumber(index + 1, locale)}
            </span>
            <span className="text-base leading-6 tracking-tight">
              <span className="font-medium">{name}</span>
              <span className="block text-[0.9375rem] text-white/80">
                {[charging, ...remarks].filter(Boolean).join(". ")}
              </span>
            </span>
          </li>
        ))}
      </ol>

      <div className="trips-notes text-[0.8125rem] leading-5 tracking-tight text-white/80">
        <p className="max-w-[44rem]">
          {/* On large screens the chart has no room for them. */}
          <span aria-hidden="true" className="max-lg:hidden">
            {stops.flatMap(({ name, remarks }) =>
              remarks.map((remark) => `${name}: ${remark}. `),
            )}
          </span>
          {skipped.length > 0 && (
            <>
              {text.skipped}: {skipped.join(comma[locale])}.{" "}
            </>
          )}
          {text.note}
        </p>
        {children}
      </div>
    </div>
  );
}

/** Numbers as this section says them: roughly, since all are estimates. */
function sayIn({
  text,
  units,
  locale,
}: {
  text: Content["trips"];
  units: Content["units"];
  locale: Locale;
}) {
  const number = (value: number) => formatNumber(value, locale);
  const level = (value: number) =>
    fill(units.percent, number(Math.round(value)));

  function time(minutes: number) {
    const rounded = Math.max(5, Math.round(minutes / 5) * 5);
    const hours = Math.floor(rounded / 60);
    const rest = rounded % 60;
    if (!hours) return fill(units.minutes, number(rest));
    if (!rest) return fill(units.hours, number(hours));
    return fill(units.hoursAndMinutes, number(hours), number(rest));
  }

  return {
    level,
    time,
    kw: (value: number) => fill(units.kw, number(value)),
    km: (value: number) => fill(units.km, number(Math.round(value))),
    aboutKm: (value: number) =>
      fill(units.km, number(Math.max(5, Math.round(value / 5) * 5))),
    stops: (count: number) => formatCount(count, text.stops, locale),
    stop: ({ arrive, leave, minutes }: Stop) =>
      fill(text.stop, level(arrive), level(leave), time(minutes)),
  };
}

function verdict({
  plan,
  trip,
  car,
  say,
  stationOf,
  text,
}: {
  plan: Plan;
  trip: TripView;
  car: CarView;
  say: ReturnType<typeof sayIn>;
  stationOf: (id: string) => StationOnTheWay;
  text: Content["trips"];
}) {
  const { stops, arrive, gap } = plan;
  if (gap) {
    const short = gap.km * (1 - 100 / gap.needs);
    return [
      fill(text.impossible, car.name),
      fill(
        text.gap,
        gap.from ? stationOf(gap.from).name : text.start,
        gap.to ? stationOf(gap.to).name : trip.name,
        say.km(gap.km),
      ),
      short > 0 ? fill(text.runsOut, say.aboutKm(short)) : text.nearlyEmpty,
    ].join(" ");
  }

  if (stops.length === 0) return fill(text.direct, say.level(arrive));
  return fill(
    text.withStops,
    say.stops(stops.length),
    say.time(minutesOf(plan)),
    say.level(arrive),
  );
}

/** Puts an element where a text has `{}`. */
function Around({ text, children }: { text: string; children: ReactNode }) {
  const [before, after] = text.split("{}");
  return (
    <>
      {before}
      {children}
      {after}
    </>
  );
}

/** A choice in the middle of a headline, with the browser's own list. */
function Choice<Id extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: Id; name: string }[];
  value: Id;
  onChange: (id: Id) => void;
}) {
  return (
    <span className="trips-choice relative inline-flex items-center rounded-[0.12em] whitespace-nowrap">
      <span aria-hidden="true" className="trips-choice-name">
        {options.find(({ id }) => id === value)!.name}
      </span>
      <ChevronDownIcon
        aria-hidden="true"
        className="ms-[0.14em] size-[0.46em] text-volt"
        strokeWidth={2.2}
      />
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value as Id)}
        className="absolute inset-0 size-full cursor-pointer appearance-none text-base opacity-0"
      >
        {options.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </span>
  );
}
