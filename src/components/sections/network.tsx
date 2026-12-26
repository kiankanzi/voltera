import {
  CircleCheckIcon,
  ClockFadingIcon,
  EvChargerIcon,
} from "lucide-react";
import Image from "next/image";
import type { ComponentType, SVGProps } from "react";

import map from "@/assets/network-map.webp";
import { Eyebrow } from "@/components/eyebrow";
import { Bolt, PinOnGround } from "@/components/icons";
import { InView } from "@/components/in-view";
import { PillLink } from "@/components/pill-link";
import { StationMarkers } from "@/components/sections/station-markers";
import { network } from "@/content/site";

export function Network() {
  return (
    <section
      id="network"
      data-surface="dark"
      className="overflow-hidden bg-night text-white"
    >
      <div className="shell grid items-center gap-y-14 py-20 lg:grid-cols-[498fr_59fr_763fr] lg:py-29.5">
        <InView>
          <Eyebrow>{network.eyebrow}</Eyebrow>
          <h2 className="type-h2 mt-3 leading-[1.104]">
            {network.title[0]}
            <br />
            {network.title[1]}
          </h2>

          <ul className="mt-10 lg:mt-19">
            {network.points.map((point, index) => (
              <li
                key={point}
                style={{ "--i": index } as React.CSSProperties}
                className="relative flex h-16 items-center gap-3 text-xl font-light tracking-tight md:h-20 md:text-2xl"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#121315]">
                  <CircleCheckIcon
                    className="pop size-5 text-volt"
                    strokeWidth={1.5}
                  />
                </span>
                {point}
                {index < network.points.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="draw-x absolute inset-x-0 bottom-0 h-px bg-white/9"
                  />
                )}
              </li>
            ))}
          </ul>

          <PillLink href={network.action.href} className="mt-8 md:mt-6">
            {network.action.label}
          </PillLink>
        </InView>

        <InView
          id="network-map"
          className="scroll-mt-8 max-md:-mx-(--gutter) md:pb-6.25 lg:col-start-3"
        >
          <div className="@container relative">
            <Image
              src={map}
              alt={network.mapAlt}
              sizes="(width < 48rem) 100vw, (width < 64rem) 92vw, 763px"
              className="w-full"
            />
            <p className="glass absolute top-3 left-(--gutter) rounded-full px-4.25 py-2.5 text-[0.9375rem] leading-5 tracking-tight md:top-6.5 md:left-6.25 md:text-base">
              {network.mapLabel}
            </p>
            <StationMarkers />
          </div>

          <ul className="glass relative mx-(--gutter) mt-2 grid grid-cols-2 gap-x-3 gap-y-4 rounded-xl p-3 md:mx-6.25 md:pl-2.75 md:-mt-24.5 md:grid-cols-4 md:gap-x-0 md:pr-0">
            {network.highlights.map((item) => (
              <Highlight key={item.id} item={item} />
            ))}
          </ul>
        </InView>
      </div>
    </section>
  );
}

type HighlightItem = (typeof network.highlights)[number];

const highlightIcons: Record<
  HighlightItem["id"],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  nearby: PinOnGround,
  ready: EvChargerIcon,
  fast: Bolt,
  anytime: ClockFadingIcon,
};

function Highlight({ item }: { item: HighlightItem }) {
  const Icon = highlightIcons[item.id];

  return (
    <li className="flex items-center gap-2">
      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/8 bg-white/4 md:size-12 lg:max-xl:size-10">
        <Icon className="size-5.5" strokeWidth={1.5} />
      </span>
      <span className="flex flex-col tracking-tight">
        <span className="text-sm leading-5 font-light md:text-base md:leading-6 lg:max-xl:text-sm">
          {item.lead}
        </span>
        <span className="text-base leading-6 font-medium md:text-xl lg:max-xl:text-base">
          {item.label}
        </span>
      </span>
    </li>
  );
}
