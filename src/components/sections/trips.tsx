import { TripPlanner } from "@/components/sections/trip-planner";
import { cars } from "@/content/cars";
import { destinationPhotos } from "@/content/photos";
import { stations } from "@/content/stations";
import { trips } from "@/content/trips";
import type { Content } from "@/content/types";
import { tripAnchor } from "@/lib/anchors";
import { powerOnTrips, statusOf, strongest } from "@/lib/stations";

/** Eight roads out of Tehran, each with the place that it leads to. */
export function Trips({ content }: { content: Content }) {
  const { locale, network } = content;
  const onTheWay = new Set(
    trips.flatMap(({ stops }) => stops.map(({ station }) => station)),
  );

  return (
    <section
      id="trips"
      data-surface="dark"
      aria-labelledby="trips-title"
      className="trips full-screen relative isolate bg-night text-white"
    >
      {trips.map(({ id }) => (
        <span
          key={id}
          id={tripAnchor(id)}
          className="full-screen absolute top-0"
        />
      ))}

      <TripPlanner
        trips={trips.map((trip) => {
          const { src, alt, place, focus } = destinationPhotos[trip.id];
          return {
            ...trip,
            name: trip.name[locale],
            road: trip.road[locale],
            towns: trip.towns.map(({ name, km }) => ({
              name: name[locale],
              km,
            })),
            photo: {
              src,
              focus,
              alt: alt[locale],
              place: place[locale],
            },
          };
        })}
        cars={cars.map((car) => ({ ...car, name: car.name[locale] }))}
        stations={stations
          .filter(({ id }) => onTheWay.has(id))
          .map((station) => ({
            id: station.id,
            name: station.name[locale],
            kw: strongest(station) || null,
            tripKw: powerOnTrips(station),
            status: statusOf(station),
          }))}
        text={content.trips}
        statuses={network.status}
        units={content.units}
        locale={locale}
      />
    </section>
  );
}
