"use client";

import { SearchIcon, XIcon } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import { Bolt, PinOnGround } from "@/components/icons";
import {
  CityStations,
  SHORT_LIST,
  StationRow,
} from "@/components/sections/station-list";
import { StationMap } from "@/components/sections/station-map";
import type { MapArea } from "@/content/stations/maps";
import type { CityId } from "@/content/stations/types";
import type { Content, Locale } from "@/content/types";
import { fill, formatCount, formatNumber } from "@/lib/format";
import { kmBetween } from "@/lib/geo";
import { afterJump, moveTo, reveal } from "@/lib/list-scroll";
import {
  FAST_KW,
  hasWords,
  isFast,
  kmDigits,
  searchWords,
  type CityView,
  type StationView,
} from "@/lib/stations";
import { useLocation } from "@/lib/use-location";

/** Further away than this, the nearest station is no use to anybody. */
const NEARBY_KM = 150;

/**
 * Stations by city, next to a map that goes down into the city that is open
 * and on to the station that somebody picks. A search looks in all cities.
 */
export function StationFinder({
  cities,
  country,
  text,
  units,
  locale,
  children,
}: {
  cities: CityView[];
  country: MapArea;
  text: Content["network"];
  units: Content["units"];
  locale: Locale;
  children: React.ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [fastOnly, setFastOnly] = useState(false);
  const [openCity, setOpenCity] = useState<CityId | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [hinted, setHinted] = useState<string | null>(null);
  const location = useLocation();
  const { position } = location;
  const list = useRef<HTMLDivElement>(null);
  const searchField = useRef<HTMLInputElement>(null);

  const km = (station: StationView) =>
    position ? kmBetween(position, station.at) : 0;
  const byDistance = (a: StationView, b: StationView) => km(a) - km(b);

  const words = searchWords(query);
  const searching = words.length > 0;
  const groups = cities
    .map((city) => ({
      city,
      results: city.stations
        .filter(
          (station) =>
            (!fastOnly || isFast(station)) &&
            hasWords(
              `${city.name} ${station.name} ${station.address} ${station.operator ?? ""}`,
              words,
            ),
        )
        .sort(byDistance),
    }))
    .sort((a, b) =>
      a.results.length && b.results.length
        ? byDistance(a.results[0], b.results[0])
        : 0,
    );
  const results = groups.flatMap((group) => group.results).sort(byDistance);
  const chosen = results.find(({ id }) => id === picked) ?? null;

  const rowOf = (id: string) =>
    list.current!.querySelector<HTMLElement>(`[data-station="${id}"]`);
  const groupOf = (id: CityId) =>
    list.current!.querySelector<HTMLElement>(`[data-city="${id}"]`);

  /** Changes the list, but leaves `entry` where it is on the screen. */
  function holding(entry: HTMLElement | null, change: () => void) {
    const topOf = () => entry!.getBoundingClientRect().top;
    const top = entry ? topOf() : 0;
    flushSync(change);
    if (entry?.isConnected && Math.abs(topOf() - top) >= 1) {
      moveTo(entry, top, "instant");
    }
  }

  function toggleCity(id: CityId) {
    const group = groupOf(id)!;
    const opens = id !== openCity;
    holding(group, () => {
      setOpenCity(opens ? id : null);
      setPicked(null);
      setShowAll(false);
    });
    if (opens) afterJump(() => moveTo(group));
  }

  function choose({ id, city }: StationView) {
    holding(rowOf(id), () => {
      if (city !== openCity) setShowAll(false);
      setOpenCity(city);
      setPicked(id);
    });
    const row = rowOf(id);
    if (row) afterJump(() => reveal(row));
  }

  function toggleStation(station: StationView) {
    if (station.id !== picked) choose(station);
    else holding(rowOf(station.id), () => setPicked(null));
  }

  /* The buttons for these four disappear, so the focus moves on. */

  function showCountry() {
    const group = openCity && !searching ? groupOf(openCity) : null;
    holding(group, () => {
      setOpenCity(null);
      setPicked(null);
    });
    const next = group?.querySelector("button") ?? searchField.current;
    next?.focus({ preventScroll: true });
  }

  function showAllIn(id: CityId) {
    flushSync(() => setShowAll(true));
    const rows = groupOf(id)!.querySelectorAll<HTMLElement>("[data-station]");
    rows[SHORT_LIST]?.querySelector("button")?.focus({ preventScroll: true });
  }

  function clearSearch() {
    setQuery("");
    searchField.current?.focus({ preventScroll: true });
  }

  function startOver() {
    setFastOnly(false);
    clearSearch();
  }

  function toggleNearby() {
    if (position) {
      location.forget();
      return;
    }
    location.ask((found) => {
      const [nearest] = cities
        .flatMap((city) => city.stations)
        .sort((a, b) => kmBetween(found, a.at) - kmBetween(found, b.at));
      setQuery("");
      setFastOnly(false);
      if (kmBetween(found, nearest.at) < NEARBY_KM) choose(nearest);
    });
  }

  function status() {
    if (location.state === "asking") return text.locating;
    if (location.state === "failed") return text.notLocated;
    if (position && results.length) {
      const nearest = km(results[0]);
      return nearest < NEARBY_KM
        ? text.nearestFirst
        : fill(text.farAway, fill(units.km, kmDigits(nearest, locale)));
    }
    if (fastOnly) {
      return fill(
        text.ofAtLeast,
        formatCount(results.length, text.fastStations, locale),
        fill(units.kw, formatNumber(FAST_KW, locale)),
      );
    }
    const count = formatCount(results.length, text.stations, locale);
    return searching ? count : fill(text.inFiveCities, count);
  }

  const row = (station: StationView) => (
    <StationRow
      key={station.id}
      station={station}
      city={searching ? nameOf(cities, station.city) : undefined}
      km={position && kmBetween(position, station.at)}
      open={station.id === picked}
      onToggle={() => toggleStation(station)}
      onHint={(on) => setHinted(on ? station.id : null)}
      text={text}
      units={units}
      locale={locale}
    />
  );

  return (
    <div className="finder shell">
      {children}

      <form
        role="search"
        className="finder-search"
        onSubmit={(event) => {
          event.preventDefault();
          if (searching && results.length) choose(results[0]);
        }}
      >
        <label className="glass flex h-14 items-center gap-3 rounded-full ps-5 pe-2 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-3 has-[input:focus-visible]:outline-ring">
          <SearchIcon className="size-5 shrink-0" strokeWidth={1.6} />
          <span className="sr-only">{text.search}</span>
          <input
            ref={searchField}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={text.search}
            autoComplete="off"
            enterKeyHint="search"
            className="h-full min-w-0 grow bg-transparent text-lg tracking-tight outline-none placeholder:text-white/70 fa:text-[1.0625rem] [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              aria-label={text.clearSearch}
              onClick={clearSearch}
              className="grid size-10 place-items-center rounded-full hover:bg-white/10"
            >
              <XIcon className="size-4.5" strokeWidth={1.6} />
            </button>
          )}
        </label>

        <div
          role="group"
          aria-label={text.filters}
          className="mt-3 flex flex-wrap gap-2"
        >
          <Chip
            icon={<PinOnGround className="size-4.5" />}
            pressed={position !== null}
            onClick={toggleNearby}
          >
            {text.nearby}
          </Chip>
          <Chip
            icon={<Bolt className="size-4.5" />}
            pressed={fastOnly}
            onClick={() => setFastOnly(!fastOnly)}
          >
            {text.fast}
          </Chip>
        </div>
      </form>

      <StationMap
        cities={cities}
        country={country}
        openCity={openCity}
        chosen={chosen}
        matches={results}
        hinted={hinted}
        position={position}
        onOpenCity={toggleCity}
        onChoose={toggleStation}
        onShowCountry={showCountry}
        text={text}
        locale={locale}
      />

      <p
        role="status"
        className="finder-status text-[0.9375rem] leading-6 tracking-tight text-white/70"
      >
        {status()}
      </p>

      <div
        ref={list}
        data-list
        className="finder-list"
        onFocus={({ target }) => {
          // The browser scrolls there itself, but not always far enough.
          if (!target.matches(":focus-visible")) return;
          requestAnimationFrame(() => reveal(target));
        }}
      >
        {results.length === 0 ? (
          <p className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/12 pt-5 text-lg tracking-tight">
            {text.noResults}
            <button
              type="button"
              onClick={startOver}
              className="rounded-sm font-medium underline decoration-1 underline-offset-4"
            >
              {text.reset}
            </button>
          </p>
        ) : searching ? (
          <ul>{results.map(row)}</ul>
        ) : (
          <ul>
            {groups.map(({ city, results: stations }) => (
              <CityStations
                key={city.id}
                city={city}
                stations={stations}
                open={city.id === openCity}
                showAll={showAll}
                keep={picked}
                row={row}
                onToggle={() => toggleCity(city.id)}
                onShowAll={() => showAllIn(city.id)}
                onHint={(on) => setHinted(on ? city.id : null)}
                counted={fastOnly ? text.fastStations : text.stations}
                text={text}
                locale={locale}
              />
            ))}
          </ul>
        )}
        <p className="mt-5 text-[0.9375rem] leading-5.5 tracking-tight text-white/70 fa:text-sm fa:leading-6.5">
          {text.note}
        </p>
      </div>
    </div>
  );
}

const nameOf = (cities: CityView[], id: CityId) =>
  cities.find((city) => city.id === id)?.name;

function Chip({
  icon,
  pressed,
  onClick,
  children,
}: {
  icon: React.ReactNode;
  pressed: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="glass flex h-11 items-center gap-2 rounded-full ps-3 pe-4 text-[0.9375rem] tracking-tight whitespace-nowrap transition-colors duration-200 hover:border-white/30 aria-pressed:border-volt aria-pressed:bg-volt aria-pressed:bg-none aria-pressed:text-black"
    >
      {icon}
      {children}
    </button>
  );
}
