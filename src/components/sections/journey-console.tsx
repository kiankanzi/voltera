"use client";

import type { CSSProperties, ReactNode } from "react";

import { Action } from "@/components/action";
import { Amount } from "@/components/amount";
import { Choice } from "@/components/choice";
import { useJourney } from "@/components/journey";
import { tripAnchor } from "@/lib/anchors";
import { fill } from "@/lib/format";
import { cn } from "@/lib/utils";
import { minutesOf, type Stop } from "@/lib/trip";

/** Where to, in which car, and what that means, at the foot of the first screen. */
export function JourneyConsole() {
  const { trip, trips, goTo, plan, say, text, tripText } = useJourney();
  const { gap } = plan;

  return (
    <section aria-label={text.label} className="console panel">
      <div className="console-fields">
        <Field label={text.destination}>
          <Choice
            label={text.destination}
            options={trips}
            value={trip.id}
            onChange={goTo}
          />
        </Field>
        <Field label={text.car}>
          <CarChoice />
        </Field>
      </div>

      <dl className="console-facts" aria-live="polite">
        <Fact label={text.distance}>{say.km(trip.km)}</Fact>
        <Fact label={text.charging}>
          {gap ? tripText.notYet : say.time(minutesOf(plan))}
        </Fact>
        <Fact label={text.arrival}>
          {gap ? tripText.notYet : say.level(plan.arrive)}
        </Fact>
      </dl>

      <Action
        href={`#${tripAnchor(trip.id)}`}
        tone="glass"
        className="console-action"
      >
        {text.plan}
      </Action>

      <RouteLine />
    </section>
  );
}

/** The car of the page, wherever somebody may want to change it. */
export function CarChoice({ className }: { className?: string }) {
  const { car, cars, drive, say, text } = useJourney();
  return (
    <Choice
      label={text.car}
      options={cars.map(({ id, name, kwh }) => ({
        id,
        name,
        detail: fill(text.battery, say.kwh(kwh)),
      }))}
      value={car.id}
      onChange={drive}
      className={className}
    />
  );
}

export function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("field", className)}>
      {/* The list next to it says the same. */}
      <span aria-hidden="true" className="field-label">
        {label}
      </span>
      {children}
    </div>
  );
}

export function Fact({ label, children }: { label: string; children: string }) {
  return (
    <div className="fact">
      <dt className="field-label">{label}</dt>
      <dd className="fact-value">
        <Amount>{children}</Amount>
      </dd>
    </div>
  );
}

/** Room for a name on the line, as a share of it. */
const NAME_ROOM = 0.17;

/** The stops whose names touch neither the one before nor an end. */
function withRoom(stops: Stop[], tripKm: number) {
  const named: Stop[] = [];
  let last = 0;
  for (const stop of stops) {
    const share = stop.km / tripKm;
    if (share - last < NAME_ROOM || 1 - share < NAME_ROOM) continue;
    named.push(stop);
    last = share;
  }
  return named;
}

/** The road with its stations, at their true distances. */
export function RouteLine() {
  const { trip, plan, stations, tripText } = useJourney();
  const { gap, stops } = plan;
  const at = (km: number) => ({ "--x": km / trip.km }) as CSSProperties;

  const named = withRoom(stops, trip.km);

  return (
    <div aria-hidden="true" className="route">
      <div
        key={`${trip.id}-${gap ? gap.start : "through"}`}
        className="route-track"
        style={
          {
            "--from": gap ? gap.start / trip.km : 1,
            "--to": gap ? (gap.start + gap.km) / trip.km : 1,
          } as CSSProperties
        }
      >
        <span className="route-light" />
        {gap && <span className="route-gap" />}
        <span className="route-end" style={at(0)} />
        {trip.stops.map(({ station, km }) => (
          <span
            key={station}
            className="route-stop"
            data-stop={stops.some((stop) => stop.station === station)}
            style={at(km)}
          />
        ))}
        <span className="route-end" data-far={!!gap} style={at(trip.km)} />
      </div>
      <div className="route-names">
        <span>{tripText.from}</span>
        {named.map(({ station, km }) => (
          <span key={station} className="route-place" style={at(km)}>
            {stations.find(({ id }) => id === station)!.name}
          </span>
        ))}
        <span>{trip.name}</span>
      </div>
    </div>
  );
}
