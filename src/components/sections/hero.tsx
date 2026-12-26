import Image from "next/image";

import heroPhoto from "@/assets/photos/hero.jpg";
import { PillLink } from "@/components/pill-link";
import { ChargingStatus } from "@/components/sections/charging-status";
import { hero } from "@/content/site";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="top"
      data-surface="dark"
      className="relative isolate overflow-hidden bg-black text-white"
    >
      {/* On phones the photo has a fixed height and is anchored to the right,
          so the charger always sits beside the status card. */}
      <div className="absolute inset-x-0 top-15 -z-10 h-225 md:top-0 md:h-full">
        <Image
          src={heroPhoto}
          alt={hero.photoAlt}
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="(width < 48rem) 680px, (width < 68rem) 1100px, 100vw"
          className="object-cover object-[right_-9.75rem_top_0] md:object-[75%_0] lg:object-top min-[2200px]:object-[50%_22%]"
        />
        <div aria-hidden="true" className="shade-hero absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-black to-transparent md:hidden"
        />
      </div>

      <div className="shell relative flex flex-col pt-28 pb-12 md:h-[clamp(56.25rem,82vw,max(73.75rem,56vw))] md:pt-[clamp(8rem,12.15vw,10.95rem)] md:pb-14.5">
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
          <p className="type-lead mt-5 max-w-[17.5em] text-white/90 md:mt-4.5 md:max-w-[22em] md:max-lg:text-balance lg:max-w-[27em]">
            {hero.text}
          </p>
          <PillLink href={hero.action.href} size="lg" className="mt-8 md:mt-12">
            {hero.action.label}
          </PillLink>
        </div>

        <ChargingStatus className="appear mt-13 w-50 md:absolute md:top-[clamp(6.25rem,31.6vw-15rem,min(11.25vw,10.125rem))] md:right-(--gutter) md:mt-0 xl:w-[clamp(12.5rem,16.667vw,15rem)]" />

        <Journey />
      </div>
    </section>
  );
}

const alignment = {
  start: "md:items-start",
  center: "md:-translate-x-1/2 md:items-center",
  end: "md:-translate-x-full md:items-end",
};

/** The five stops of a trip: a list on phones, a line across the hero above. */
function Journey() {
  return (
    <ol className="relative mt-16 space-y-4 md:mt-auto md:h-23.25 md:space-y-0">
      <span
        aria-hidden="true"
        className="journey-line-y absolute top-3.5 bottom-3.5 left-1.25 w-px bg-white/60 md:hidden"
      />
      <span
        aria-hidden="true"
        className="journey-line absolute inset-x-1 top-12 hidden h-px bg-white/70 md:block"
      />
      {hero.journey.map((stop, index) => (
        <li
          key={stop.label}
          style={
            { "--at": `${stop.at}%`, "--i": index } as React.CSSProperties
          }
          className={cn(
            "grid grid-cols-[1.75rem_2.25rem_1fr] items-center md:absolute md:top-0 md:left-(--at) md:flex md:flex-col",
            alignment[stop.align],
          )}
        >
          <span
            aria-hidden="true"
            className="text-lg leading-7 font-light tracking-tight text-white/55 md:text-2xl md:leading-8 md:max-lg:text-white/75 xl:text-[1.875rem]"
          >
            0{index + 1}
          </span>
          <span
            aria-hidden="true"
            className="journey-dot size-2.75 rounded-full bg-white max-md:order-first md:my-2.5 md:size-3"
          />
          <span className="text-lg leading-7 font-light tracking-snug whitespace-nowrap md:mt-0.25 xl:text-2xl xl:leading-7">
            {stop.label}
          </span>
        </li>
      ))}
    </ol>
  );
}
