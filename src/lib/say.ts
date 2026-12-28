import type { Content, Locale } from "@/content/types";
import { fill, formatCount, formatNumber } from "@/lib/format";
import type { Stop } from "@/lib/trip";

export type Say = ReturnType<typeof sayIn>;

/** Numbers as the trips say them: roughly, since all of them are estimates. */
export function sayIn({
  stop: stopText,
  stops: stopsText,
  units,
  locale,
}: {
  stop: Content["trips"]["stop"];
  stops: Content["trips"]["stops"];
  units: Content["units"];
  locale: Locale;
}) {
  const number = (value: number) => formatNumber(value, locale);
  const level = (value: number) =>
    fill(units.percent, number(Math.round(value)));

  function time(minutes: number) {
    const rounded = minutes && Math.max(5, Math.round(minutes / 5) * 5);
    const hours = Math.floor(rounded / 60);
    const rest = rounded % 60;
    if (!hours) return fill(units.minutes, number(rest));
    if (!rest) return fill(units.hours, number(hours));
    return fill(units.hoursAndMinutes, number(hours), number(rest));
  }

  return {
    number,
    level,
    time,
    kw: (value: number) => fill(units.kw, number(value)),
    kwh: (value: number) => fill(units.kwh, number(value)),
    km: (value: number) => fill(units.km, number(Math.round(value))),
    aboutKm: (value: number) =>
      fill(units.km, number(Math.max(5, Math.round(value / 5) * 5))),
    metres: (value: number) =>
      fill(units.metres, number(Math.round(value / 10) * 10)),
    stops: (count: number) => formatCount(count, stopsText, locale),
    stop: ({ arrive, leave, minutes }: Stop) =>
      fill(stopText, level(arrive), level(leave), time(minutes)),
  };
}
