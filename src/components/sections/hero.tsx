import photoRtl from "@/assets/photos/hero-rtl.jpg";
import photo from "@/assets/photos/hero.jpg";
import { Photo } from "@/components/photo";
import { PillLink } from "@/components/pill-link";
import { Scene } from "@/components/scene";
import { ChargingStatus } from "@/components/sections/charging-status";
import type { Content } from "@/content/types";
import { formatNumber } from "@/lib/format";

export function Hero({ content }: { content: Content }) {
  const { hero, dir } = content;

  return (
    <Scene
      id="top"
      covered
      data-surface="dark"
      className="hero under-sheet full-screen relative text-white"
    >
      <div data-stage className="stage isolate bg-black">
        <div className="hero-view -z-10">
          {/* From right to left the whole scene is mirrored, except for the
              lettering on the charger: its photo is turned back. */}
          <div className="absolute inset-0 rtl:-scale-x-100">
            <div className="hero-camera will-change-transform">
              <Photo
                src={dir === "rtl" ? photoRtl : photo}
                alt={hero.photoAlt}
                fill
                preload
                fetchPriority="high"
                sizes="(width < 48rem) 680px, (width < 68rem) 1200px, 130vw"
                className="rtl:-scale-x-100"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1/5 bg-linear-to-b from-black"
              />
              <Cable />
            </div>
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
              <p className="type-lead mt-4 max-w-[17.5em] text-white/90 md:max-w-[22em] md:max-lg:text-balance lg:max-w-[27em]">
                {hero.text}
              </p>
              <PillLink
                href={hero.action.href}
                size="lg"
                className="mt-[clamp(1.25rem,4svh,3rem)]"
              >
                {hero.action.label}
              </PillLink>
            </div>
          </div>

          <ChargingStatus content={content} className="hero-card appear" />
          <Journey content={content} />
        </div>
      </div>
    </Scene>
  );
}

/** The two halves of the cable that the photo shows, in its own pixels. */
const cable = {
  down: "M2566 1560C2566 1566 2567 1575 2566 1594C2565 1613 2565 1644 2563 1674C2561 1704 2560 1739 2556 1771C2552 1803 2546 1836 2540 1868C2534 1900 2526 1933 2518 1965C2510 1997 2503 2026 2495 2061C2487 2096 2477 2136 2469 2174C2461 2212 2452 2249 2445 2287C2438 2325 2432 2362 2427 2400C2422 2438 2418 2473 2415 2513C2412 2553 2410 2619 2409 2640",
  up: "M1575 2640C1570 2628 1553 2592 1545 2567C1537 2542 1528 2516 1521 2490C1514 2464 1507 2439 1501 2414C1495 2389 1489 2363 1485 2338C1481 2313 1476 2287 1473 2262C1470 2237 1469 2211 1467 2186C1465 2161 1464 2136 1462 2110C1460 2084 1457 2055 1454 2033C1451 2011 1446 1990 1442 1976C1438 1962 1435 1956 1430 1948C1425 1940 1420 1934 1411 1926C1402 1918 1388 1906 1377 1897C1366 1888 1351 1878 1346 1874",
};

/** Light running through the cable: a few soft strokes around a bright core. */
const light = [
  { width: 120, color: "#4ade80", opacity: 0.07 },
  { width: 70, color: "#4ade80", opacity: 0.12 },
  { width: 38, color: "#4ade80", opacity: 0.3 },
  { width: 22, color: "#4ade80", opacity: 0.95 },
  { width: 8, color: "#d8ffe6", opacity: 0.95 },
];

function Cable() {
  return (
    <svg
      viewBox="0 0 3200 2635"
      fill="none"
      strokeLinecap="round"
      aria-hidden="true"
      className="absolute inset-0 size-full"
    >
      <defs>
        <radialGradient id="plug-glow">
          <stop offset="0" stopColor="#4ade80" stopOpacity="0.42" />
          <stop offset="0.45" stopColor="#4ade80" stopOpacity="0.16" />
          <stop offset="1" stopColor="#4ade80" stopOpacity="0" />
        </radialGradient>
      </defs>
      {(["down", "up"] as const).map((half) => (
        <g key={half} className={`cable-${half}`}>
          {light.map((stroke) => (
            <path
              key={stroke.width}
              d={cable[half]}
              pathLength="1"
              stroke={stroke.color}
              strokeWidth={stroke.width}
              strokeOpacity={stroke.opacity}
            />
          ))}
        </g>
      ))}
      <ellipse
        cx="1240"
        cy="1900"
        rx="420"
        ry="360"
        fill="url(#plug-glow)"
        className="hero-plug-glow"
      />
    </svg>
  );
}

/** Where the five stops sit on the line, 0 to 1. */
const stops = [
  { at: 0, align: "start" },
  { at: 0.2333, align: "start" },
  { at: 0.5, align: "center" },
  { at: 0.694, align: "start" },
  { at: 1, align: "end" },
];

/** The five stops of a trip, along a line that fills as the page scrolls. */
function Journey({ content }: { content: Content }) {
  return (
    <div className="journey">
      <span aria-hidden="true" className="journey-line" />
      <span aria-hidden="true" className="journey-line journey-current" />
      <ol className="journey-stops">
        {stops.map((stop, index) => (
          <li
            key={stop.at}
            data-align={stop.align}
            style={
              {
                "--at": stop.at,
                "--next": stops[index + 1]?.at ?? 2,
              } as React.CSSProperties
            }
            className="journey-stop"
          >
            <span aria-hidden="true" className="journey-dot" />
            <span
              aria-hidden="true"
              className="journey-number text-lg leading-6 font-light tracking-tight md:text-2xl md:leading-8 xl:text-[1.875rem]"
            >
              {formatNumber(index + 1, content.locale, {
                minimumIntegerDigits: 2,
              })}
            </span>
            <span className="journey-label text-lg leading-6 font-light tracking-snug whitespace-nowrap md:leading-7 md:max-lg:text-base xl:text-2xl xl:leading-7">
              {content.hero.journey[index]}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
