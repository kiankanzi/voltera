"use client";

import { SearchIcon, XIcon } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";

import { PinOnGround } from "@/components/icons";
import { StationMark } from "@/components/sections/station-mark";
import type { Content, Locale } from "@/content/types";
import { areaAnchor } from "@/lib/anchors";
import { fill, formatCount, formatNumber } from "@/lib/format";
import { showInNetwork } from "@/lib/show-in-network";
import { followAnchor, scrolling } from "@/lib/travel";
import type { IndexedStation, StationIndex } from "@/lib/station-index";
import { hasWords, searchWords, startsWords } from "@/lib/stations";
import { cn } from "@/lib/utils";

/** As many as fit on the screen of a phone above its keyboard. */
const MOST = 5;

/**
 * Finds a city, a street or a station while somebody types, and opens it on the
 * map of the charging network.
 */
export function StationSearch({
  index,
  text,
  units,
  stations: counted,
  clear,
  locale,
}: {
  index: StationIndex;
  text: Content["search"];
  units: Content["units"];
  stations: Content["network"]["stations"];
  /** What the button that empties the field is called. */
  clear: string;
  locale: Locale;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const field = useRef<HTMLInputElement>(null);
  const listId = useId();

  const words = searchWords(query);
  const areas = words.length
    ? index.areas.filter(({ name }) => startsWords(name, query)).slice(0, 2)
    : [];
  const textOf = ({ name, place, address, operator, area }: IndexedStation) =>
    `${index.areas.find(({ id }) => id === area)!.name} ${place} ${name} ${address} ${operator}`;
  const starting = index.stations.filter(
    (station) => words.length > 0 && startsWords(textOf(station), query),
  );
  // Only longer parts of a word say enough: three letters are in many of them.
  const matches =
    starting.length || words.join("").length < 4
      ? starting
      : index.stations.filter((station) => hasWords(textOf(station), words));
  // The stations of a town come first, then those that are called so.
  const rank = ({ place, name }: IndexedStation) =>
    startsWords(place, query) ? 0 : startsWords(name, query) ? 1 : 2;
  const listed = [...matches].sort((a, b) => rank(a) - rank(b));

  const options = [
    ...areas.map((area) => ({ kind: "area" as const, id: area.id, area })),
    ...listed.slice(0, MOST - areas.length).map((station) => ({
      kind: "station" as const,
      id: station.id,
      station,
    })),
  ];
  const shown = open && words.length > 0;

  /** On to the map, without the keyboard of a phone in front of it. */
  function leave() {
    setOpen(false);
    field.current!.blur();
  }

  function choose(option: (typeof options)[number]) {
    leave();
    setActive(-1);
    if (option.kind === "area") {
      followAnchor(areaAnchor(option.area.id));
    } else showInNetwork(option.station.query, { pick: true });
  }

  /** The network looks for words with their commas, so they stay here. */
  function showAll() {
    leave();
    const cleaned = query.replace(/[\p{P}\p{S}]+/gu, " ").trim();
    showInNetwork(cleaned, { pick: false });
  }

  function submit() {
    if (options[active]) choose(options[active]);
    else if (options[0]?.kind === "area") choose(options[0]);
    else if (matches.length === 1) choose(options[0]);
    else if (matches.length) showAll();
    else if (words.length) setOpen(true);
    else field.current!.focus();
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      if (shown) event.preventDefault();
      setOpen(false);
      setActive(-1);
    }
    if (!options.length) return;
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next =
      active < 0 && step < 0
        ? options.length - 1
        : (active + step + options.length) % options.length;
    flushSync(() => {
      setOpen(true);
      setActive(next);
    });
    // The list can end below a low screen.
    document
      .getElementById(`${listId}-${next}`)
      ?.scrollIntoView({ block: "nearest" });
  }

  return (
    <form
      role="search"
      aria-label={text.label}
      className="search"
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
      onBlur={({ currentTarget, relatedTarget }) => {
        if (!currentTarget.contains(relatedTarget)) setOpen(false);
      }}
    >
      <div className="search-field glass">
        <SearchIcon
          aria-hidden="true"
          className="size-5 shrink-0"
          strokeWidth={1.6}
        />
        <input
          ref={field}
          type="text"
          role="combobox"
          aria-label={text.label}
          aria-expanded={shown}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={
            shown && active >= 0 ? `${listId}-${active}` : undefined
          }
          value={query}
          onChange={({ target }) => {
            setQuery(target.value);
            setActive(-1);
            setOpen(true);
          }}
          onFocus={({ target }) => {
            setOpen(true);
            // The keyboard of a phone takes the lower half of the screen.
            if (window.matchMedia("(hover: none)").matches) {
              target.form!.scrollIntoView({ behavior: scrolling() });
            }
          }}
          onKeyDown={onKeyDown}
          placeholder={text.placeholder}
          autoComplete="off"
          enterKeyHint="search"
        />
        {query && (
          <button
            type="button"
            aria-label={clear}
            onClick={() => {
              setQuery("");
              field.current!.focus();
            }}
            className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-white/10"
          >
            <XIcon className="size-4.5" strokeWidth={1.6} />
          </button>
        )}
        <button type="submit" className="search-submit">
          {text.submit}
        </button>
      </div>

      <div className="search-results" hidden={!shown}>
        <ul id={listId} role="listbox" aria-label={text.label}>
          {options.map((option, position) => (
            <li
              key={option.id}
              id={`${listId}-${position}`}
              role="option"
              aria-selected={position === active}
              // The field keeps the focus until the choice is made.
              onPointerDown={(event) => event.preventDefault()}
              onClick={() => choose(option)}
              onPointerMove={() => setActive(position)}
              className={cn(
                "search-option",
                position === active && "bg-white/10",
              )}
            >
              {option.kind === "area" ? (
                <>
                  <PinOnGround className="size-5 text-volt" />
                  <span className="font-medium">{option.area.name}</span>
                  <span className="search-detail">
                    {formatCount(option.area.count, counted, locale)}
                  </span>
                </>
              ) : (
                <>
                  <StationMark
                    status={option.station.status}
                    fast={option.station.fast}
                  />
                  <span className="min-w-0">
                    <span className="block truncate font-medium">
                      {option.station.name}
                    </span>
                    <span className="block truncate text-sm text-white/70">
                      {option.station.address}
                    </span>
                  </span>
                  <span className="search-detail">
                    {option.station.kw
                      ? fill(units.kw, formatNumber(option.station.kw, locale))
                      : option.station.place}
                  </span>
                </>
              )}
            </li>
          ))}
        </ul>
        <p role="status" className={options.length ? "sr-only" : "px-4 py-3"}>
          {shown &&
            (options.length
              ? formatCount(matches.length, counted, locale)
              : text.none)}
        </p>
        {matches.length > options.length - areas.length &&
          options.length > 0 && (
            <button
              type="button"
              className="search-all"
              // Safari gives a pressed button no focus, and the list would close.
              onPointerDown={(event) => event.preventDefault()}
              onClick={showAll}
            >
              {text.all}
            </button>
          )}
      </div>
    </form>
  );
}
