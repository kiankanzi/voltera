import { useState } from "react";

import type { Position } from "@/lib/geo";

type LocationState = "off" | "asking" | "found" | "failed";

/** The visitor's position. It is used on this page only and never sent. */
export function useLocation() {
  const [state, setState] = useState<LocationState>("off");
  const [position, setPosition] = useState<Position | null>(null);

  function ask(onFound: (position: Position) => void) {
    if (!("geolocation" in navigator)) {
      setState("failed");
      return;
    }
    setState("asking");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const found: Position = [coords.latitude, coords.longitude];
        setPosition(found);
        setState("found");
        onFound(found);
      },
      () => setState("failed"),
      { timeout: 10_000, maximumAge: 600_000 },
    );
  }

  function forget() {
    setPosition(null);
    setState("off");
  }

  return { state, position, ask, forget };
}
