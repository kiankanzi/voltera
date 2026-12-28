"use client";

import { CheckIcon, NavigationIcon, Share2Icon } from "lucide-react";
import { useEffect, useState } from "react";

import { Action, actionStyle } from "@/components/action";
import { useJourney } from "@/components/journey";
import { tripAnchor } from "@/lib/anchors";
import { directionsHref } from "@/lib/directions";
import { fill } from "@/lib/format";

/** The trip in the map that somebody drives with. */
export function DirectionsAction({
  tone,
  className,
}: Pick<Parameters<typeof Action>[0], "tone" | "className">) {
  const { trip, plan, stations, start, text } = useJourney();
  const stops = plan.stops.map(
    (stop) => stations.find(({ id }) => id === stop.station)!.at,
  );

  return (
    <Action
      href={directionsHref({ from: start, to: trip.englishName, stops })}
      tone={tone}
      external
      className={className}
    >
      <NavigationIcon
        aria-hidden="true"
        className="size-4.5"
        strokeWidth={1.6}
      />
      {text.directions}
    </Action>
  );
}

/** How long it says that the address was copied. */
const SAID_MS = 4000;

/** Sends the trip with its car on, or copies its address where that cannot be. */
export function ShareTrip() {
  const { trip, car, tripText, text } = useJourney();
  const [said, setSaid] = useState<{ copied: boolean; text: string }>();

  useEffect(() => {
    if (!said?.copied) return;
    const timer = setTimeout(() => setSaid(undefined), SAID_MS);
    return () => clearTimeout(timer);
  }, [said]);

  async function share() {
    const { origin, pathname } = window.location;
    const url = `${origin}${pathname}?car=${car.id}#${tripAnchor(trip.id)}`;
    const [road, inCar] = tripText.title;
    const title = `${fill(road, trip.name)} ${fill(inCar, car.name)}`;

    // The list of apps is for phones. A computer copies.
    if (window.matchMedia("(pointer: coarse)").matches && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        // Closed without choosing an app.
        if ((error as Error).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setSaid({ copied: true, text: text.shared });
    } catch {
      setSaid({ copied: false, text: fill(text.notShared, url) });
    }
  }

  const Icon = said?.copied ? CheckIcon : Share2Icon;
  return (
    <>
      <button type="button" onClick={share} className={actionStyle("glass")}>
        <Icon aria-hidden="true" className="size-4.5" strokeWidth={1.6} />
        {text.share}
      </button>
      <p role="status" className="trips-said type-note">
        {said?.text}
      </p>
    </>
  );
}
