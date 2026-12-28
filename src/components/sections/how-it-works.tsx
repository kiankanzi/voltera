import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";

import { TextAction } from "@/components/action";
import { Eyebrow } from "@/components/eyebrow";
import { Photo } from "@/components/photo";
import { PhotoPlace } from "@/components/photo-place";
import { SocketGuide } from "@/components/sections/socket-guide";
import { StationMark } from "@/components/sections/station-mark";
import { photos } from "@/content/photos";
import { areas, stations } from "@/content/stations";
import { maps } from "@/content/stations/maps";
import type { Content } from "@/content/types";
import { areaAnchor } from "@/lib/anchors";
import { comma, fill, formatCount, formatNumber } from "@/lib/format";
import { placeOn } from "@/lib/geo";
import {
  isFast,
  isOpen,
  sockets,
  statusOf,
  strongest,
  suits,
  type SocketId,
} from "@/lib/stations";

const tehran = areas.find(({ id }) => id === "tehran")!;
const example = tehran.stations.find(({ id }) => id === "tehran-milad-tower")!;

/** Three steps: a place on the map, the right plug, and back on the road. */
export function HowItWorks({ content }: { content: Content }) {
  const { how, network, locale } = content;
  const { find, charge, pay } = how.steps;
  const road = photos.pavehRoad;

  return (
    <section id="how-it-works" className="how">
      <div className="shell">
        <div className="how-head">
          <Eyebrow>{how.eyebrow}</Eyebrow>
          <h2 className="type-title mt-3 text-balance">{how.title}</h2>
        </div>

        <ol className="how-steps">
          <li className="how-card how-find">
            <div data-surface="dark" className="how-picture">
              <FoundStation content={content} />
            </div>
            <Step number={1} {...find} locale={locale}>
              <TextAction href={`#${areaAnchor(tehran.id)}`}>
                {fill(how.open, tehran.name[locale])}
              </TextAction>
            </Step>
          </li>

          <li className="how-card how-plug">
            <SocketGuide
              sockets={(Object.keys(sockets) as SocketId[]).map((id) => ({
                id,
                name: sockets[id].name,
                stations: fill(
                  network.withPlug,
                  formatCount(countWith(id), network.stations, locale),
                  sockets[id].name,
                ),
              }))}
              text={how.socket}
            />
            <Step number={2} {...charge} locale={locale} />
          </li>

          <li data-surface="dark" className="how-card how-road">
            <Photo
              src={road.src}
              alt={road.alt[locale]}
              fill
              sizes="(width < 30rem) 480px, (width < 48rem) 100vw, 90rem"
              className="object-cover object-[50%_92%] md:object-[50%_80%]"
            />
            <div aria-hidden="true" className="how-road-shade" />
            <Step number={3} {...pay} locale={locale}>
              <TextAction href={how.app.href} target="_blank" rel="noreferrer">
                {how.app.label}
                <span className="sr-only">
                  {` (${network.details.newTab})`}
                </span>
              </TextAction>
            </Step>
            <PhotoPlace photo={road} content={content} className="how-place" />
          </li>
        </ol>
      </div>
    </section>
  );
}

const countWith = (socket: SocketId) =>
  stations.filter(
    (station) =>
      isOpen(statusOf(station)) && suits(station, { fast: false, socket }),
  ).length;

function Step({
  number,
  title,
  text,
  locale,
  children,
}: {
  number: number;
  title: string;
  text: string;
  locale: Content["locale"];
  children?: ReactNode;
}) {
  return (
    <div className="how-text">
      <span aria-hidden="true" className="how-number">
        {formatNumber(number, locale)}
      </span>
      <div>
        <h3 className="type-name">{title}</h3>
        <p className="type-body mt-1">{text}</p>
        {children}
      </div>
    </div>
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
    <>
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
        <p dir="ltr" className="how-map-credit">
          <span>
            ©{" "}
            <a href="https://www.openstreetmap.org/copyright">
              OpenStreetMap contributors
            </a>
            , <a href="https://openchargemap.org">Open Charge Map</a> (CC BY
            4.0)
          </span>
        </p>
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
    </>
  );
}
