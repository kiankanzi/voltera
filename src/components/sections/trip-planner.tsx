"use client";

import { MapPinIcon, MapPinnedIcon } from "lucide-react";
import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import { textAction } from "@/components/action";
import { Amount } from "@/components/amount";
import { Eyebrow } from "@/components/eyebrow";
import { useJourney } from "@/components/journey";
import { Photo } from "@/components/photo";
import { CarChoice } from "@/components/sections/journey-console";
import { RoadProfile } from "@/components/sections/road-profile";
import {
  DirectionsAction,
  ShareTrip,
} from "@/components/sections/trip-actions";
import type { TripId } from "@/content/trips";
import type { Content } from "@/content/types";
import { comma, fill } from "@/lib/format";
import type { CarView, StationOnTheWay, TripView } from "@/lib/journey";
import type { Say } from "@/lib/say";
import { showInNetwork } from "@/lib/show-in-network";
import { minutesOf, type Plan } from "@/lib/trip";

/**
 * Where to and in which car. The place that somebody chooses is behind it all,
 * and in front of it the whole trip: its numbers, its road and its stops.
 */
export function TripPlanner({
  statuses,
}: {
  statuses: Content["network"]["status"];
}) {
  const {
    trips,
    trip,
    goTo,
    car,
    drive,
    other,
    plan,
    plans,
    stations,
    say,
    text: journeyText,
    tripText: text,
    units,
    locale,
  } = useJourney();
  /** Pictures load once somebody asks for their place, and then stay. */
  const [seen, setSeen] = useState<TripId[]>([trip.id]);
  if (!seen.includes(trip.id)) setSeen([...seen, trip.id]);

  // Somebody may have chosen before the page was ready.
  const places = useRef<HTMLFieldSetElement>(null);
  const catchUp = useEffectEvent(() => {
    const chosen = places.current!.querySelector<HTMLInputElement>(":checked");
    if (chosen && chosen.value !== trip.id) goTo(chosen.value as TripId);
  });
  useEffect(() => catchUp(), []);

  const { gap } = plan;
  const stationOf = (id: string) => stations.find((one) => one.id === id)!;
  const stops = plan.stops.map((stop) => {
    const { name, kw, tripKw, status, query } = stationOf(stop.station);
    const remarks: string[] = [];
    if (!gap && !kw && tripKw) remarks.push(fill(text.assumed, say.kw(tripKw)));
    if (status === "reported") remarks.push(text.reported);
    return {
      id: stop.station,
      name,
      query,
      // Where the car cannot get there, how long it charges says nothing.
      charging: gap ? null : say.stop(stop),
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
  const answer = verdict({ plan, trip, car, say, stationOf, text });
  /** The numbers say the rest. */
  const needsWords = Boolean(gap) || plan.arrive! < LITTLE;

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
              aria-hidden={id !== trip.id}
              sizes="(width < 30rem) 680px, (width < 48rem) 210vw, 120vw"
              className="trips-photo"
              data-shown={id === trip.id}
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
              <CarChoice className="choice-title" />
            </Around>
          </h2>
        </div>

        <fieldset ref={places} className="trips-places">
          <legend className="sr-only">{text.destination}</legend>
          <div>
            {trips.map(({ id, name, km, photo }) => (
              <label key={id}>
                <input
                  type="radio"
                  name="destination"
                  value={id}
                  checked={id === trip.id}
                  autoComplete="off"
                  onChange={() => goTo(id)}
                  className="sr-only"
                />
                <Photo
                  src={photo.src}
                  alt=""
                  sizes="(width < 48rem) 200px, 240px"
                  style={{
                    objectPosition: photo.focus
                      .map((share) => `${share * 100}%`)
                      .join(" "),
                  }}
                />
                <span className="trips-place-name">
                  <span className="font-medium">{name}</span>
                  <span>{plans.get(id)!.gap ? text.notYet : say.km(km)}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="trips-panel panel">
          <dl className="trips-facts">
            <Fact label={journeyText.distance} more={trip.road}>
              {say.km(trip.km)}
            </Fact>
            {gap ? (
              <Fact
                label={text.stretch}
                more={fill(text.impossible, car.name)}
                warning
              >
                {say.km(gap.km)}
              </Fact>
            ) : (
              <>
                <Fact
                  label={journeyText.charging}
                  more={stops.length ? say.stops(stops.length) : text.none}
                >
                  {say.time(minutesOf(plan))}
                </Fact>
                <Fact label={journeyText.arrival} more={text.full}>
                  {say.level(plan.arrive)}
                </Fact>
              </>
            )}
            <Fact label={text.highest} more={text.above}>
              {say.metres(trip.highest.metres)}
            </Fact>
          </dl>

          <div className={needsWords ? "trips-answer" : "sr-only"}>
            <p aria-live="polite" className="type-lead text-white">
              {answer}
            </p>
            {other && (
              <button
                type="button"
                onClick={() => drive(other.id)}
                className={textAction}
              >
                {fill(text.withOther, other.name)}
              </button>
            )}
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
          />

          {stops.length > 0 && (
            <ol className="trips-stops">
              {stops.map(({ id, name, query, charging, remarks }, index) => (
                <li key={id}>
                  <span aria-hidden="true" className="trips-stop-number">
                    {say.number(index + 1)}
                  </span>
                  <span className="min-w-0 grow">
                    <span className="font-medium">{name}</span>
                    <span className="block text-[0.9375rem] text-white/80">
                      {[charging, ...remarks].filter(Boolean).join(". ")}
                    </span>
                  </span>
                  <button
                    type="button"
                    aria-label={`${name}${comma[locale]}${text.onMap}`}
                    onClick={() => showInNetwork(query, { pick: true })}
                    className="trips-stop-map"
                  >
                    <MapPinnedIcon
                      aria-hidden="true"
                      className="size-4.5"
                      strokeWidth={1.5}
                    />
                    <span>{text.onMap}</span>
                  </button>
                </li>
              ))}
            </ol>
          )}

          <div className="trips-foot">
            <div className="trips-actions">
              <DirectionsAction />
              <ShareTrip />
            </div>
            <p className="type-note text-white/75">
              {skipped.length > 0 && (
                <>
                  {text.skipped}: {skipped.join(comma[locale])}.{" "}
                </>
              )}
              {text.note}
            </p>
          </div>
        </div>

        <p className="trips-place type-note text-white/75">
          <MapPinIcon
            aria-hidden="true"
            className="mt-0.75 size-3.5 shrink-0"
            strokeWidth={1.75}
          />
          {trip.photo.place}
        </p>
      </div>
    </>
  );
}

function Fact({
  label,
  more,
  warning = false,
  children,
}: {
  label: string;
  more: string;
  warning?: boolean;
  children: string;
}) {
  return (
    <div data-warning={warning}>
      <dt className="field-label">{label}</dt>
      <dd className="figure">
        <Amount>{children}</Amount>
      </dd>
      <dd className="type-note text-white/75">{more}</dd>
    </div>
  );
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
  say: Say;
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
