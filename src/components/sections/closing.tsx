import { Eyebrow } from "@/components/eyebrow";
import { Photo } from "@/components/photo";
import { PhotoPlace } from "@/components/photo-place";
import { PillLink } from "@/components/pill-link";
import { Scene } from "@/components/scene";
import { car, stops, trip } from "@/content/example";
import { photos } from "@/content/photos";
import type { Content } from "@/content/types";
import { fill, formatCount, formatNumber } from "@/lib/format";

/** The end of the trip that began with the first screen. */
export function Closing({ content }: { content: Content }) {
  const { closing, trips, units, locale } = content;
  const photo = photos.khajuBridge;

  return (
    <Scene
      data-surface="dark"
      className="closing opens relative isolate overflow-clip bg-black text-white"
    >
      <div className="closing-photo">
        <Photo
          src={photo.src}
          alt={photo.alt[locale]}
          fill
          sizes="(width < 48rem) 900px, max(116vw, 174vh)"
          className="object-cover object-[50%_20%]"
        />
      </div>
      <div aria-hidden="true" className="closing-shade" />

      {/* The headline stands in the sky, the rest on the dark ground, with the
          lit bridge between them. */}
      <div className="closing-frame shell">
        <div>
          <Eyebrow>
            {fill(
              closing.eyebrow,
              fill(units.km, formatNumber(trip.km, locale)),
            )}
          </Eyebrow>
          <h2 className="closing-title mt-3 font-[450] text-balance">
            {closing.title[0]} <br className="max-md:hidden" />
            {closing.title[1]}
          </h2>
        </div>
        <div>
          <div className="flex flex-col gap-x-10 gap-y-7 lg:flex-row lg:items-end lg:justify-between">
            <p className="type-lead max-w-[36rem] text-white/90">
              {fill(
                closing.text,
                car.name[locale],
                formatCount(stops.length, trips.stops, locale),
              )}
            </p>
            <div className="flex shrink-0 flex-wrap gap-2">
              <PillLink href={closing.primary.href} size="lg">
                {closing.primary.label}
              </PillLink>
              <PillLink href={closing.secondary.href} size="lg" tone="glass">
                {closing.secondary.label}
              </PillLink>
            </div>
          </div>
          <PhotoPlace
            photo={photo}
            content={content}
            className="mt-8 text-white/80 lg:mt-12"
          />
        </div>
      </div>
    </Scene>
  );
}
