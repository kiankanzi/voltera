import Image from "next/image";
import { useState } from "react";

import { BoltSolid } from "@/components/icons";
import { highways } from "@/content/stations/highways";
import type { MapArea } from "@/content/stations/maps";
import type { CityId } from "@/content/stations/types";
import type { Content, Locale } from "@/content/types";
import { fill, formatCount, formatNumber } from "@/lib/format";
import { isOn, placeOn, type Place, type Position } from "@/lib/geo";
import { isFast, type CityView, type StationView } from "@/lib/stations";

type Style = React.CSSProperties;

/** Where the names stand, so that they stay clear of the motorways. */
const sides: Record<CityId, "east" | "west" | "south"> = {
  tehran: "east",
  mashhad: "south",
  isfahan: "east",
  karaj: "west",
  shiraz: "east",
};

const at = ({ x, y }: Place) => ({ "--x": x, "--y": y });

/**
 * The country at night. Opening a city sends the camera down into its streets:
 * both maps share one zoom, so the city stays where it is on the country.
 */
export function StationMap({
  cities,
  country,
  openCity,
  chosen,
  matches,
  hinted,
  position,
  onOpenCity,
  onChoose,
  onShowCountry,
  text,
  locale,
}: {
  cities: CityView[];
  country: MapArea;
  openCity: CityId | null;
  chosen: StationView | null;
  matches: StationView[];
  hinted: string | null;
  position: Position | null;
  onOpenCity: (id: CityId) => void;
  onChoose: (station: StationView) => void;
  onShowCountry: () => void;
  text: Content["network"];
  locale: Locale;
}) {
  // The camera comes back up from the city that it last went down to.
  const [focus, setFocus] = useState(cities[0].id);
  if (openCity && openCity !== focus) setFocus(openCity);

  // A city's map loads as soon as somebody shows interest in it.
  const [visited, setVisited] = useState<CityId[]>([]);
  const next = cities.find(({ id }) => id === openCity || id === hinted);
  if (next && !visited.includes(next.id)) setVisited([...visited, next.id]);

  const { place, share } = cities.find(({ id }) => id === focus)!;

  return (
    <div data-map className="map-view">
      <div className="map-drift">
        <div
          data-down={openCity !== null}
          className="map-camera"
          style={
            {
              "--city-x": place.x,
              "--city-y": place.y,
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
            </svg>
            {cities.map(({ id, name, place: middle }, index) => {
              const count = matches.filter(({ city }) => city === id).length;
              return (
                <button
                  key={id}
                  type="button"
                  // The list has the same cities in the tab order.
                  tabIndex={-1}
                  aria-label={fill(
                    text.map.stationOnMap,
                    `${name} ${formatCount(count, text.stations, locale)}`,
                  )}
                  data-side={sides[id]}
                  data-match={count > 0}
                  data-hinted={id === hinted}
                  onClick={() => onOpenCity(id)}
                  className="city-light on-map"
                  style={
                    {
                      ...at(middle),
                      "--count": count,
                      "--i": index,
                    } as Style
                  }
                >
                  <span className="city-label">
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

          {cities
            .filter(({ id }) => visited.includes(id))
            .map((city) => (
              <CityMap
                key={city.id}
                city={city}
                open={city.id === openCity}
                last={city.id === focus}
                chosen={chosen?.city === city.id ? chosen : null}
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

      {openCity ? (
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

function CityMap({
  city,
  open,
  last,
  chosen,
  matches,
  hinted,
  position,
  onChoose,
  text,
}: {
  city: CityView;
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
      className="city"
      style={{ "--look-x": look.x, "--look-y": look.y } as Style}
    >
      <div className="map">
        <Image
          src={city.area.image}
          alt={fill(text.map.cityAlt, city.name)}
          fill
          placeholder="blur"
          sizes="(width < 64rem) 120vw, 70vw"
        />
      </div>
      {/* the same map in full size, once somebody looks closer */}
      {wasClose && (
        <div className="map map-close">
          <Image src={city.area.image} alt="" fill sizes="240vw" />
        </div>
      )}

      {city.stations.map((station, index) => (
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
          onClick={() => onChoose(station)}
          className="station on-map"
          style={{ ...at(station.place), "--i": index } as Style}
        >
          <span className="station-core">
            <BoltSolid />
          </span>
          <span className="station-label">{station.name}</span>
        </button>
      ))}
      {position && isOn(city.area, position) && (
        <You place={placeOn(city.area, position)} text={text} />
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
