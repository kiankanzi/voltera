"use client";

import type { StaticImageData } from "next/image";
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { flushSync } from "react-dom";

import { Amount } from "@/components/amount";
import { Photo } from "@/components/photo";
import type { AreaId } from "@/content/stations/types";
import type { Content, Locale } from "@/content/types";
import { areaAnchor } from "@/lib/anchors";
import { comma, fill, formatCount, formatNumber } from "@/lib/format";
import { lenses, lensIds, type LensId } from "@/lib/lenses";
import { afterJump } from "@/lib/list-scroll";
import { boards, compose, type BoardId } from "@/lib/mosaic";
import type { IndexedStation, StationIndex } from "@/lib/station-index";
import { showInNetwork } from "@/lib/show-in-network";
import { scrolling } from "@/lib/travel";
import { useWide } from "@/lib/use-wide";

type AreaPhoto = {
  src: StaticImageData;
  place: string;
  focus: [number, number];
  dim: [number, number];
  tone: string;
};

/** As long as the pictures move in the styles. */
const MOVING = 420;

/** What stays free around an open picture on the screen, and for the header. */
const AROUND = 16;
const HEADER = 72;

/** An open picture lists this many stations. */
const LISTED = 5;

/** The largest pictures name this many of them, also while they are closed. */
const NAMED = 3;

/** From this many towns on, an area is named by them, not by its stations. */
const MANY_TOWNS = 4;

const boardIds = Object.keys(boards) as BoardId[];

/** Whether the pictures lie below each other, as in the styles. */
const inRows = () => !window.matchMedia("(width >= 64rem)").matches;

/**
 * Where the stations are, in pictures of the places: the more stations, the
 * larger the picture. The switches above count only some of them, and a picture
 * opens to tell more about its stations.
 */
export function StationMosaic({
  index,
  known,
  photos,
  fast,
  text,
  status,
  stations: counted,
  units,
  locale,
}: {
  index: StationIndex;
  known: Record<AreaId, string[]>;
  photos: Partial<Record<AreaId, AreaPhoto>>;
  fast: { from: number; strongest: number; atStrongest: number };
  text: Content["about"];
  status: Content["network"]["status"];
  stations: Content["network"]["stations"];
  units: Content["units"];
  locale: Locale;
}) {
  const [lens, setLens] = useState<LensId>("all");
  const [chosen, setOpened] = useState<AreaId | null>();
  const wide = useWide();
  const [moving, setMoving] = useState(false);
  const board = useRef<HTMLUListElement>(null);

  const number = (value: number) => formatNumber(value, locale);
  const kw = (value: number | null) =>
    value ? fill(units.kw, number(value)) : units.kwUnknown;

  const areas = index.areas
    .map((area) => {
      const rank = ({ id }: IndexedStation) => {
        const place = known[area.id].indexOf(id);
        return place < 0 ? known[area.id].length : place;
      };
      const stations = index.stations
        .filter((station) => station.area === area.id)
        .sort(
          (a, b) =>
            rank(a) - rank(b) ||
            Number(b.status === "confirmed") -
              Number(a.status === "confirmed") ||
            (b.kw ?? 0) - (a.kw ?? 0),
        );
      return {
        ...area,
        stations,
        shown: stations.filter(lenses[lens]),
        towns: townsOf(stations, area.name),
        fast: stations.filter(lenses.fast).length,
        strongest: Math.max(...stations.map(({ kw }) => kw ?? 0)),
      };
    })
    .sort((a, b) => b.count - a.count);

  // Beside each other there is room for one of them to be open from the start.
  const first = areas[0].id;
  const opened = chosen === undefined ? (wide ? first : null) : chosen;

  const countOf = (id: AreaId) =>
    areas.find((area) => area.id === id)!.shown.length;
  const places = boardIds.map((id) => {
    const open = chosen === undefined && boards[id].columns ? first : opened;
    return [id, compose(boards[id], countOf, open)] as const;
  });

  // What a picture says waits until it has its new size.
  useEffect(() => {
    if (!moving) return;
    const timer = setTimeout(() => setMoving(false), MOVING);
    return () => clearTimeout(timer);
  }, [moving, opened, lens]);

  function open(id: AreaId | null) {
    if (opened && id && inRows()) {
      swap(id);
      return;
    }
    setOpened(id);
    setMoving(true);
    if (id && inRows()) setTimeout(showOpened, MOVING);
  }

  /** Who taps a picture low on the screen sees what it tells all the same. */
  function showOpened() {
    const tile = board.current?.querySelector(".is-open");
    const enough = tile?.querySelector(
      ".mosaic-stations > :nth-child(2), .mosaic-nothing",
    );
    if (!tile || !enough) return;
    const { top } = tile.getBoundingClientRect();
    const { bottom } = enough.getBoundingClientRect();
    const below = bottom + AROUND - window.innerHeight;
    const most = top - HEADER - AROUND;
    if (below > 0 && most > 0) {
      window.scrollBy({ top: Math.min(below, most), behavior: scrolling() });
    }
  }

  /**
   * Below each other, the picture that closes may be above the one that opens.
   * So all of them change at once, and what was tapped stays where it is.
   */
  function swap(id: AreaId) {
    const frame = board.current!;
    const tapped = frame.querySelector(`[aria-controls="mosaic-${id}"]`)!;
    const before = tapped.getBoundingClientRect().top;

    frame.dataset.still = "true";
    flushSync(() => setOpened(id));
    window.scrollBy({
      top: tapped.getBoundingClientRect().top - before,
      behavior: "instant",
    });
    delete frame.dataset.still;
    afterJump(showOpened);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "Escape" || !opened) return;
    board.current
      ?.querySelector<HTMLElement>('[aria-expanded="true"]')
      ?.focus({ preventScroll: !inRows() });
    open(null);
  }

  return (
    <div className="mosaic">
      <div role="group" aria-label={text.sizeBy} className="mosaic-lenses">
        {lensIds.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === lens}
            onClick={() => {
              if (id === lens) return;
              setLens(id);
              setMoving(true);
            }}
          >
            <span>{text.lenses[id]}</span>{" "}
            <span>{number(index.stations.filter(lenses[id]).length)}</span>
          </button>
        ))}
      </div>

      <p className="mosaic-reading">
        {lens === "all" && <span>{text.readings.sizes} </span>}
        <span aria-live="polite">{read()}</span>
      </p>

      <ul
        ref={board}
        data-moving={moving}
        className="mosaic-board"
        style={
          Object.fromEntries(
            places.map(([id, { tall }]) => [`--${id}-tall`, round(tall)]),
          ) as CSSProperties
        }
        onKeyDown={onKeyDown}
      >
        {areas.map((area) => {
          const { id, name, stations, shown, fast, strongest } = area;
          const photo = photos[id];
          const isOpen = id === opened;
          const manyTowns = area.towns.length >= MANY_TOWNS;

          return (
            <li
              key={id}
              style={cssOf(places, id)}
              data-kind={manyTowns ? "region" : "city"}
              // A name of two lines leaves less room below it.
              data-long={name.length > 15}
              className={isOpen ? "mosaic-tile is-open" : "mosaic-tile"}
            >
              <div
                className="mosaic-picture"
                data-empty={shown.length === 0}
                style={
                  photo &&
                  ({
                    "--dim-top": photo.dim[0],
                    "--dim-foot": photo.dim[1],
                    "--tone": photo.tone,
                  } as CSSProperties)
                }
              >
                {photo && (
                  <>
                    <Photo
                      src={photo.src}
                      alt=""
                      fill
                      // Cut on its sides, a picture is wider than its frame.
                      sizes={
                        isOpen
                          ? "(width < 40rem) 40rem, 66rem"
                          : stations.length > 12
                            ? "(width < 30rem) 22rem, (width < 40rem) 40rem, 66rem"
                            : "(width < 40rem) 20rem, 34rem"
                      }
                      className="object-cover"
                      style={{
                        objectPosition: photo.focus
                          .map((share) => `${share * 100}%`)
                          .join(" "),
                      }}
                    />
                    <div aria-hidden="true" className="mosaic-shade" />
                  </>
                )}

                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`mosaic-${id}`}
                    className="mosaic-open"
                    // A double click opens it, and does not close it again.
                    onClick={({ detail }) => {
                      if (!isOpen) open(id);
                      else if (detail < 2) open(null);
                    }}
                  >
                    <span className="mosaic-name">
                      <span>{name}</span>{" "}
                      <span>
                        {shown.length ? (
                          <Amount>
                            {formatCount(shown.length, counted, locale)}
                          </Amount>
                        ) : (
                          text.none
                        )}
                      </span>{" "}
                      {lens !== "all" && shown.length > 0 && (
                        <span className="mosaic-of-all">
                          {formatCount(stations.length, text.ofAll, locale)}
                        </span>
                      )}
                      {lens === "all" && fast > 0 && !isOpen && (
                        <span>
                          {fill(text.fast, number(fast))}
                          <span className="mosaic-up-to">
                            {fill(text.upTo, kw(strongest))}
                          </span>
                        </span>
                      )}
                    </span>
                    <span aria-hidden="true" className="mosaic-sign" />
                  </button>
                </h3>

                {shown.length > 0 && (
                  <p className="mosaic-names">
                    {manyTowns
                      ? someOf(townsOf(shown, name), 3, text.moreTowns)
                      : someOf(
                          shown.map((station) => station.name),
                          2,
                          text.moreStations,
                        )}
                  </p>
                )}
                {!manyTowns && shown.length > 0 && (
                  <ul className="mosaic-first">
                    {shown.slice(0, NAMED).map((station) => (
                      <li key={station.id}>
                        <span>{station.name}</span>
                        <span>{kw(station.kw)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div
                  id={`mosaic-${id}`}
                  inert={!isOpen}
                  className="mosaic-more"
                >
                  <div className="mosaic-facts">
                    <div className="mosaic-sum">
                      <p>
                        {inParts([
                          fill(text.fast, number(fast)) +
                            fill(text.upTo, kw(strongest)),
                          fill(
                            text.confirmed,
                            number(stations.filter(lenses.confirmed).length),
                          ),
                        ])}
                      </p>
                      <p>
                        {inParts(
                          networksOf(stations, text.otherNetworks).map(
                            ([network, count]) => `${network} ${number(count)}`,
                          ),
                        )}
                      </p>
                      <p>
                        {inParts([
                          fill(
                            text.gbt,
                            number(stations.filter(({ gbt }) => gbt).length),
                          ),
                          fill(
                            text.ccs2,
                            number(stations.filter(({ ccs2 }) => ccs2).length),
                          ),
                        ])}
                      </p>
                      <a href={`#${areaAnchor(id)}`} className="mosaic-link">
                        {fill(text.onMap, number(stations.length))}
                      </a>
                    </div>
                    {shown.length ? (
                      <ul className="mosaic-stations">
                        {shown.slice(0, LISTED).map((station) => (
                          <li key={station.id}>
                            <button
                              type="button"
                              onClick={() =>
                                showInNetwork(station.query, { pick: true })
                              }
                            >
                              <span>{station.name}</span>
                              <span>{inParts(about(station, name))}</span>
                              <span>{kw(station.kw)}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mosaic-nothing">
                        {fill(text.noneHere, text.lenses[lens], name)}
                      </p>
                    )}
                  </div>
                  {photo && <p className="mosaic-place">{photo.place}</p>}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <a href="#network" className="mosaic-link mt-4">
        {text.all}
      </a>
    </div>
  );

  /** Its town, its network, if a source names it, and how sure it is. */
  function about(station: IndexedStation, area: string) {
    const { name, place, operator } = station;
    const said = place === area || name.includes(place);
    const parts = [said ? "" : place, shortName(operator)].filter(Boolean);
    const sure = status[station.status].name;
    return [...parts, parts.length ? sure.toLocaleLowerCase(locale) : sure];
  }

  /** With commas, and new lines only between the parts. */
  function inParts(parts: string[]) {
    return parts.map((part, index) => (
      <Fragment key={part}>
        <span className="mosaic-part">
          {part}
          {index < parts.length - 1 && comma[locale].trim()}
        </span>{" "}
      </Fragment>
    ));
  }

  /** The first few of these names, and how many more there are. */
  function someOf(names: string[], few: number, more: string) {
    // One more would be shorter to name than to count.
    const all = names.length <= few + 1;
    const named = all ? names.slice(0, -1) : names.slice(0, few);
    const last = names[names.length - 1];
    const end = all
      ? named.length
        ? fill(text.and, last)
        : last
      : fill(more, number(names.length - few));
    return (
      <>
        {named.map((name, index) => (
          <Fragment key={name}>
            <span>
              {name}
              {index < named.length - 1 && comma[locale].trim()}
            </span>{" "}
          </Fragment>
        ))}
        <span>{end}</span>
      </>
    );
  }

  /** What the pictures say with this lens. */
  function read() {
    const { readings, lenses: names } = text;
    const filled = areas
      .filter(({ shown }) => shown.length)
      .sort((a, b) => b.shown.length - a.shown.length);
    const total = filled.reduce((sum, { shown }) => sum + shown.length, 0);
    const [first, second] = filled;
    const most = number(first.shown.length);
    const all = number(total);

    switch (lens) {
      case "all":
        return fill(
          readings.all,
          number(first.shown.length + second.shown.length),
          all,
          first.name,
          second.name,
        );
      case "fast":
        return fill(
          readings.fast,
          all,
          kw(fast.from),
          number(fast.atStrongest),
          kw(fast.strongest),
        );
      case "confirmed":
        return fill(readings.confirmed, all);
      default:
        if (filled.length === 1) {
          return fill(readings.onlyIn, all, names[lens], first.name);
        }
        if (filled.length === areas.length) {
          return fill(
            readings.everywhere,
            names[lens],
            number(areas.length),
            first.name,
            most,
          );
        }
        return fill(readings.mostIn, most, all, names[lens], first.name);
    }
  }
}

/** The towns of an area, the one with the most stations first. */
function townsOf(stations: IndexedStation[], area: string) {
  const counts = new Map<string, number>();
  for (const { place } of stations) {
    // Beside a road, the place of a station is the area itself.
    if (place !== area) counts.set(place, (counts.get(place) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1]).map(([town]) => town);
}

/** Without what stands in brackets. */
const shortName = (operator: string) => operator.replace(/ \(.*\)$/, "");

function networksOf(stations: IndexedStation[], unknown: string) {
  const counts = new Map<string, number>();
  for (const { operator } of stations) {
    const name = shortName(operator);
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts]
    .sort((a, b) => Number(!a[0]) - Number(!b[0]) || b[1] - a[1])
    .map(([name, count]) => [name || unknown, count] as const);
}

/** Its place on every board; the styles pick the one that fits the window. */
function cssOf(
  places: (readonly [BoardId, ReturnType<typeof compose>])[],
  id: AreaId,
) {
  return Object.fromEntries(
    places.flatMap(([board, { rects }]) => {
      const { x, y, width, height } = rects[id];
      return [
        [`--${board}-x`, round(x)],
        [`--${board}-y`, round(y)],
        [`--${board}-w`, round(width)],
        [`--${board}-h`, round(height)],
      ];
    }),
  ) as CSSProperties;
}

const round = (share: number) => +share.toFixed(5);
