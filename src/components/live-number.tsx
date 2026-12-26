"use client";

import { useEffect, useMemo, useRef } from "react";

import { useScene } from "@/components/scene";
import type { Locale } from "@/content/types";
import { numberFormat } from "@/lib/format";

/** A number that runs from one value to another over part of a pinned scene. */
export function LiveNumber({
  from,
  to,
  start,
  end,
  digits = 0,
  locale,
}: {
  from: number;
  to: number;
  /** Stretch of the scene's `pin` progress, each 0 to 1. */
  start: number;
  end: number;
  digits?: number;
  locale: Locale;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const { listen } = useScene();
  const { format } = useMemo(
    () =>
      numberFormat(locale, {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      }),
    [locale, digits],
  );

  useEffect(
    () =>
      listen(({ pin }) => {
        const share = Math.min(1, Math.max(0, (pin - start) / (end - start)));
        ref.current!.textContent = format(from + (to - from) * share);
      }),
    [listen, format, from, to, start, end],
  );

  return (
    <span ref={ref} className="tabular-nums">
      {format(from)}
    </span>
  );
}
