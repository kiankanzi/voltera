import Image from "next/image";
import { useState } from "react";

import { StationMark } from "@/components/sections/station-mark";
import { highways } from "@/content/stations/highways";
import type { MapArea } from "@/content/stations/maps";
import type { AreaId } from "@/content/stations/types";
import type { Content, Locale } from "@/content/types";
import { fill, formatCount, formatNumber } from "@/lib/format";
import { isOn, placeOn, type Place, type Position } from "@/lib/geo";
import {
  isFast,
  isOpen,
  type AreaView,
  type StationView,
} from "@/lib/stations";

type Style = React.CSSProperties;

/**
 * Where the names of the cities stand, so that they stay clear of the
 * motorways, and where there is room for those of the regions.
 */
const labels: Record<AreaId, "east" | "west" | "south" | Position> = {
  tehran: "east",
  mashhad: "south",
  isfahan: "east",
  karaj: "west",
  shiraz: "east",
  north: [37.75, 51.5],
  west: [35.95, 46.6],
  qom: [34.3, 49.6],
  east: [34.9, 56.6],
  south: [30.9, 55.6],
};

const at = ({ x, y }: Place) => ({ "--x": x, "--y": y });

/**
 * The country at night, with a light for each of the five cities and a small
 * one for every station elsewhere. Opening an area sends the camera down into
 * it: both maps share one zoom, so the area stays where it is on the country.
 */
export function StationMap({
  areas,
  country,
  openArea,
  chosen,
  matches,
  hinted,
  position,
  onOpenArea,
  onChoose,
  onShowCountry,
  text,
  locale,
}: {
  areas: AreaView[];
  country: MapArea;
  openArea: AreaId | null;
  chosen: StationView | null;
  matches: StationView[];
  hinted: string | null;
  position: Position | null;
  onOpenArea: (id: AreaId) => void;
  onChoose: (station: StationView) => void;
  onShowCountry: () => void;
  text: Content["network"];
  locale: Locale;
}) {
  // The camera comes back up from the area that it last went down to.
  const [focus, setFocus] = useState(areas[0].id);
  if (openArea && openArea !== focus) setFocus(openArea);

  // An area's map loads as soon as somebody shows interest in it.
  const [visited, setVisited] = useState<AreaId[]>([]);
  const next = areas.find(({ id }) => id === openArea || id === hinted);
  if (next && !visited.includes(next.id)) setVisited([...visited, next.id]);

  const { place, share } = areas.find(({ id }) => id === focus)!;

  return (
    <div data-map className="map-view">
      <div className="map-drift">
        <div
          data-down={openArea !== null}
          className="map-camera"
          style={
            {
              "--area-x": place.x,
              "--area-y": place.y,
              "--share": share,
            } as Style
          }
        >
          <div className="country">
            <div className="map">
              <Image
                src={country.image}
                alt={text.map.alt}
                fill
                sizes="(width < 64rem) 170vw, 80vw"
              />
            </div>
            <svg viewBox="0 0 1000 900" aria-hidden="true" className="map">
              {highways.map((path) => (
                <path
                  key={path}
                  d={path}
                  pathLength="1"
                  className="map-route"
                />
              ))}
              {areas
                .filter(({ isCity }) => !isCity)
                .flatMap(({ stations }) => stations)
                .filter(({ status }) => isOpen(status))
                .map((station) => (
                  <circle
                    key={station.id}
                    cx={1000 * station.inIran.x}
                    cy={900 * station.inIran.y}
                    r="4"
                    data-match={matches.includes(station)}
                    data-hinted={
                      hinted === station.id || hinted === station.area
                    }
                    className="small-light"
                  />
                ))}
            </svg>
            {areas.map((area, index) => {
              const { id, name } = area;
              const label = labels[id];
              const count = matches.filter(
                (station) => station.area === id && isOpen(station.status),
              ).length;
              return (
                <button
                  key={id}
                  type="button"
                  // The list has the same areas in the tab order.
                  tabIndex={-1}
                  aria-label={fill(
                    text.map.stationOnMap,
                    `${name} ${formatCount(count, text.stations, locale)}`,
                  )}
                  data-side={typeof label === "string" ? label : undefined}
                  data-match={count > 0}
                  data-hinted={id === hinted}
                  onClick={() => onOpenArea(id)}
                  className={
                    area.isCity ? "city-light on-map" : "region-name on-map"
                  }
                  style={
                    {
                      ...at(
                        typeof label === "string"
                          ? area.place
                          : placeOn(country, label),
                      ),
                      "--i": index,
                    } as Style
                  }
                >
                  <span className="area-label">
                    {name}{" "}
                    <span className="text-volt tabular-nums">
                      {formatNumber(count, locale)}
                    </span>
                  </span>
                </button>
              );
            })}
            {position && isOn(country, position) && (
              <You place={placeOn(country, position)} text={text} />
            )}
          </div>

          {areas
            .filter(({ id }) => visited.includes(id))
            .map((area) => (
              <AreaMap
                key={area.id}
                area={area}
                open={area.id === openArea}
                last={area.id === focus}
                chosen={chosen?.area === area.id ? chosen : null}
                matches={matches}
                hinted={hinted}
                position={position}
                onChoose={onChoose}
                text={text}
              />
            ))}
        </div>
      </div>
      <div aria-hidden="true" className="map-shade" />

      {openArea ? (
        <button
          type="button"
          onClick={onShowCountry}
          className="map-label glass cursor-pointer transition-colors duration-200 hover:border-white/30"
        >
          <span aria-hidden="true" className="text-volt">
            −
          </span>
          {text.map.backToCountry}
        </button>
      ) : (
        <p className="map-label glass">{text.map.label}</p>
      )}
      <p className="map-credit">
        <span dir="ltr" lang="en">
          ©{" "}
          <a href="https://www.openstreetmap.org/copyright">
            OpenStreetMap contributors
          </a>
          , <a href="https://openchargemap.org">Open Charge Map</a> (CC BY 4.0)
        </span>
      </p>
    </div>
  );
}

const MIDDLE: Place = { x: 0.5, y: 0.5 };

function AreaMap({
  area,
  open,
  last,
  chosen,
  matches,
  hinted,
  position,
  onChoose,
  text,
}: {
  area: AreaView;
  open: boolean;
  /** The camera is there, or on its way back from there. */
  last: boolean;
  chosen: StationView | null;
  matches: StationView[];
  hinted: string | null;
  position: Position | null;
  onChoose: (station: StationView) => void;
  text: Content["network"];
}) {
  const [wasClose, setWasClose] = useState(false);
  if (chosen && !wasClose) setWasClose(true);

  const look = chosen?.place ?? MIDDLE;

  return (
    <div
      data-open={open}
      data-last={last}
      data-close={chosen !== null}
      inert={!open}
      className="area"
      style={{ "--look-x": look.x, "--look-y": look.y } as Style}
    >
      <div className="map">
        <Image
          src={area.map.image}
          alt={fill(
            area.isCity ? text.map.cityAlt : text.map.regionAlt,
            area.name,
          )}
          fill
          placeholder="blur"
          sizes="(width < 64rem) 120vw, 70vw"
        />
      </div>
      {/* the same map in full size, once somebody looks closer */}
      {wasClose && (
        <div className="map map-close">
          <Image src={area.map.image} alt="" fill sizes="240vw" />
        </div>
      )}

      {area.landmarks.map(({ name, place, side, leaveOut }) => (
        <span
          key={name}
          data-side={side}
          data-leave-out={leaveOut}
          className="landmark on-map"
          style={at(place) as Style}
        >
          {name}
        </span>
      ))}
      {area.stations.map((station, index) => (
        <button
          key={station.id}
          type="button"
          // The list has the same stations in the tab order.
          tabIndex={-1}
          aria-label={fill(text.map.stationOnMap, station.name)}
          data-fast={isFast(station)}
          data-chosen={station === chosen}
          data-match={matches.includes(station)}
          data-hinted={station.id === hinted}
          data-approximate={station.approximate}
          data-high={station.place.y < 0.42}
          onClick={() => onChoose(station)}
          className="station on-map"
          style={{ ...at(station.place), "--i": index } as Style}
        >
          <StationMark status={station.status} fast={isFast(station)} />
          <span className="station-label">{station.name}</span>
        </button>
      ))}
      {position && isOn(area.map, position) && (
        <You place={placeOn(area.map, position)} text={text} />
      )}
    </div>
  );
}

function You({ place, text }: { place: Place; text: Content["network"] }) {
  return (
    <span className="map-you on-map" style={at(place) as Style}>
      <span className="sr-only">{text.map.you}</span>
    </span>
  );
}
