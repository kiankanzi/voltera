import { Photo } from "@/components/photo";
import { JourneyConsole } from "@/components/sections/journey-console";
import { StationSearch } from "@/components/sections/station-search";
import { photos } from "@/content/photos";
import { facts } from "@/content/stations";
import type { Content } from "@/content/types";
import { areaAnchor } from "@/lib/anchors";
import { fill, formatNumber } from "@/lib/format";
import { stationIndex } from "@/lib/station-index";

/** The large cities come first in the index, the rest of the country after. */
const CITIES = 5;

/** One screen: Tehran at night, the search, and a road out of the city. */
export function Hero({ content }: { content: Content }) {
  const { hero, search, network, units, locale } = content;
  const photo = photos.miladTower;
  const index = stationIndex(locale);
  const number = (value: number) => formatNumber(value, locale);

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

        <JourneyConsole />
      </div>
    </section>
  );
}
