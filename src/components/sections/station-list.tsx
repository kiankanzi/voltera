import { Fragment, useId } from "react";

import { ArrowOut } from "@/components/icons";
import { StationMark } from "@/components/sections/station-mark";
import type { Content, Counted, Locale } from "@/content/types";
import { comma, fill, formatCount, formatNumber } from "@/lib/format";
import {
  isFast,
  kmDigits,
  strongest,
  type AreaView,
  type StationView,
} from "@/lib/stations";
import { cn } from "@/lib/utils";

/** How many stations an area shows before somebody asks for all of them. */
export const SHORT_LIST = 5;

/** The address with its city or town, unless it is in there already. */
function addressIn(place: string | undefined, address: string, locale: Locale) {
  if (!place || address.includes(place)) return address;
  const parts = locale === "fa" ? [place, address] : [address, place];
  return parts.join(comma[locale]);
}

/** An area that opens to its stations. Without scripts all of them are open. */
export function AreaStations({
  area,
  heading,
  stations,
  count,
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
  area: AreaView;
  /** What this area and those after it are. */
  heading?: string;
  stations: StationView[];
  /** Without those that are not open. */
  count: number;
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
  const counts = formatCount(count, counted, locale);
  const listed = stations.filter(
    ({ id }, index) => showAll || index < SHORT_LIST || id === keep,
  );

  return (
    <>
      {heading && (
        <li className="border-t border-white/12 pt-9 pb-3 text-[0.9375rem] leading-6 tracking-tight text-white/70">
          {heading}
        </li>
      )}
      <li
        data-area={area.id}
        className="border-t border-white/12 last:border-b"
      >
        <h3 className="area-heading">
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
            <span
              className={cn(
                "grow font-medium underline-offset-6 group-hover:underline",
                area.isCity
                  ? "text-2xl tracking-[-0.03em] fa:text-[1.375rem]"
                  : "text-xl tracking-[-0.025em] fa:text-[1.1875rem]",
              )}
            >
              {area.name}
            </span>
            <span className="text-[0.9375rem] tracking-tight whitespace-nowrap text-white/70">
              {counts}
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

        <ul id={listId} data-open={open} className="area-stations">
          {open
            ? listed.map(row)
            : area.stations.map((station) => (
                <li key={station.id} className="py-2">
                  <p className="text-lg leading-6.5">{station.name}</p>
                  <p className="text-[0.9375rem] leading-6 text-white/70">
                    {addressIn(station.town, station.address, locale)}
                    {comma[locale]}
                    {text.status[station.status].name}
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
            {fill(text.showAll, counts)}
          </button>
        )}
      </li>
    </>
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
        className="group grid w-full grid-cols-[1.75rem_1fr_auto] gap-x-3 py-3 text-start tracking-tight -outline-offset-2"
      >
        <span className="grid h-7 place-items-center">
          <StationMark status={station.status} fast={isFast(station)} />
        </span>
        <span className="text-lg leading-6.5 font-medium tracking-[-0.02em] underline-offset-4 group-hover:underline group-aria-expanded:text-volt fa:text-[1.0625rem] fa:leading-7">
          {station.name}
        </span>
        <span className="text-end text-base leading-6.5 tabular-nums fa:leading-7">
          {km !== null
            ? fill(units.km, kmDigits(km, locale))
            : kw > 0 && fill(units.kw, formatNumber(kw, locale))}
        </span>
        <span className="col-start-2 mt-0.5 text-[0.9375rem] leading-5.5 text-pretty text-white/70 fa:leading-6.5">
          {addressIn(station.town ?? city, station.address, locale)}
        </span>
        <span className="mt-0.5 text-end text-[0.8125rem] leading-5.5 text-white/70 fa:leading-6.5">
          {text.status[station.status].name}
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
  text: { details, plugs: plugNames, status: statuses },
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
  const { plugs, operator, hours, access, approximate, sources } = station;
  const hour = (value: number) => formatNumber(value, locale);

  return (
    <div id={id} hidden={hidden} className="ps-10 pb-6">
      <dl>
        <Detail label={details.plugs}>
          {plugs.length === 0 && details.plugsUnknown}
          {plugs.length > 0 && (
            <ul className="grid grid-cols-[auto_auto_1fr] gap-x-5">
              {plugs.map(([kind, kw, count], index) => (
                <li key={index} className="contents">
                  <bdi>{plugNames[kind]}</bdi>
                  {kw ? (
                    <>
                      <span className="tabular-nums">
                        {fill(units.kw, formatNumber(kw, locale))}
                      </span>
                      <span className="text-end font-normal whitespace-nowrap text-white/70">
                        {count && formatCount(count, details.plugCount, locale)}
                      </span>
                    </>
                  ) : (
                    <span className="col-span-2 font-normal">
                      {units.kwUnknown}
                      {count &&
                        comma[locale] +
                          formatCount(count, details.plugCount, locale)}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Detail>
      </dl>

      <ul className="mt-4 flex flex-wrap gap-2">
        {directionsTo(station).map(({ map, href }) => (
          <li key={map}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="glass inline-flex h-11 items-center gap-2 rounded-full px-4 text-[0.9375rem] font-medium tracking-tight transition-colors duration-200 hover:border-white/30"
            >
              {fill(details.directionsWith, details.maps[map])}
              <span className="sr-only">({details.newTab})</span>
              <ArrowOut className="size-3" />
            </a>
          </li>
        ))}
      </ul>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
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
        <Detail label={details.status} wide>
          {statuses[station.status].name}
          <span className="block text-[0.9375rem] leading-6 font-normal text-white/80">
            {statuses[station.status].meaning}{" "}
            {station.checked && `${fill(details.checked, station.checked)}.`}
          </span>
        </Detail>
        <Detail label={details.sources} wide>
          {sources.map(({ label, href }, index) => (
            <Fragment key={href}>
              {index > 0 && comma[locale]}
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm font-normal underline decoration-white/40 decoration-1 underline-offset-4 hover:decoration-white"
              >
                {label}
                <span className="sr-only"> ({details.newTab})</span>
              </a>
            </Fragment>
          ))}
        </Detail>
      </dl>
      {[station.note, approximate && details.approximate]
        .filter(Boolean)
        .map((note) => (
          <p
            key={note as string}
            className="mt-3 text-[0.9375rem] leading-6 tracking-tight text-white/80"
          >
            {note}
          </p>
        ))}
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

type MapName = keyof Content["network"]["details"]["maps"];

/**
 * Where the exact spot is not known, the map service has to look for the name.
 * Balad only takes a position.
 */
function directionsTo({ at, approximate, name, address }: StationView) {
  const google = new URLSearchParams({
    api: "1",
    destination: approximate ? `${name}, ${address}` : at.join(","),
  });
  const links: { map: MapName; href: string }[] = [
    { map: "google", href: `https://www.google.com/maps/dir/?${google}` },
  ];
  if (approximate) return links;

  const [latitude, longitude] = at.map(String);
  const balad = new URLSearchParams({ latitude, longitude, zoom: "16.5" });
  links.unshift({
    map: "balad",
    href: `https://balad.ir/location?${balad}`,
  });
  return links;
}
