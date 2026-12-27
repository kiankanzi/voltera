"use client";

import {
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";

import type {
  StationOnTheWay,
  TripView,
} from "@/components/sections/trip-planner";
import type { Content, Locale } from "@/content/types";
import { comma, fill, formatNumber } from "@/lib/format";
import { driveOf, type Plan, type Stop } from "@/lib/trip";
import { cn } from "@/lib/utils";

/** The same scale for all trips, so that their mountains can be compared. */
const TOP_METRES = 2900;
const BOTTOM_METRES = -150;
const MORPH_MS = 700;

/** How long the car takes, once the road is in sight or has changed. */
const DRIVE_MS = 3600;

/** From the top, 0 to 1. */
const heightAt = (metres: number) =>
  (TOP_METRES - metres) / (TOP_METRES - BOTTOM_METRES);

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * About the room that the label of a stop takes, as a share of the way, on the
 * smallest screens that show it: their road is 940 pixels long.
 */
const shareOf = (lines: string[]) =>
  (Math.max(...lines.map(({ length }) => length)) * 7.2 + 20) / 940;

/** What the name of a town needs up to the next one and up to both ends. */
const TOWN_ROOM = {
  phone: { towns: 0.2, ends: 0.2 },
  desktop: { towns: 0.07, ends: 0.08 },
};

type StationMark = StationOnTheWay & { km: number; statusName: string };

/**
 * The road from Tehran as a line along its heights, with its stations and
 * towns at their true distances. A car drives along it once, and its battery
 * empties and fills.
 */
export function RoadProfile({
  trip,
  plan,
  stations,
  text,
  units,
  locale,
  stopText,
}: {
  trip: TripView;
  plan: Plan;
  stations: StationMark[];
  text: Content["trips"];
  units: Content["units"];
  locale: Locale;
  stopText: (stop: Stop) => string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const shade = useId();
  const heights = useMorph(trip.heights);
  const steps = trip.heights.length - 1;
  const line = heights
    .map((metres, step) => `${step} ${(heightAt(metres) * 100).toFixed(2)}`)
    .join("L");

  /** Height of the road at a share of the way, from the top. */
  const roadAt = (share: number) => {
    const step = Math.min(steps - 1, Math.floor(share * steps));
    const [a, b] = [heights[step], heights[step + 1]];
    return heightAt(a + (b - a) * (share * steps - step));
  };

  const percent = (level: number) =>
    fill(units.percent, formatNumber(Math.round(level), locale));

  const level = useRef<HTMLSpanElement>(null);
  const driven = useRef(1);

  const showCar = useEffectEvent((progress: number) => {
    const element = root.current!;
    driven.current = progress;
    const moment = driveOf(plan, trip.km)(progress);
    const share = moment.km / trip.km;
    element.style.setProperty("--car-x", share.toFixed(4));
    element.style.setProperty("--car-y", roadAt(share).toFixed(4));
    element.dataset.charging = String(moment.charging && progress < 1);
    level.current!.textContent = percent(moment.level);
  });

  // Until the script runs, and without it, the car has arrived.
  const [arrived] = useState(() => {
    const { km, level } = driveOf(plan, trip.km)(1);
    const at = km / trip.km;
    return {
      style: {
        "--car-x": at.toFixed(4),
        "--car-y": roadAt(at).toFixed(4),
      } as CSSProperties,
      level: percent(level),
    };
  });

  // While the line of the road moves, the car stays on it.
  useEffect(() => showCar(driven.current));

  // A new trip is driven from its start, as soon as it can be seen.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showCar(1);
      return;
    }
    let frame = 0;
    showCar(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const started = performance.now() + 350;
        frame = requestAnimationFrame(function drive(time) {
          const share = clamp((time - started) / DRIVE_MS);
          showCar(share);
          if (share < 1) frame = requestAnimationFrame(drive);
        });
      },
      { threshold: 0.6 },
    );
    observer.observe(root.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [trip.id, plan]);

  const { gap } = plan;
  const places = stations.map((station) => ({
    ...station,
    at: station.km / trip.km,
    stop: plan.stops.findIndex((stop) => stop.station === station.id),
  }));
  // Where the car cannot get there, how long it charges says nothing.
  const stops = places
    .filter(({ stop }) => stop >= 0)
    .map(({ id, name, at, stop }) => ({
      id,
      at,
      lines: gap ? [name] : [name, stopText(plan.stops[stop])],
    }));
  const sides = sidesOf(stops);
  const onPhones = namedTowns(trip, TOWN_ROOM.phone);
  const onDesktops = namedTowns(trip, TOWN_ROOM.desktop);
  const peak = trip.highest;

  return (
    <div
      ref={root}
      role="img"
      aria-label={fill(text.chart, trip.name)}
      className="profile"
      style={arrived.style}
    >
      <div
        className="profile-plot"
        style={
          {
            "--from": gap ? gap.start / trip.km : 1,
            "--to": gap ? (gap.start + gap.km) / trip.km : 1,
          } as CSSProperties
        }
      >
        <Drawing steps={steps}>
          <defs>
            <linearGradient id={shade} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
              <stop offset="1" stopColor="#fff" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={`M0 100L${line}L${steps} 100Z`} fill={`url(#${shade})`} />
        </Drawing>
        <Drawing steps={steps} className="profile-road">
          <path d={`M${line}`} />
        </Drawing>
        {gap && (
          <>
            <Drawing steps={steps} className="profile-gap">
              <path d={`M${line}`} />
            </Drawing>
            <span
              className="profile-gap-label"
              data-late={gap.start + gap.km / 2 > trip.km / 2}
            >
              {fill(
                text.noStation,
                fill(units.km, formatNumber(Math.round(gap.km), locale)),
              )}
            </span>
          </>
        )}
        <Drawing steps={steps} className="profile-driven">
          <path
            d={`M0 100L${line}L${steps} 100Z`}
            stroke="none"
            className="fill-volt/14"
          />
          <path d={`M${line}`} />
        </Drawing>

        <span
          className="profile-mark profile-peak"
          style={markStyle(peak.km / trip.km, heightAt(peak.metres))}
        >
          {fill(
            units.metres,
            formatNumber(Math.round(peak.metres / 10) * 10, locale),
          )}
        </span>

        {places.map(({ id, at, stop, status }) => (
          <span
            key={id}
            data-stop={stop >= 0}
            data-status={status}
            className="profile-mark profile-station"
            style={markStyle(at, roadAt(at))}
          >
            {stop >= 0 && formatNumber(stop + 1, locale)}
            {status === "fault" && "!"}
          </span>
        ))}

        {stops.map(({ id, at, lines: [name, charging] }, index) => (
          <div
            key={id}
            className="profile-stop"
            data-side={sides[index]}
            style={markStyle(at, roadAt(at))}
          >
            <span className="font-medium">{name}</span>
            {charging && <span className="text-white/80">{charging}</span>}
          </div>
        ))}

        <span className="profile-car">
          <span className="profile-level">
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5">
              <path d="M13.5 2 5 13.5h5.5L9.5 22 19 9.5h-6L13.5 2Z" />
            </svg>
            {/* Written by showCar, so React leaves it alone. */}
            <span ref={level}>{arrived.level}</span>
          </span>
        </span>

        <Reader
          trip={trip}
          places={places}
          units={units}
          locale={locale}
          text={text}
          roadAt={roadAt}
        />
      </div>

      <div className="profile-towns">
        <span data-end="start">{text.from}</span>
        {trip.towns.map(({ name, km }, index) => (
          <span
            key={name}
            data-phone={onPhones.has(index)}
            data-desktop={onDesktops.has(index)}
            style={{ "--x": km / trip.km } as CSSProperties}
          >
            {name}
          </span>
        ))}
        <span data-end="end">{trip.name}</span>
      </div>
    </div>
  );
}

/** A picture of the whole road, mirrored where the text runs to the left. */
function Drawing({
  steps,
  className,
  children,
}: {
  steps: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={`0 0 ${steps} 100`}
      preserveAspectRatio="none"
      fill="none"
      className={cn("absolute inset-0 size-full rtl:-scale-x-100", className)}
    >
      {children}
    </svg>
  );
}

const markStyle = (x: number, y: number) =>
  ({ "--x": x.toFixed(4), "--y": y.toFixed(4) }) as CSSProperties;

/** Each label stands after its line, or before it if it would touch the next. */
function sidesOf(stops: { at: number; lines: string[] }[]) {
  const sides: ("after" | "before")[] = [];
  let end = 1;
  for (const { at, lines } of stops.toReversed()) {
    const share = shareOf(lines);
    const side = end - at < share ? "before" : "after";
    sides.unshift(side);
    end = side === "before" ? at - share : at;
  }
  return sides;
}

/** The towns whose names have room, by their places in the list. */
function namedTowns(
  { towns, km }: TripView,
  room: { towns: number; ends: number },
) {
  const named = new Set<number>();
  let last = room.ends - room.towns;
  towns.forEach((town, index) => {
    const at = town.km / km;
    if (at - last < room.towns || 1 - at < room.ends) return;
    named.add(index);
    last = at;
  });
  return named;
}

/** Reads distance and height, or the station, under the mouse. */
function Reader({
  trip,
  places,
  units,
  locale,
  text,
  roadAt,
}: {
  trip: TripView;
  places: (Pick<StationMark, "name" | "kw" | "statusName"> & { at: number })[];
  units: Content["units"];
  locale: Locale;
  text: Content["trips"];
  roadAt: (share: number) => number;
}) {
  const [at, setAt] = useState<number | null>(null);

  function read(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const share = clamp((event.clientX - left) / width);
    setAt(document.documentElement.dir === "rtl" ? 1 - share : share);
  }

  const number = (value: number) => formatNumber(value, locale);
  const away = (place: { at: number }) => Math.abs(place.at - (at ?? -1));
  const near = places
    .filter((place) => away(place) < 0.012)
    .sort((a, b) => away(a) - away(b))
    .at(0);
  const share = near ? near.at : (at ?? 0);
  const step = Math.round(share * (trip.heights.length - 1));

  return (
    <div
      className="absolute inset-0"
      onPointerMove={read}
      onPointerLeave={() => setAt(null)}
    >
      {at !== null && (
        <span
          className="profile-reader"
          style={markStyle(share, roadAt(share))}
        >
          <span className={cn("profile-reading", share > 0.5 && "is-before")}>
            {near ? (
              <>
                <span className="font-medium">{near.name}</span>
                <span>
                  {near.kw ? fill(units.kw, number(near.kw)) : units.kwUnknown}
                  {comma[locale]}
                  {near.statusName}
                </span>
              </>
            ) : (
              <>
                <span className="font-medium">
                  {fill(text.atKm, number(Math.round(share * trip.km)))}
                </span>
                <span>
                  {fill(
                    units.metres,
                    // Not "-0" a little below the sea.
                    number(Math.round(trip.heights[step] / 10) * 10 || 0),
                  )}
                </span>
              </>
            )}
          </span>
        </span>
      )}
    </div>
  );
}

/** Moves the line from one road to the next. */
function useMorph(goal: number[]) {
  const [shown, setShown] = useState(goal);
  const now = useRef(goal);

  useEffect(() => {
    const from = now.current;
    if (from === goal) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    let frame = requestAnimationFrame(function step(time) {
      const share = still ? 1 : clamp((time - started) / MORPH_MS);
      const eased = 1 - (1 - share) ** 3;
      now.current =
        share === 1
          ? goal
          : goal.map((metres, i) => from[i] + (metres - from[i]) * eased);
      setShown(now.current);
      if (share < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [goal]);

  return shown;
}
