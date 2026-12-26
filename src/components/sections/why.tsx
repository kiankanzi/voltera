import { ShieldCheckIcon } from "lucide-react";
import Image from "next/image";
import type { ComponentType, SVGProps } from "react";

import photo from "@/assets/photos/why.jpg";
import { Eyebrow } from "@/components/eyebrow";
import { BatteryBolt, Leaves, TwoStars } from "@/components/icons";
import { InView } from "@/components/in-view";
import { why } from "@/content/site";

const icons: Record<
  (typeof why.reasons)[number]["id"],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  time: BatteryBolt,
  smart: TwoStars,
  dependable: ShieldCheckIcon,
  footprint: Leaves,
};

export function Why() {
  return (
    <section
      id="why"
      data-surface="dark"
      className="relative isolate flex flex-col overflow-hidden bg-black text-white lg:min-h-[clamp(52rem,71.11vw,64rem)]"
    >
      <div className="absolute inset-x-0 top-28 -z-10 h-140 lg:top-0 lg:h-full">
        <Image
          src={photo}
          alt=""
          fill
          placeholder="blur"
          sizes="(width < 64rem) 960px, 100vw"
          className="object-cover object-[52%_50%] lg:object-center"
        />
        <div aria-hidden="true" className="shade-why absolute inset-0" />
      </div>

      <div className="shell pt-16 lg:pt-14.75">
        <Eyebrow>{why.eyebrow}</Eyebrow>
        <h2 className="type-h2 mt-3">
          {why.title[0]}
          <br />
          {why.title[1]}
        </h2>
        <p className="type-body mt-4 max-w-[29rem] text-white/85 lg:mt-5">
          {why.text}
        </p>
      </div>

      <InView className="relative mt-64 lg:mt-auto">
        <span
          aria-hidden="true"
          className="draw-x absolute inset-x-0 top-0 h-px bg-white/20"
        />
        <ul className="shell grid sm:grid-cols-2 lg:grid-cols-[320fr_340fr_340fr_320fr]">
          {why.reasons.map((reason, index) => {
            const Icon = icons[reason.id];
            return (
              <li
                key={reason.id}
                style={{ "--i": index } as React.CSSProperties}
                className="relative flex gap-4 py-5 pr-4 max-sm:not-last:border-b max-sm:border-white/12 sm:flex-col sm:gap-0 lg:pb-14.5 lg:not-first:pl-5"
              >
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="draw-y absolute inset-y-0 left-0 hidden w-px bg-white/20 lg:block"
                  />
                )}
                <span className="glass grid size-12 shrink-0 place-items-center rounded-[0.875rem]">
                  <Icon className="size-6" strokeWidth={1.5} />
                </span>
                <div className="sm:mt-10 lg:mt-20">
                  <h3 className="type-title max-sm:text-xl">{reason.title}</h3>
                  <p className="type-body mt-2 max-w-[18.5rem] leading-[1.3125] text-white/80 sm:mt-3">
                    {reason.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </InView>
    </section>
  );
}
