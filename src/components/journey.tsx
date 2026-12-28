"use client";

import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";

import type { CarId } from "@/content/cars";
import type { TripId } from "@/content/trips";
import type { Content, Locale } from "@/content/types";
import { tripAnchor } from "@/lib/anchors";
import type { CarView, JourneyData, TripView } from "@/lib/journey";
import { sayIn, type Say } from "@/lib/say";
import { planTrip, type Plan } from "@/lib/trip";

type Journey = JourneyData & {
  trip: TripView;
  car: CarView;
  /** What the chosen car makes of the chosen trip, and of every one. */
  plan: Plan;
  plans: Map<TripId, Plan>;
  /** A car that gets there, if the chosen one does not. */
  other?: CarView;
  goTo: (id: TripId) => void;
  drive: (id: CarId) => void;
  say: Say;
  text: Content["journey"];
  tripText: Content["trips"];
  units: Content["units"];
  locale: Locale;
};

const JourneyContext = createContext<Journey | null>(null);

export function useJourney() {
  return use(JourneyContext)!;
}

const KEY = "voltera-journey";

/** Some browsers keep nothing, for example in private windows. */
function remembered(): { car?: string; trip?: string } {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
}

function remember(choice: { car?: CarId; trip?: TripId }) {
  try {
    const all = { ...remembered(), ...choice };
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {}
}

/**
 * One car and one destination for the whole page: whoever chooses them in one
 * section finds them in all others, and again on the next visit.
 */
export function JourneyProvider({
  data,
  text,
  tripText,
  units,
  locale,
  children,
}: {
  data: JourneyData;
  text: Content["journey"];
  tripText: Content["trips"];
  units: Content["units"];
  locale: Locale;
  children: ReactNode;
}) {
  const { trips, cars, stations } = data;
  const [tripId, setTripId] = useState<TripId>("isfahan");
  const [carId, setCarId] = useState<CarId>("avatr11");

  const goTo = useCallback((id: TripId) => {
    setTripId(id);
    remember({ trip: id });
    // The address of the page names the trip that it shows, or none.
    const address = new URL(window.location.href);
    if (!address.hash.startsWith(`#${tripAnchor("" as TripId)}`)) return;
    address.hash = tripAnchor(id);
    if (address.href === window.location.href) return;
    history.replaceState(history.state, "", address);
  }, []);

  const drive = useCallback((id: CarId) => {
    setCarId(id);
    remember({ car: id });
    // A link with a car in it is about that one only until another is chosen.
    const address = new URL(window.location.href);
    if (!address.searchParams.has("car")) return;
    address.searchParams.delete("car");
    history.replaceState(history.state, "", address);
  }, []);

  // A link says which car and which trip. Without one it is the last choice.
  useEffect(() => {
    const linkedTrip = () => {
      const hash = window.location.hash.slice(1);
      return trips.find(({ id }) => tripAnchor(id) === hash);
    };
    const last = remembered();
    const linkedCar = new URLSearchParams(window.location.search).get("car");
    const car =
      cars.find(({ id }) => id === linkedCar) ??
      cars.find(({ id }) => id === last.car);
    const trip = linkedTrip() ?? trips.find(({ id }) => id === last.trip);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the server cannot know it
    if (car) setCarId(car.id);
    if (trip) setTripId(trip.id);

    function follow() {
      const linked = linkedTrip();
      // At once, so that the link leads to where the trip is then.
      if (linked) flushSync(() => goTo(linked.id));
    }
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [trips, cars, goTo]);

  const car = cars.find(({ id }) => id === carId)!;
  const trip = trips.find(({ id }) => id === tripId)!;
  const plans = useMemo(
    () => new Map(trips.map((one) => [one.id, planTrip(one, car, stations)])),
    [trips, car, stations],
  );
  const plan = plans.get(tripId)!;
  const other = useMemo(
    () =>
      plan.gap
        ? cars.find((one) => !planTrip(trip, one, stations).gap)
        : undefined,
    [plan, trip, cars, stations],
  );
  const say = useMemo(
    () => sayIn({ stop: tripText.stop, stops: tripText.stops, units, locale }),
    [tripText, units, locale],
  );

  const journey = useMemo(
    () => ({
      ...data,
      trip,
      car,
      plan,
      plans,
      other,
      goTo,
      drive,
      say,
      text,
      tripText,
      units,
      locale,
    }),
    [
      data,
      trip,
      car,
      plan,
      plans,
      other,
      goTo,
      drive,
      say,
      text,
      tripText,
      units,
      locale,
    ],
  );

  return <JourneyContext value={journey}>{children}</JourneyContext>;
}
