import { Eyebrow } from "@/components/eyebrow";
import { Scene } from "@/components/scene";
import { StationFinder } from "@/components/sections/station-finder";
import { cities, operators } from "@/content/stations";
import { maps } from "@/content/stations/maps";
import type { Content, Locale } from "@/content/types";
import { centreOf, placeOn } from "@/lib/geo";
import type { CityView } from "@/lib/stations";

export function Network({ content }: { content: Content }) {
  const { network, units, locale } = content;

  return (
    <Scene
      as="div"
      id="network"
      covered
      className="network under-sheet full-screen"
    >
      <section
        data-surface="dark"
        aria-labelledby="network-title"
        className="network-view opens isolate overflow-clip bg-night text-white"
      >
        <StationFinder
          cities={citiesIn(locale)}
          country={maps.iran}
          text={network}
          units={units}
          locale={locale}
        >
          <Eyebrow>{network.eyebrow}</Eyebrow>
          <h2 id="network-title" className="network-title mt-3 font-[450]">
            {network.title[0]}
            <br />
            {network.title[1]}
          </h2>
        </StationFinder>
      </section>
    </Scene>
  );
}

function citiesIn(locale: Locale): CityView[] {
  return cities.map(({ id, name, stations }) => {
    const area = maps[id];
    return {
      id,
      name: name[locale],
      area,
      place: placeOn(maps.iran, centreOf(area)),
      share: (area.east - area.west) / (maps.iran.east - maps.iran.west),
      stations: stations.map((station) => ({
        ...station,
        city: id,
        name: station.name[locale],
        address: station.address[locale],
        operator: station.operator && operators[station.operator][locale],
        place: placeOn(area, station.at),
      })),
    };
  });
}
