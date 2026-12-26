"use client";

import { useSyncExternalStore } from "react";

import type { CarId } from "@/content/cars";

const FIRST: CarId = "avatr11";

let chosen: CarId = FIRST;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function choose(car: CarId) {
  chosen = car;
  listeners.forEach((listener) => listener());
}

/** The visitor's car. Whoever names it once finds it all over the page. */
export function useCar() {
  const car = useSyncExternalStore(
    subscribe,
    () => chosen,
    () => FIRST,
  );
  return [car, choose] as const;
}
