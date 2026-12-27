"use client";

import { ChevronDownIcon, MapPinIcon } from "lucide-react";
import type { StaticImageData } from "next/image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type Ref,
} from "react";

import { textAction } from "@/components/action";
import { Eyebrow } from "@/components/eyebrow";
import { Photo } from "@/components/photo";
import { RoadProfile } from "@/components/sections/road-profile";
import type { Car, CarId } from "@/content/cars";
import type { Trip, TripId } from "@/content/trips";
import type { Content, Locale } from "@/content/types";
import { tripAnchor } from "@/lib/anchors";
import { comma, fill, formatCount, formatNumber } from "@/lib/format";
import type { Status } from "@/lib/stations";
import { minutesOf, planTrip, type Plan, type Stop } from "@/lib/trip";

export type TripView = Omit<Trip, "name" | "road" | "towns"> & {
  name: string;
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
 * Where to and in which car. The place that somebody chooses is behind it all,
 * the answer next to the headline and the road with its stops below.
 */
export function TripPlanner({
  trips,
  cars,
  stations,
  text,
  statuses,
  units,
  locale,
}: {
  trips: TripView[];
  cars: CarView[];
  stations: StationOnTheWay[];
  text: Content["trips"];
  statuses: Content["network"]["status"];
  units: Content["units"];
  locale: Locale;
}) {
  const [tripId, setTripId] = useState<TripId>(trips[0].id);
  const [carId, setCarId] = useState<CarId>("avatr11");
  /** Pictures load once somebody asks for their place, and then stay. */
  const [seen, setSeen] = useState<TripId[]>([trips[0].id]);
  const places = useRef<HTMLFieldSetElement>(null);
  const carList = useRef<HTMLSelectElement>(null);

  function go(id: TripId) {
    setTripId(id);
    setSeen((before) => (before.includes(id) ? before : [...before, id]));
  }

  // The menu and the footer link to each trip.
  useEffect(() => {
    function openLinked() {
      const hash = window.location.hash.slice(1);
      const linked = trips.find(({ id }) => tripAnchor(id) === hash);
      if (linked) go(linked.id);
    }

    // Somebody may have chosen before this ran, or the browser remembers it.
    const chosen = places.current!.querySelector<HTMLInputElement>(":checked");
    if (chosen) go(chosen.value as TripId);
    setCarId(carList.current!.value as CarId);
    openLinked();
    window.addEventListener("hashchange", openLinked);
    return () => window.removeEventListener("hashchange", openLinked);
  }, [trips]);

  const trip = trips.find(({ id }) => id === tripId)!;
  const car = cars.find(({ id }) => id === carId)!;
  /** What this car makes of every trip. */
  const plans = useMemo(
    () => new Map(trips.map((one) => [one.id, planTrip(one, car, stations)])),
    [trips, car, stations],
  );
  const plan = plans.get(tripId)!;
  const other =
    plan.gap && cars.find((one) => !planTrip(trip, one, stations).gap);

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
      status === "confirmed"
        ? name
        : withRemark(name, statuses[status].name, comma[locale]),
    );

  return (
    <>
      <div className="trips-view -z-10">
        {trips
          .filter(({ id }) => seen.includes(id))
          .map(({ id, photo }) => (
            <Photo
              key={id}
              src={photo.src}
              alt={photo.alt}
              aria-hidden={id !== tripId}
              sizes="(width < 30rem) 680px, (width < 48rem) 190vw, 120vw"
              className="trips-photo"
              data-shown={id === tripId}
              style={
                {
                  "--at": photo.focus[0],
                  "--height": photo.focus[1],
                } as CSSProperties
              }
            />
          ))}
        <div aria-hidden="true" className="trips-shade" />
      </div>

      <div className="trips-frame shell">
        <div className="trips-head">
          <Eyebrow>{text.eyebrow}</Eyebrow>
          <h2 id="trips-title" className="type-title mt-3">
            {fill(text.title[0], trip.name)}
            <br />
            <Around text={text.title[1]}>
              <Choice
                list={carList}
                label={text.car}
                options={cars}
                value={carId}
                onChange={setCarId}
              />
            </Around>
          </h2>
        </div>

        <fieldset ref={places} className="trips-places">
          <legend className="sr-only">{text.destination}</legend>
          <div>
            {trips.map(({ id, name, km }) => (
              <label key={id}>
                <input
                  type="radio"
                  name="destination"
                  value={id}
                  checked={id === tripId}
                  onChange={() => go(id)}
                  className="sr-only"
                />
                <span className="font-medium">{name}</span>
                <span className="text-sm text-white/75">
                  {plans.get(id)!.gap ? text.notYet : say.km(km)}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="trips-answer">
          <div>
            <p aria-live="polite" className="type-lead text-white">
              {verdict({ plan, trip, car, say, stationOf, text })}
            </p>
            {other && (
              <button
                type="button"
                onClick={() => setCarId(other.id)}
                className={textAction}
              >
                {fill(text.withOther, other.name)}
              </button>
            )}
          </div>
          <p className="type-body text-white/75">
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

        <div className="trips-notes type-note text-white/75">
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
          <p className="trips-place">
            <MapPinIcon
              aria-hidden="true"
              className="mt-0.75 size-3.5 shrink-0"
              strokeWidth={1.75}
            />
            {trip.photo.place}
          </p>
        </div>
      </div>
    </>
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

/** A battery level in % that deserves a word of warning. */
const LITTLE = 10;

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

  const answer =
    stops.length === 0
      ? fill(text.direct, say.level(arrive))
      : fill(
          text.withStops,
          say.stops(stops.length),
          say.time(minutesOf(plan)),
          say.level(arrive),
        );
  return arrive < LITTLE ? `${answer} ${text.reserve}` : answer;
}

/** Some names end with a remark in brackets already. */
const withRemark = (name: string, remark: string, comma: string) =>
  name.endsWith(")")
    ? `${name.slice(0, -1)}${comma}${remark})`
    : `${name} (${remark})`;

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
  list,
  label,
  options,
  value,
  onChange,
}: {
  list: Ref<HTMLSelectElement>;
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
        ref={list}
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
