import { Eyebrow } from "@/components/eyebrow";
import { Scene } from "@/components/scene";
import { StationFinder } from "@/components/sections/station-finder";
import { areas, facts, operators, regions } from "@/content/stations";
import { landmarks, maps } from "@/content/stations/maps";
import { sources } from "@/content/stations/sources";
import type { Station } from "@/content/stations/types";
import type { Content, Link, Locale } from "@/content/types";
import { areaAnchor } from "@/lib/anchors";
import { formatMonth } from "@/lib/format";
import { centreOf, placeOn } from "@/lib/geo";
import { statusOf, type AreaView } from "@/lib/stations";

export function Network({ content }: { content: Content }) {
  const { network, units, locale } = content;

  return (
    <Scene
      as="div"
      id="network"
      covered
      className="network under-sheet full-screen relative"
    >
      {areas.map(({ id }) => (
        <span
          key={id}
          id={areaAnchor(id)}
          className="full-screen absolute top-0"
        />
      ))}
      <section
        data-surface="dark"
        aria-labelledby="network-title"
        className="network-view opens isolate overflow-clip bg-night text-white"
      >
        <StationFinder
          areas={areasIn(locale)}
          country={maps.iran}
          towns={facts.towns}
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

function areasIn(locale: Locale): AreaView[] {
  return areas.map(({ id, name, stations }) => {
    const map = maps[id];
    const region = regions.find((region) => region.id === id);
    return {
      id,
      name: name[locale],
      isCity: !region,
      map,
      place: placeOn(maps.iran, centreOf(map)),
      share: (map.east - map.west) / (maps.iran.east - maps.iran.west),
      stations: stations.map((station) => ({
        id: station.id,
        area: id,
        name: station.name[locale],
        town: station.town?.[locale],
        address: station.address[locale],
        at: station.at,
        approximate: station.approximate,
        operator: station.operator && operators[station.operator][locale],
        plugs: station.plugs,
        hours: station.hours,
        access: station.access,
        status: statusOf(station),
        checked: station.checked && formatMonth(station.checked, locale),
        sources: sourcesOf(station, locale),
        note: station.note?.[locale],
        place: placeOn(map, station.at),
        inIran: placeOn(maps.iran, station.at),
      })),
      landmarks: region
        ? landmarks[region.id].map(({ name, at, ...rest }) => ({
            ...rest,
            name: name[locale],
            place: placeOn(map, at),
          }))
        : [],
    };
  });
}

/** Every page that lists the station. */
function sourcesOf(station: Station, locale: Locale): Link[] {
  const [latitude, longitude] = station.at;
  const onOpenStreetMap = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=18/${latitude}/${longitude}`;
  const links = station.sources.map((id) => ({
    label: sources[id].name[locale],
    href: sources[id].href ?? onOpenStreetMap,
  }));

  if (station.openChargeMap) {
    links.unshift({
      label: "Open Charge Map",
      href: `https://openchargemap.org/poi/details/${station.openChargeMap}`,
    });
  }
  return links;
}
