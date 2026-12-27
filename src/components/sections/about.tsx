import { Eyebrow } from "@/components/eyebrow";
import { StationMosaic } from "@/components/sections/station-mosaic";
import { areaPhotos } from "@/content/photos";
import { facts } from "@/content/stations";
import { known } from "@/content/stations/known";
import type { Content } from "@/content/types";
import { fill, formatNumber } from "@/lib/format";
import { stationIndex } from "@/lib/station-index";
import { FAST_KW } from "@/lib/stations";

/** What Voltera is, shown with where its stations are. */
export function About({ content }: { content: Content }) {
  const { about, network, units, locale } = content;
  const number = (value: number) => formatNumber(value, locale);

  return (
    <section id="about" data-surface="dark" className="bg-night text-white">
      <div className="shell py-20 lg:py-24">
        <div className="grid items-end gap-x-5 gap-y-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>{about.eyebrow}</Eyebrow>
            <h2 className="type-title mt-3">
              {about.title[0]}
              <br />
              {about.title[1]}
            </h2>
          </div>
          <p className="type-lead text-white/85 lg:col-span-5">
            {fill(about.text, number(facts.stations), number(facts.towns))}
          </p>
        </div>

        <StationMosaic
          index={stationIndex(locale)}
          known={known}
          photos={Object.fromEntries(
            Object.entries(areaPhotos).map(([id, { place, ...photo }]) => [
              id,
              { ...photo, place: place[locale] },
            ]),
          )}
          fast={{
            from: FAST_KW,
            strongest: facts.strongest,
            atStrongest: facts.atStrongest,
          }}
          text={about}
          status={network.status}
          stations={network.stations}
          units={units}
          locale={locale}
        />
      </div>
    </section>
  );
}
