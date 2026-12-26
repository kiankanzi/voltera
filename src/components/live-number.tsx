"use client";

import { useEffect, useRef } from "react";

import { useScene } from "@/components/scene";

/** A number that runs from one value to another over part of a pinned scene. */
export function LiveNumber({
  from,
  to,
  start,
  end,
  digits = 0,
}: {
  from: number;
  to: number;
  /** Stretch of the scene's `pin` progress, each 0 to 1. */
  start: number;
  end: number;
  digits?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const { listen } = useScene();

  useEffect(
    () =>
      listen(({ pin }) => {
        const share = Math.min(1, Math.max(0, (pin - start) / (end - start)));
        ref.current!.textContent = (from + (to - from) * share).toFixed(digits);
      }),
    [listen, from, to, start, end, digits],
  );

  return (
    <span ref={ref} className="tabular-nums">
      {from.toFixed(digits)}
    </span>
  );
}
