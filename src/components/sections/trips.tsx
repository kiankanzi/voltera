import { Photo } from "@/components/photo";
import { PhotoPlace } from "@/components/photo-place";
import { Scene } from "@/components/scene";
import { TripPlanner } from "@/components/sections/trip-planner";
import { cars } from "@/content/cars";
import { photos } from "@/content/photos";
import { stations } from "@/content/stations";
import { trips } from "@/content/trips";
import type { Content } from "@/content/types";
import { tripAnchor } from "@/lib/anchors";
import { powerOnTrips, statusOf, strongest } from "@/lib/stations";

export function Trips({ content }: { content: Content }) {
  const { locale, dir, network } = content;
  const photo = photos.desertRoad;
  const onTheWay = new Set(
    trips.flatMap(({ stops }) => stops.map(({ station }) => station)),
  );

  return (
    <Scene
      id="trips"
      covered
      data-surface="dark"
      className="trips under-sheet full-screen relative text-white"
    >
      {trips.map(({ id }) => (
        <span
          key={id}
          id={tripAnchor(id)}
          className="full-screen absolute top-0"
        />
      ))}
      <div data-stage className="stage opens isolate bg-black">
        <div className="trips-view -z-10">
          <div className="trips-camera will-change-transform">
            <Photo
              src={photo.src}
              alt={photo.alt[locale]}
              fill
              sizes={`(width < 64rem) max(100vw, 156vh, 1150px), max(${dir === "rtl" ? 188 : 133}vw, 206vh)`}
            />
          </div>
          <div aria-hidden="true" className="trips-shade" />
        </div>

        <TripPlanner
          trips={trips.map((trip) => ({
            ...trip,
            name: trip.name[locale],
            road: trip.road[locale],
            towns: trip.towns.map(({ name, km }) => ({
              name: name[locale],
              km,
            })),
          }))}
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
        >
          <PhotoPlace
            photo={photo}
            content={content}
            className="text-white/80"
          />
        </TripPlanner>
      </div>
    </Scene>
  );
}
