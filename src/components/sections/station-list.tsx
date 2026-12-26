import { useId } from "react";

import { ArrowOut, BoltSolid } from "@/components/icons";
import type { Content, Counted, Locale } from "@/content/types";
import { fill, formatCount, formatNumber } from "@/lib/format";
import {
  isFast,
  kmDigits,
  strongest,
  type CityView,
  type StationView,
} from "@/lib/stations";
import { cn } from "@/lib/utils";

/** How many stations a city shows before somebody asks for all of them. */
export const SHORT_LIST = 5;

/** A city that opens to its stations. Without scripts all of them are open. */
export function CityStations({
  city,
  stations,
  open,
  showAll,
  keep,
  row,
  onToggle,
  onShowAll,
  onHint,
  counted,
  text,
  locale,
}: {
  city: CityView;
  stations: StationView[];
  open: boolean;
  showAll: boolean;
  /** Stays in the short list too. */
  keep: string | null;
  row: (station: StationView) => React.ReactNode;
  onToggle: () => void;
  onShowAll: () => void;
  onHint: (on: boolean) => void;
  counted: Counted;
  text: Content["network"];
  locale: Locale;
}) {
  const listId = useId();
  const listed = stations.filter(
    ({ id }, index) => showAll || index < SHORT_LIST || id === keep,
  );

  return (
    <li data-city={city.id} className="border-t border-white/12 last:border-b">
      <h3 className="city-heading">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          onClick={onToggle}
          onPointerEnter={() => onHint(true)}
          onPointerLeave={() => onHint(false)}
          onFocus={() => onHint(true)}
          onBlur={() => onHint(false)}
          className="group flex h-15 w-full items-center gap-3 text-start -outline-offset-2"
        >
          <span className="grow text-2xl font-medium tracking-[-0.03em] underline-offset-6 group-hover:underline fa:text-[1.375rem]">
            {city.name}
          </span>
          <span className="text-[0.9375rem] tracking-tight text-white/70">
            {formatCount(stations.length, counted, locale)}
          </span>
          <svg
            viewBox="0 0 18 18"
            aria-hidden="true"
            className="size-4.5 stroke-volt stroke-[1.6]"
          >
            <path d="M2 9h14" />
            <path
              d="M9 2v14"
              className="origin-center transition-[scale] duration-300 group-aria-expanded:scale-y-0"
            />
          </svg>
        </button>
      </h3>

      <ul id={listId} data-open={open} className="city-stations">
        {open
          ? listed.map(row)
          : city.stations.map((station) => (
              <li key={station.id} className="py-2">
                <p className="text-lg leading-6.5">{station.name}</p>
                <p className="text-[0.9375rem] leading-6 text-white/70">
                  {station.address}
                </p>
              </li>
            ))}
      </ul>

      {open && listed.length < stations.length && (
        <button
          type="button"
          onClick={onShowAll}
          className="mt-1 mb-5 ms-10 rounded-sm text-base font-medium tracking-tight underline decoration-1 underline-offset-6"
        >
          {fill(text.showAll, formatCount(stations.length, counted, locale))}
        </button>
      )}
    </li>
  );
}

export function StationRow({
  station,
  city,
  km,
  open,
  onToggle,
  onHint,
  text,
  units,
  locale,
}: {
  station: StationView;
  /** Its name, where stations of several cities are listed. */
  city?: string;
  km: number | null;
  open: boolean;
  onToggle: () => void;
  onHint: (on: boolean) => void;
  text: Content["network"];
  units: Content["units"];
  locale: Locale;
}) {
  const detailsId = useId();
  const kw = strongest(station);
  const separator = locale === "fa" ? "، " : ", ";
  const address = city
    ? locale === "fa"
      ? city + separator + station.address
      : station.address + separator + city
    : station.address;

  return (
    <li
      data-station={station.id}
      className="border-t border-white/8 first:border-t-0"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={onToggle}
        onPointerEnter={() => onHint(true)}
        onPointerLeave={() => onHint(false)}
        onFocus={() => onHint(true)}
        onBlur={() => onHint(false)}
        className="group flex w-full gap-3 py-3 text-start -outline-offset-2"
      >
        <span
          className={cn(
            "mt-px grid size-7 shrink-0 place-items-center rounded-full border",
            isFast(station)
              ? "border-volt bg-volt text-black"
              : "border-white/30 text-white",
          )}
        >
          <BoltSolid className="size-3.5" />
        </span>
        <span className="grow">
          <span className="flex justify-between gap-4">
            <span className="text-lg leading-6.5 font-medium tracking-[-0.02em] underline-offset-4 group-hover:underline group-aria-expanded:text-volt fa:text-[1.0625rem] fa:leading-7">
              {station.name}
            </span>
            <span className="shrink-0 text-base leading-6.5 tracking-tight tabular-nums fa:leading-7">
              {km !== null
                ? fill(units.km, kmDigits(km, locale))
                : kw > 0 && fill(units.kw, formatNumber(kw, locale))}
            </span>
          </span>
          <span className="mt-0.5 block text-[0.9375rem] leading-5.5 tracking-tight text-white/70 fa:leading-6.5 text-pretty">
            {address}
          </span>
        </span>
      </button>

      <StationDetails
        id={detailsId}
        station={station}
        hidden={!open}
        text={text}
        units={units}
        locale={locale}
      />
    </li>
  );
}

function StationDetails({
  id,
  station,
  hidden,
  text: { details, plugs: plugNames },
  units,
  locale,
}: {
  id: string;
  station: StationView;
  hidden: boolean;
  text: Content["network"];
  units: Content["units"];
  locale: Locale;
}) {
  const { plugs, operator, hours, access, approximate } = station;
  const hour = (value: number) => formatNumber(value, locale);

  return (
    <div id={id} hidden={hidden} className="ps-10 pb-5">
      <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
        <Detail label={details.plugs} wide>
          {plugs.length === 0 && details.plugsUnknown}
          {plugs.length > 0 && (
            <ul className="grid grid-cols-[auto_auto_1fr] gap-x-5">
              {plugs.map(([kind, kw, count], index) => (
                <li key={index} className="contents">
                  <bdi>{plugNames[kind]}</bdi>
                  <span className="tabular-nums">
                    {kw && fill(units.kw, formatNumber(kw, locale))}
                  </span>
                  <span className="text-end font-normal text-white/70">
                    {count && formatCount(count, details.plugCount, locale)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Detail>
        <Detail label={details.operator}>
          {operator ?? details.operatorUnknown}
        </Detail>
        {hours && (
          <Detail label={details.hours}>
            {hours === "always"
              ? details.allDay
              : fill(details.fromTo, hour(hours[0]), hour(hours[1]))}
          </Detail>
        )}
        {access && (
          <Detail label={details.access}>
            {access === "customers" ? details.customers : details.privateCars}
          </Detail>
        )}
      </dl>
      {approximate && (
        <p className="mt-3 text-[0.9375rem] leading-6 tracking-tight text-white/70">
          {details.approximate}
        </p>
      )}
      <a
        href={directionsTo(station)}
        target="_blank"
        rel="noreferrer"
        className="glass mt-4 inline-flex h-11 items-center gap-2 rounded-full px-4.5 text-[0.9375rem] font-medium tracking-tight transition-colors duration-200 hover:border-white/30"
      >
        {details.directions}
        <span className="sr-only">({details.newTab})</span>
        <ArrowOut className="size-3" />
      </a>
    </div>
  );
}

function Detail({
  label,
  wide = false,
  children,
}: {
  label: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("tracking-tight", wide && "col-span-2")}>
      <dt className="text-sm leading-5.5 text-white/70">{label}</dt>
      <dd className="text-base leading-6.5 font-medium">{children}</dd>
    </div>
  );
}

/** Where the exact spot is not known, the map service looks for the name. */
function directionsTo({ at, approximate, name, address }: StationView) {
  const goal = approximate ? `${name}, ${address}` : at.join(",");
  const query = new URLSearchParams({ api: "1", destination: goal });
  return `https://www.google.com/maps/dir/?${query}`;
}
