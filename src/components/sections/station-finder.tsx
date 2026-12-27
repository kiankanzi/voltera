"use client";

import { SearchIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { Bolt, PinOnGround } from "@/components/icons";
import {
  AreaStations,
  SHORT_LIST,
  StationRow,
} from "@/components/sections/station-list";
import { StationMap } from "@/components/sections/station-map";
import { StationMark } from "@/components/sections/station-mark";
import type { MapArea } from "@/content/stations/maps";
import type { AreaId } from "@/content/stations/types";
import type { Content, Locale } from "@/content/types";
import { areaAnchor } from "@/lib/anchors";
import { fill, formatCount, formatNumber } from "@/lib/format";
import { kmBetween } from "@/lib/geo";
import { afterJump, moveTo, reveal, scrollsAlone } from "@/lib/list-scroll";
import {
  FAST_KW,
  hasWords,
  isOpen,
  kmDigits,
  searchWords,
  sockets,
  suits,
  type AreaView,
  type SocketId,
  type StationView,
} from "@/lib/stations";
import { isLink } from "@/lib/travel";
import { useLocation } from "@/lib/use-location";

/** Further away than this, the nearest station is no use to anybody. */
const NEARBY_KM = 150;

const socketIds = Object.keys(sockets) as SocketId[];

/**
 * Stations by city, and by region for the rest of the country, next to a map
 * that goes down into the area that is open and on to the station that somebody
 * picks. A search looks everywhere.
 */
export function StationFinder({
  areas,
  country,
  towns,
  text,
  units,
  locale,
  children,
}: {
  areas: AreaView[];
  country: MapArea;
  /** How many there are with a station. */
  towns: number;
  text: Content["network"];
  units: Content["units"];
  locale: Locale;
  children: React.ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [fast, setFast] = useState(false);
  const [socket, setSocket] = useState<SocketId | null>(null);
  const [openArea, setOpenArea] = useState<AreaId | null>(null);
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
  const filtering = fast || socket !== null;
  const groups = areas
    .map((area) => ({
      area,
      results: area.stations
        .filter(
          (station) =>
            // Nobody can drive to one that is not open.
            (isOpen(station.status) || !(filtering || position)) &&
            suits(station, { fast, socket }) &&
            hasWords(
              `${area.name} ${station.town ?? ""} ${station.name} ${station.address} ${station.operator ?? ""}`,
              words,
            ),
        )
        .sort(byDistance),
    }))
    .filter(({ area, results }) => results.length || area.id === openArea)
    .sort((a, b) =>
      a.results.length && b.results.length
        ? byDistance(a.results[0], b.results[0])
        : 0,
    );
  const results = groups.flatMap((group) => group.results).sort(byDistance);
  const chosen = results.find(({ id }) => id === picked) ?? null;

  const rowOf = (id: string) =>
    list.current!.querySelector<HTMLElement>(`[data-station="${id}"]`);
  const groupOf = (id: AreaId) =>
    list.current!.querySelector<HTMLElement>(`[data-area="${id}"]`);

  /** Changes the list, but leaves `entry` where it is on the screen. */
  function holding(entry: HTMLElement | null, change: () => void) {
    const topOf = () => entry!.getBoundingClientRect().top;
    const top = entry ? topOf() : 0;
    flushSync(change);
    if (entry?.isConnected && Math.abs(topOf() - top) >= 1) {
      moveTo(entry, top, "instant");
    }
  }

  function toggleArea(id: AreaId) {
    const group = groupOf(id);
    const opens = id !== openArea;
    holding(group, () => {
      setOpenArea(opens ? id : null);
      setPicked(null);
      setShowAll(false);
    });
    if (opens && group) afterJump(() => moveTo(group));
  }

  // There are links to each area and to all of them. Who goes back or forward
  // finds the area again too, but the page stays where it is.
  useEffect(() => {
    function openLinked(event?: HashChangeEvent) {
      const hash = window.location.hash.slice(1);
      const linked = areas.find(({ id }) => areaAnchor(id) === hash);
      const toAll = hash === "network" && event && isLink(event);
      if (!linked && !toAll) return;
      flushSync(() => {
        setQuery("");
        setFast(false);
        setSocket(null);
        setPicked(null);
        setShowAll(false);
        setOpenArea(linked?.id ?? null);
      });
      if (!linked) return;
      const group = list.current!.querySelector<HTMLElement>(
        `[data-area="${linked.id}"]`,
      );
      if (group && (!event || isLink(event) || scrollsAlone(group))) {
        afterJump(() => moveTo(group));
      }
    }

    // Not while React is still busy with the first render.
    const first = window.setTimeout(() => openLinked());
    window.addEventListener("hashchange", openLinked);
    return () => {
      window.clearTimeout(first);
      window.removeEventListener("hashchange", openLinked);
    };
  }, [areas]);

  function choose({ id, area }: StationView) {
    holding(rowOf(id), () => {
      if (area !== openArea) setShowAll(false);
      setOpenArea(area);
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
    const group = openArea && !searching ? groupOf(openArea) : null;
    holding(group, () => {
      setOpenArea(null);
      setPicked(null);
    });
    const next = group?.querySelector("button") ?? searchField.current;
    next?.focus({ preventScroll: true });
  }

  function showAllIn(id: AreaId) {
    flushSync(() => setShowAll(true));
    const rows = groupOf(id)!.querySelectorAll<HTMLElement>("[data-station]");
    rows[SHORT_LIST]?.querySelector("button")?.focus({ preventScroll: true });
  }

  function clearSearch() {
    setQuery("");
    searchField.current?.focus({ preventScroll: true });
  }

  function startOver() {
    setFast(false);
    setSocket(null);
    clearSearch();
  }

  function toggleNearby() {
    if (position) {
      location.forget();
      return;
    }
    location.ask((found) => {
      const [nearest] = areas
        .flatMap((area) => area.stations)
        .filter((station) => isOpen(station.status))
        .filter((station) => suits(station, { fast: false, socket }))
        .sort((a, b) => kmBetween(found, a.at) - kmBetween(found, b.at));
      setQuery("");
      setFast(false);
      if (kmBetween(found, nearest.at) < NEARBY_KM) choose(nearest);
    });
  }

  const open = (station: StationView) => isOpen(station.status);
  const fastFrom = fill(units.kw, formatNumber(FAST_KW, locale));
  const cityOf = ({ area }: StationView) =>
    areas.find(({ id, isCity }) => isCity && id === area)?.name;

  function status() {
    if (location.state === "asking") return text.locating;
    if (location.state === "failed") return text.notLocated;
    if (position && results.length) {
      const nearest = km(results[0]);
      return nearest < NEARBY_KM
        ? text.nearestFirst
        : fill(text.farAway, fill(units.km, kmDigits(nearest, locale)));
    }
    const count = formatCount(
      searching ? results.length : results.filter(open).length,
      fast ? text.fastStations : text.stations,
      locale,
    );
    if (socket) return fill(text.withPlug, count, sockets[socket].name);
    if (fast) return fill(text.ofAtLeast, count, fastFrom);
    return searching
      ? count
      : fill(text.inTheCountry, count, formatNumber(towns, locale));
  }

  const row = (station: StationView) => (
    <StationRow
      key={station.id}
      station={station}
      city={searching ? cityOf(station) : undefined}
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
          className="mt-3 flex flex-wrap gap-2 lg:gap-1.5"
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
            pressed={fast}
            onClick={() => setFast(!fast)}
          >
            {text.fast}
          </Chip>
          {socketIds.map((id) => (
            <Chip
              key={id}
              pressed={socket === id}
              onClick={() => setSocket(socket === id ? null : id)}
            >
              {sockets[id].name}
            </Chip>
          ))}
        </div>
      </form>

      <StationMap
        areas={areas}
        country={country}
        openArea={openArea}
        chosen={chosen}
        matches={results}
        hinted={hinted}
        position={position}
        onOpenArea={toggleArea}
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
      <ul className="finder-legend">
        <li>
          <StationMark status="confirmed" />
          {text.status.confirmed.name}
        </li>
        <li>
          <StationMark status="reported" />
          {text.status.reported.name}
        </li>
        <li>
          <StationMark status="confirmed" fast />
          {fill(text.orMore, fastFrom)}
        </li>
      </ul>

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
            {groups.map(({ area, results: stations }, index) => (
              <AreaStations
                key={area.id}
                area={area}
                // By distance, cities and regions are one list.
                heading={
                  !position && !area.isCity && groups[index - 1]?.area.isCity
                    ? text.regions
                    : undefined
                }
                stations={stations}
                count={stations.filter(open).length}
                open={area.id === openArea}
                showAll={showAll}
                keep={picked}
                row={row}
                onToggle={() => toggleArea(area.id)}
                onShowAll={() => showAllIn(area.id)}
                onHint={(on) => setHinted(on ? area.id : null)}
                counted={fast ? text.fastStations : text.stations}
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

function Chip({
  icon,
  pressed,
  onClick,
  children,
}: {
  icon?: React.ReactNode;
  pressed: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="glass flex h-11 items-center gap-2 rounded-full px-4 text-[0.9375rem] tracking-tight has-[svg]:ps-3 lg:px-2.5 lg:has-[svg]:ps-2.5 whitespace-nowrap transition-colors duration-200 hover:border-white/30 aria-pressed:border-volt aria-pressed:bg-volt aria-pressed:bg-none aria-pressed:text-black"
    >
      {icon}
      {children}
    </button>
  );
}
