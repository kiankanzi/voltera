import { Eyebrow } from "@/components/eyebrow";
import { creditOf } from "@/components/photo-credit";
import { ServiceStage } from "@/components/sections/service-stage";
import { photos, type PhotoInfo } from "@/content/photos";
import { facts } from "@/content/stations";
import type { Content, ServiceId } from "@/content/types";
import { fill, formatNumber } from "@/lib/format";

const pictures: Record<ServiceId, { photo: PhotoInfo; focus: string }> = {
  home: { photo: photos.tehranHomes, focus: "30% 42%" },
  fast: { photo: photos.besatChargers, focus: "58% 50%" },
  public: { photo: photos.tehranAlborz, focus: "38% 50%" },
  app: { photo: photos.filbandRoad, focus: "52% 45%" },
};

/** Four ways to charge, each in its place and with what it does for one car. */
export function Services({ content }: { content: Content }) {
  const { services, network, locale } = content;

  return (
    <section
      id="services"
      data-surface="dark"
      aria-labelledby="services-title"
      className="services bg-night text-white"
    >
      <ServiceStage
        services={services.items.map((item) => {
          const { photo, focus } = pictures[item.id];
          return {
            ...item,
            text: fill(item.text, formatNumber(facts.fast, locale)),
            photo: {
              src: photo.src,
              alt: photo.alt[locale],
              focus,
              place: photo.place[locale],
              credit: creditOf(photo, content),
            },
          };
        })}
        text={services}
        network={{
          stations: facts.stations,
          towns: facts.towns,
          confirmed: facts.confirmed,
          counted: network.stations,
        }}
      >
        <Eyebrow>{services.eyebrow}</Eyebrow>
        <h2 id="services-title" className="type-title mt-3">
          {services.title[0]}
          <br />
          {services.title[1]}
        </h2>
      </ServiceStage>
    </section>
  );
}
