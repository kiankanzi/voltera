import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";

import { TextAction } from "@/components/action";
import { Eyebrow } from "@/components/eyebrow";
import { Photo } from "@/components/photo";
import { PhotoPlace } from "@/components/photo-place";
import { StationMark } from "@/components/sections/station-mark";
import { photos } from "@/content/photos";
import { areas } from "@/content/stations";
import { maps } from "@/content/stations/maps";
import type { Content } from "@/content/types";
import { areaAnchor } from "@/lib/anchors";
import { comma, fill, formatNumber } from "@/lib/format";
import { placeOn } from "@/lib/geo";
import { isFast, isOpen, statusOf, strongest } from "@/lib/stations";

const tehran = areas.find(({ id }) => id === "tehran")!;
const example = tehran.stations.find(({ id }) => id === "tehran-milad-tower")!;

/** Three steps in a row, joined by one cable. */
export function HowItWorks({ content }: { content: Content }) {
  const { how, locale } = content;
  const { find, charge, pay } = how.steps;

  return (
    <section id="how-it-works" className="bg-white">
      <div className="shell pt-20 pb-28 lg:pt-28 lg:pb-40">
        <Eyebrow>{how.eyebrow}</Eyebrow>
        <h2 className="type-title mt-3 text-balance">{how.title}</h2>

        <ol className="how-steps">
          <Step
            number={1}
            {...find}
            picture={<FoundStation content={content} />}
            content={content}
          >
            <TextAction href={`#${areaAnchor(tehran.id)}`}>
              {fill(how.open, tehran.name[locale])}
            </TextAction>
          </Step>
          <Step
            number={2}
            {...charge}
            picture={
              <Picture photo={photos.eTaxi} focus="36% 50%" content={content} />
            }
            content={content}
          />
          <Step
            number={3}
            {...pay}
            picture={
              <Picture
                photo={photos.pavehRoad}
                focus="58% 50%"
                content={content}
              />
            }
            content={content}
          >
            <TextAction href={how.app.href} target="_blank" rel="noreferrer">
              {how.app.label}
              <span className="sr-only">
                {` (${content.network.details.newTab})`}
              </span>
            </TextAction>
          </Step>
        </ol>
      </div>
    </section>
  );
}

function Step({
  number,
  title,
  text,
  picture,
  content,
  children,
}: {
  number: number;
  title: string;
  text: string;
  picture: ReactNode;
  content: Content;
  children?: ReactNode;
}) {
  return (
    <li className="how-step">
      <div data-surface="dark" className="how-picture">
        {picture}
      </div>
      <span aria-hidden="true" className="how-number">
        {formatNumber(number, content.locale)}
      </span>
      <div className="how-text">
        <h3 className="type-name">{title}</h3>
        <p className="type-body mt-1.5 text-black/75">{text}</p>
        {children}
      </div>
    </li>
  );
}

function Picture({
  photo,
  focus,
  content,
}: {
  photo: (typeof photos)[keyof typeof photos];
  focus: string;
  content: Content;
}) {
  return (
    <>
      <Photo
        src={photo.src}
        alt={photo.alt[content.locale]}
        fill
        sizes="(width < 48rem) 100vw, (width < 64rem) 60vw, 34vw"
        className="object-cover"
        style={{ objectPosition: focus }}
      />
      <PhotoPlace photo={photo} content={content} className="how-place" />
    </>
  );
}

/** The map of Tehran with its real stations, and what it tells about one. */
function FoundStation({ content }: { content: Content }) {
  const { network, units, locale } = content;
  const map = maps.tehran;
  const [[plug, , count]] = example.plugs;
  const facts = [
    fill(units.kw, formatNumber(strongest(example), locale)),
    network.plugs[plug],
    count && fill(network.details.plugCount.other, formatNumber(count, locale)),
  ].filter(Boolean);
  const { x, y } = placeOn(map, example.at);

  return (
    <div
      className="how-map"
      style={{ "--look-at-x": x, "--look-at-y": y } as CSSProperties}
    >
      <div className="how-map-sheet">
        <Image
          src={map.image}
          alt={fill(network.map.cityAlt, tehran.name[locale])}
          fill
          sizes="(width < 48rem) 640px, 1500px"
        />
        {tehran.stations
          .filter((station) => isOpen(statusOf(station)))
          .map((station) => {
            const place = placeOn(map, station.at);
            return (
              <span
                key={station.id}
                className="how-map-mark"
                data-found={station === example}
                data-fast={isFast(station)}
                style={{ "--x": place.x, "--y": place.y } as CSSProperties}
              >
                <StationMark
                  status={statusOf(station)}
                  fast={isFast(station)}
                />
              </span>
            );
          })}
      </div>
      <div className="how-found">
        <p className="flex items-center gap-3">
          <StationMark status={statusOf(example)} fast />
          <span className="text-lg leading-7 font-medium">
            {example.name[locale]}
          </span>
        </p>
        <p className="type-note mt-1.5 text-white/75">
          {example.address[locale]}
        </p>
        <p className="mt-2.5 border-t border-white/12 pt-2.5 text-[0.9375rem] leading-6">
          {facts.map((fact, index) => (
            <span key={index}>
              {index > 0 && comma[locale]}
              <bdi>{fact}</bdi>
            </span>
          ))}
        </p>
      </div>
      <p dir="ltr" className="how-map-credit">
        <span>
          ©{" "}
          <a href="https://www.openstreetmap.org/copyright">
            OpenStreetMap contributors
          </a>
          , <a href="https://openchargemap.org">Open Charge Map</a> (CC BY 4.0)
        </span>
      </p>
    </div>
  );
}
