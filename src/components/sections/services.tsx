import { Eyebrow } from "@/components/eyebrow";
import { Photo, widthAt } from "@/components/photo";
import { PhotoPlace } from "@/components/photo-place";
import { TripScreen } from "@/components/sections/app-screens";
import {
  ServicePanels,
  type Panel,
} from "@/components/sections/service-panels";
import { photos, type PhotoInfo } from "@/content/photos";
import { facts } from "@/content/stations";
import type { Content, ServiceId } from "@/content/types";
import { fill, formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Where the phone stands in the panel of the app, from its left edge. */
const PHONE_AT = { ltr: 0.73, rtl: 0.27 };

/** `focus` is what a closed panel looks at, as a share of the open one. */
const views: Record<
  ServiceId,
  { photo: PhotoInfo; focus?: [x: number, y: number]; className: string }
> = {
  fast: {
    photo: photos.besatChargers,
    focus: [0.44, 0.5],
    className: "object-[34%_50%]",
  },
  home: {
    photo: photos.tehranNight,
    focus: [0.38, 0.6],
    className: "object-[30%_74%]",
  },
  public: {
    photo: photos.freeway,
    focus: [0.52, 0.52],
    className: "object-[52%_50%]",
  },
  app: {
    photo: photos.tehranLights,
    className: "scale-110 object-[70%_50%] blur-md brightness-50",
  },
};

export function Services({ content }: { content: Content }) {
  const { services, units, locale, dir } = content;

  const panels = services.items.map((service): Panel => {
    const {
      photo,
      focus = [PHONE_AT[dir], 0.36],
      className,
    } = views[service.id];
    const isApp = service.id === "app";

    return {
      ...service,
      text: fill(
        service.text,
        formatNumber(facts.fast, locale),
        fill(units.kw, formatNumber(facts.strongest, locale)),
      ),
      focus,
      picture: (
        <>
          <Photo
            src={photo.src}
            alt={isApp ? "" : photo.alt[locale]}
            fill
            sizes={
              isApp
                ? "480px"
                : `(width < 64rem) max(100vw, ${widthAt("28rem", photo.src)}), ${widthAt("42rem", photo.src)}`
            }
            className={cn("object-cover", className)}
          />
          {isApp && (
            <div aria-hidden="true" className="phone overflow-clip">
              <TripScreen content={content} />
            </div>
          )}
        </>
      ),
      place: !isApp && <PhotoPlace photo={photo} content={content} />,
      half: isApp,
    };
  });

  return (
    <section id="services" className="shell pt-6 pb-24 lg:pb-40">
      <Eyebrow>{services.eyebrow}</Eyebrow>
      <h2 className="mt-3 max-w-[16em] text-[clamp(2.125rem,1.5rem+2.2vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.032em] text-balance fa:text-[clamp(2rem,1.4rem+1.8vw,3.125rem)] fa:leading-[1.35]">
        {services.title}
      </h2>
      <ServicePanels panels={panels} />
    </section>
  );
}
