"use client";

import {
  ClockFadingIcon,
  EvChargerIcon,
  SearchIcon,
  XIcon,
} from "lucide-react";
import Image from "next/image";
import {
  useId,
  useRef,
  useState,
  type ComponentType,
  type SVGProps,
} from "react";
import { flushSync } from "react-dom";

import map from "@/assets/network-map.webp";
import {
  Bolt,
  BoltSolid,
  PinOnGround,
  WarningSolid,
  WrenchSolid,
} from "@/components/icons";
import { network, type Station, type StationStatus } from "@/content/site";
import { milesBetween, projectToMap, type Position } from "@/lib/geo";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
type FilterId = (typeof network.filters)[number]["id"];

const FAST_KW = 150;
const SHORT_LIST = 4;

const filterIcons: Record<FilterId, Icon> = {
  nearby: PinOnGround,
  available: EvChargerIcon,
  fast: Bolt,
  anytime: ClockFadingIcon,
};

/** "Nearby" sorts the list instead of narrowing it down. */
const filterTests: Record<FilterId, (station: Station) => boolean> = {
  nearby: () => true,
  available: (station) => station.free > 0,
  fast: (station) => station.power >= FAST_KW,
  anytime: (station) => station.hours === null,
};

const statusIcons: Record<StationStatus, Icon> = {
  available: BoltSolid,
  maintenance: WrenchSolid,
  offline: WarningSolid,
};

const statusColors: Record<StationStatus, string> = {
  available: "var(--color-available)",
  maintenance: "var(--color-maintenance)",
  offline: "var(--color-offline)",
};

const statusColor = (status: StationStatus) =>
  ({ "--status": statusColors[status] }) as React.CSSProperties;

/** Search, filters and list next to a map that travels to the chosen station. */
export function StationFinder({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<readonly FilterId[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const { position, state: locationState, ...location } = useLocation();
  const mapView = useRef<HTMLDivElement>(null);
  const searchField = useRef<HTMLInputElement>(null);
  const rows = useRef<HTMLUListElement>(null);

  const miles = (station: Station) =>
    position ? milesBetween(position, station) : 0;
  const search = query.trim().toLowerCase();
  const results = network.stations
    .filter((station) =>
      `${station.city}, ${station.region}`.toLowerCase().includes(search),
    )
    .filter((station) => filters.every((id) => filterTests[id](station)))
    .sort((a, b) => miles(a) - miles(b));
  const chosen = results.some(({ city }) => city === picked) ? picked : null;
  const list = results.filter(
    ({ city }, index) => showAll || index < SHORT_LIST || city === chosen,
  );

  function choose(city: string) {
    setPicked(city);
    mapView.current?.scrollIntoView({ block: "nearest" });
  }

  function toggle(city: string) {
    if (city === chosen) setPicked(null);
    else choose(city);
  }

  /* The buttons for these four disappear, so the focus moves on. */

  function showWholeMap() {
    const row = rows.current?.querySelector<HTMLElement>(
      "[aria-expanded=true]",
    );
    setPicked(null);
    row?.focus({ preventScroll: true });
  }

  function showWholeList() {
    flushSync(() => setShowAll(true));
    const row = rows.current?.children[SHORT_LIST];
    row?.querySelector("button")?.focus({ preventScroll: true });
  }

  function clearSearch() {
    setQuery("");
    searchField.current?.focus({ preventScroll: true });
  }

  function clearAll() {
    flushSync(startOver);
    const row = rows.current?.children[0];
    row?.querySelector("button")?.focus({ preventScroll: true });
  }

  function toggleFilter(id: FilterId) {
    if (id !== "nearby") {
      setFilters((active) =>
        active.includes(id)
          ? active.filter((other) => other !== id)
          : [...active, id],
      );
    } else if (position) {
      location.forget();
    } else {
      location.ask((found) => {
        const nearest = network.stations.reduce((best, station) =>
          milesBetween(found, station) < milesBetween(found, best)
            ? station
            : best,
        );
        startOver();
        choose(nearest.city);
      });
    }
  }

  function startOver() {
    setQuery("");
    setFilters([]);
  }

  return (
    <div className="finder shell flex flex-col pt-24 pb-10 lg:min-h-svh lg:pt-27 lg:pb-9">
      {children}

      <form
        role="search"
        className="mt-7 lg:w-(--finder)"
        onSubmit={(event) => {
          event.preventDefault();
          if (results.length) choose(results[0].city);
        }}
      >
        <label className="glass flex h-14 items-center gap-3 rounded-full pr-2 pl-5 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-3 has-[input:focus-visible]:outline-ring">
          <SearchIcon className="size-5 shrink-0" strokeWidth={1.6} />
          <span className="sr-only">{network.search}</span>
          <input
            ref={searchField}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={network.search}
            autoComplete="off"
            enterKeyHint="search"
            className="h-full min-w-0 grow bg-transparent text-lg tracking-tight outline-none placeholder:text-white/70 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear the search"
              onClick={clearSearch}
              className="grid size-10 place-items-center rounded-full hover:bg-white/10"
            >
              <XIcon className="size-4.5" strokeWidth={1.6} />
            </button>
          )}
        </label>

        <div
          role="group"
          aria-label="Filters"
          className="mt-3 flex flex-wrap gap-2"
        >
          {network.filters.map(({ id, label }) => {
            const Icon = filterIcons[id];
            const pressed =
              id === "nearby" ? position !== null : filters.includes(id);
            return (
              <button
                key={id}
                type="button"
                aria-pressed={pressed}
                onClick={() => toggleFilter(id)}
                className="glass flex h-11 items-center gap-1.5 rounded-full pr-3.5 pl-2.5 text-sm tracking-tight whitespace-nowrap md:gap-2 md:pr-4 md:pl-3 md:text-[0.9375rem] transition-colors duration-200 hover:border-white/30 aria-pressed:border-volt aria-pressed:bg-volt aria-pressed:bg-none aria-pressed:text-black"
              >
                <Icon className="size-4.5" strokeWidth={1.5} />
                {label}
              </button>
            );
          })}
        </div>
      </form>

      <div
        ref={mapView}
        className="map-view mt-4 scroll-mt-4 scroll-mb-28 lg:mt-0"
      >
        <StationMap chosen={chosen} matches={results} onChoose={toggle} />
      </div>

      <div className="lg:mt-6 lg:w-(--finder)">
        <div className="flex min-h-6 items-baseline justify-between gap-6 text-[0.9375rem] leading-6 tracking-tight">
          <p role="status" className="text-white/70">
            {locationState === "asking" && network.locating}
            {locationState === "failed" && network.notLocated}
            {locationState === "found" && network.nearestFirst}
            {locationState === "off" &&
              `${results.length} of ${network.stations.length} stations`}
          </p>
          {chosen && (
            <button
              type="button"
              onClick={showWholeMap}
              className="shrink-0 rounded-sm font-medium underline decoration-1 underline-offset-4"
            >
              {network.wholeMap}
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/12 pt-5 text-lg tracking-tight">
            {network.noResults}
            <button
              type="button"
              onClick={clearAll}
              className="rounded-sm font-medium underline decoration-1 underline-offset-4"
            >
              {network.reset}
            </button>
          </p>
        ) : (
          <ul ref={rows} aria-label={network.listLabel} className="mt-2.5">
            {list.map((station) => (
              <StationRow
                key={station.city}
                station={station}
                miles={position ? miles(station) : null}
                open={station.city === chosen}
                onToggle={() => toggle(station.city)}
              />
            ))}
          </ul>
        )}

        {results.length > list.length && (
          <button
            type="button"
            onClick={showWholeList}
            className="mt-4 rounded-sm text-lg font-medium tracking-tight underline decoration-1 underline-offset-4"
          >
            {network.showAll} {results.length}
          </button>
        )}
      </div>
    </div>
  );
}

function StationRow({
  station,
  miles,
  open,
  onToggle,
}: {
  station: Station;
  miles: number | null;
  open: boolean;
  onToggle: () => void;
}) {
  const detailsId = useId();
  const { city, region, status, free, total, power, hours } = station;
  const { details } = network;

  return (
    <li
      style={statusColor(status)}
      className="border-t border-white/12 last:border-b"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={onToggle}
        className="group flex w-full items-center gap-4 py-3 text-left -outline-offset-2"
      >
        <span className="size-2.5 shrink-0 rounded-full bg-(--status)" />
        <span className="grow">
          <span className="block text-xl leading-6 font-medium tracking-[-0.025em] underline-offset-4 group-hover:underline">
            {city}, {region}
          </span>
          <span className="block text-[0.9375rem] leading-5 tracking-tight text-white/70">
            {status === "available"
              ? `${free} of ${total} chargers free`
              : network.statusLabels[status]}
          </span>
        </span>
        <span className="text-right text-lg tracking-tight tabular-nums">
          {miles === null
            ? `${power} kW`
            : `${Math.round(miles).toLocaleString("en-US")} mi`}
        </span>
      </button>

      <dl
        id={detailsId}
        hidden={!open}
        className="station-details grid grid-cols-2 gap-x-4 gap-y-3 pb-5 pl-6.5"
      >
        <Detail label={details.chargers}>
          {free} of {total}
        </Detail>
        <Detail label={details.power}>Up to {power} kW</Detail>
        <Detail label={details.hours}>{hours ?? details.alwaysOpen}</Detail>
        <Detail label={details.price}>{network.price}</Detail>
      </dl>
    </li>
  );
}

function Detail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="tracking-tight">
      <dt className="text-sm leading-5 text-white/70">{label}</dt>
      <dd className="text-lg leading-6 font-medium">{children}</dd>
    </div>
  );
}

/* ---------------------------------------------------------------- map */

/** The middle of the stations, as a share of the map. */
const OVERVIEW = { x: 50.5, y: 48.5 };

const placed = network.stations.map((station) => ({
  station,
  ...projectToMap(station.lon, station.lat),
}));

const place = (city: string) =>
  placed.find(({ station }) => station.city === city)!;

/** Each leg bends a little, like a road that follows the globe. */
const routes = network.routes.map((stops) =>
  stops
    .map((city, index) => {
      const to = place(city);
      if (index === 0) return `M${to.x} ${to.y}`;
      const from = place(stops[index - 1]);
      const bendX = (from.x + to.x) / 2 + (to.y - from.y) * 0.09;
      const bendY = (from.y + to.y) / 2 - (to.x - from.x) * 0.09;
      return `Q${bendX} ${bendY} ${to.x} ${to.y}`;
    })
    .join(""),
);

function StationMap({
  chosen,
  matches,
  onChoose,
}: {
  chosen: string | null;
  matches: Station[];
  onChoose: (city: string) => void;
}) {
  const [wasClose, setWasClose] = useState(false);
  if (chosen && !wasClose) setWasClose(true);

  const look = chosen ? place(chosen) : OVERVIEW;

  return (
    <>
      <div className="map-drift">
        <div
          className="map"
          style={
            {
              "--look-x": look.x / 100,
              "--look-y": look.y / 100,
              "--zoom": chosen ? "var(--near)" : 1,
            } as React.CSSProperties
          }
        >
          <Image
            src={map}
            alt={network.mapAlt}
            fill
            sizes="(width < 64rem) 106vw, 72vw"
          />
          {/* the same map in full size, once somebody looks closer */}
          {wasClose && <Image src={map} alt="" fill sizes="240vw" />}

          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 size-full"
          >
            {routes.map((path) => (
              <path key={path} d={path} pathLength="1" className="map-route" />
            ))}
          </svg>

          {placed.map(({ station, x, y }, index) => {
            const Icon = statusIcons[station.status];
            return (
              <button
                key={station.city}
                type="button"
                // The list has the same stations in the tab order.
                tabIndex={-1}
                aria-label={`${station.city} on the map`}
                data-chosen={station.city === chosen}
                data-match={matches.includes(station)}
                onClick={() => onChoose(station.city)}
                className="station"
                style={
                  {
                    ...statusColor(station.status),
                    left: `${x}%`,
                    top: `${y}%`,
                    "--i": index,
                  } as React.CSSProperties
                }
              >
                <span className="station-halo" />
                <span className="station-core">
                  <Icon />
                </span>
                <span className="station-label">{station.city}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div aria-hidden="true" className="map-shade" />

      <p className="glass absolute top-4 right-(--gutter) rounded-full px-4.25 py-2 text-[0.9375rem] leading-5 tracking-tight max-lg:left-(--gutter) max-lg:right-auto lg:top-27">
        {network.mapLabel}
      </p>
    </>
  );
}

/* ---------------------------------------------------------------- location */

type LocationState = "off" | "asking" | "found" | "failed";

/** The visitor's position. It is used on this page only and never sent. */
function useLocation() {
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
        const found = { lon: coords.longitude, lat: coords.latitude };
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
