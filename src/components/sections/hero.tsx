import { Photo } from "@/components/photo";
import { StationSearch } from "@/components/sections/station-search";
import { car, stops, trip } from "@/content/example";
import { photos } from "@/content/photos";
import { facts, stations } from "@/content/stations";
import type { Content } from "@/content/types";
import { areaAnchor, tripAnchor } from "@/lib/anchors";
import { fill, formatCount, formatNumber } from "@/lib/format";
import { stationIndex } from "@/lib/station-index";
import { minutesOf } from "@/lib/trip";

/** The large cities come first in the index, the rest of the country after. */
const CITIES = 5;

const firstStop = stations.find(({ id }) => id === stops[0].station)!;

/** One screen: Tehran at night, the search, and a real road out of the city. */
export function Hero({ content }: { content: Content }) {
  const { hero, search, trips: tripTexts, network, units, locale } = content;
  const photo = photos.miladTower;
  const index = stationIndex(locale);
  const number = (value: number) => formatNumber(value, locale);
  const km = (value: number) => fill(units.km, number(value));

  return (
    <section
      id="top"
      data-surface="dark"
      className="hero full-screen relative isolate bg-night text-white"
    >
      <div className="hero-view -z-10">
        <div className="hero-photo">
          <Photo
            src={photo.src}
            alt={photo.alt[locale]}
            fill
            preload
            fetchPriority="high"
            sizes="(width < 30rem) 680px, (width < 48rem) 860px, max(112vw, 165vh)"
            className="object-cover"
          />
        </div>
        <div aria-hidden="true" className="hero-shade" />
      </div>

      <div className="hero-frame shell">
        <div className="hero-text">
          <h1 className="type-display text-balance">{hero.title}</h1>
          <p className="type-lead mt-4 max-w-[33rem] text-white/85 lg:mt-5">
            {fill(hero.text, number(facts.stations), number(facts.towns))}
          </p>
          <StationSearch
            index={index}
            text={search}
            units={units}
            stations={network.stations}
            clear={network.clearSearch}
            locale={locale}
          />
          <nav aria-label={search.cities} className="mt-4">
            <ul className="hero-cities">
              {index.areas.slice(0, CITIES).map(({ id, name, count }) => (
                <li key={id}>
                  <a href={`#${areaAnchor(id)}`}>
                    {name}
                    <span>{number(count)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* The stations on the way to Isfahan, at their true distances. */}
        <div className="route-line">
          <div className="route-head">
            <p>
              <span className="font-medium text-white">
                {fill(hero.route, trip.name[locale], km(trip.km))}
              </span>
              <span className="route-with">
                {fill(
                  hero.with,
                  car.name[locale],
                  formatCount(stops.length, tripTexts.stops, locale),
                  fill(
                    units.minutes,
                    number(Math.round(minutesOf({ stops }) / 5) * 5),
                  ),
                )}
              </span>
            </p>
            <a href={`#${tripAnchor(trip.id)}`} className="route-link">
              {hero.trip}
            </a>
          </div>
          <div aria-hidden="true" className="route-track">
            <span className="route-light" />
            <span
              className="route-end"
              style={{ "--x": 0 } as React.CSSProperties}
            />
            {trip.stops.map(({ station, km }) => (
              <span
                key={station}
                className="route-stop"
                data-stop={stops.some((stop) => stop.station === station)}
                style={{ "--x": km / trip.km } as React.CSSProperties}
              />
            ))}
            <span
              className="route-end"
              style={{ "--x": 1 } as React.CSSProperties}
            />
          </div>
          <div className="route-names">
            <span>{tripTexts.from}</span>
            <span
              className="route-place"
              style={{ "--x": stops[0].km / trip.km } as React.CSSProperties}
            >
              {firstStop.name[locale]}
            </span>
            <span>{trip.name[locale]}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
