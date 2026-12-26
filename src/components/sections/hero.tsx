import Image from "next/image";

import current from "@/assets/photos/milad-tower-current.webp";
import { Photo } from "@/components/photo";
import { PillLink } from "@/components/pill-link";
import { Scene } from "@/components/scene";
import { ChargingStatus } from "@/components/sections/charging-status";
import { stops, trip } from "@/content/example";
import { photos } from "@/content/photos";
import { facts } from "@/content/stations";
import type { Content } from "@/content/types";
import { fill, formatNumber } from "@/lib/format";

export function Hero({ content }: { content: Content }) {
  const { hero, locale } = content;
  const { src, alt } = photos.miladTower;

  return (
    <Scene
      id="top"
      covered
      data-surface="dark"
      className="hero under-sheet full-screen relative text-white"
    >
      <div data-stage className="stage isolate bg-black">
        <div className="hero-view -z-10">
          <div className="hero-camera will-change-transform">
            <Photo
              src={src}
              alt={alt[locale]}
              fill
              preload
              fetchPriority="high"
              sizes="(width < 48rem) max(162vw, 150vh - 490px), (width < 64rem) max(147vw, 160vh - 675px), 180vw"
            />
            {/* The tail lights of the lanes out of the city, in green. A browser
                never loads it lazily while its clip is still closed. */}
            <Image
              src={current}
              alt=""
              loading="eager"
              fetchPriority="low"
              sizes="(width < 48rem) max(128vw, 118vh - 385px), (width < 64rem) max(116vw, 126vh - 530px), 141vw"
              className="hero-current"
            />
          </div>
          <div aria-hidden="true" className="hero-shade" />
        </div>

        <div className="hero-frame shell">
          <div className="hero-copy">
            <h1 className="type-display">
              {hero.title.map((line, index) => (
                <span
                  key={line}
                  className="-mb-[0.18em] block overflow-clip pb-[0.18em]"
                >
                  <span
                    className="rise block"
                    style={{ "--i": index } as React.CSSProperties}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <div
              className="appear"
              style={{ "--delay": "250ms" } as React.CSSProperties}
            >
              <p className="type-lead mt-4 max-w-[18.5em] text-white/90 md:max-w-[22em] lg:max-w-[25em]">
                {fill(
                  hero.text,
                  formatNumber(facts.stations, locale),
                  formatNumber(facts.towns, locale),
                )}
              </p>
              <div className="mt-[clamp(1.25rem,4svh,2.75rem)] flex flex-col items-start gap-2 lg:flex-row">
                <PillLink href={hero.action.href} size="lg">
                  {hero.action.label}
                </PillLink>
                <PillLink href={hero.trip.href} size="lg" tone="glass">
                  {hero.trip.label}
                </PillLink>
              </div>
            </div>
          </div>

          <ChargingStatus content={content} className="hero-card appear" />
          <Journey content={content} />
        </div>
      </div>
    </Scene>
  );
}

/** Two places on the way, at their true distances, between start and end. */
const [mahtab] = trip.stops;
const distances = [0, mahtab.km, stops[0].km, trip.km];

/** The way from Tehran to Isfahan, a line that fills as the page scrolls. */
function Journey({ content }: { content: Content }) {
  const { hero, units, locale } = content;

  return (
    <div className="journey">
      <span aria-hidden="true" className="journey-line" />
      <span aria-hidden="true" className="journey-line journey-current" />
      <ol className="journey-stops">
        {distances.map((km, index) => (
          <li
            key={km}
            data-align={km === trip.km ? "end" : "start"}
            style={
              {
                "--at": (km / trip.km).toFixed(3),
                "--next": ((distances[index + 1] ?? 2 * km) / trip.km).toFixed(
                  3,
                ),
              } as React.CSSProperties
            }
            className="journey-stop"
          >
            <span aria-hidden="true" className="journey-dot" />
            <span className="journey-label text-lg leading-6 font-light tracking-snug whitespace-nowrap md:leading-7 md:max-lg:text-base xl:text-2xl xl:leading-7">
              {hero.journey[index]}
            </span>
            <span className="journey-km text-base leading-6 font-light tracking-snug whitespace-nowrap text-white/80 md:text-lg md:leading-7">
              {fill(units.km, formatNumber(Math.round(km), locale))}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
