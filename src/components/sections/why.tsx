import { ShieldCheckIcon } from "lucide-react";
import Image from "next/image";
import type { ComponentType, SVGProps } from "react";

import glow from "@/assets/photos/why-glow.webp";
import photo from "@/assets/photos/why.jpg";
import { Eyebrow } from "@/components/eyebrow";
import { BatteryBolt, Leaves, TwoStars } from "@/components/icons";
import { Photo } from "@/components/photo";
import { Scene } from "@/components/scene";
import type { Content, ReasonId } from "@/content/types";
import { cn } from "@/lib/utils";

const icons: Record<ReasonId, ComponentType<SVGProps<SVGSVGElement>>> = {
  time: BatteryBolt,
  smart: TwoStars,
  dependable: ShieldCheckIcon,
  footprint: Leaves,
};

export function Why({ content }: { content: Content }) {
  const { why } = content;

  return (
    <Scene
      id="why"
      covered
      data-surface="dark"
      className="why under-sheet full-screen relative text-white"
    >
      <div data-stage className="stage opens isolate bg-black">
        <div className="why-view -z-10">
          <div className="why-camera will-change-transform">
            <Photo
              src={photo}
              alt={why.photoAlt}
              fill
              sizes="(width < 48rem) 1280px, (width < 64rem) 2000px, 151vw"
            />
            <ChargeLights />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_bottom,#000d,#0000_42%,#0000_58%,#000e_82%)] md:bg-[linear-gradient(to_top,#000d,#0006_24%,#0000_46%),linear-gradient(calc(90deg*var(--flip)),#000d,#0009_30%,#0000_62%)]"
          />
        </div>

        <div className="shell flex min-h-160 flex-col pt-24 pb-7 md:min-h-[max(100svh,44rem)] md:pt-[clamp(6rem,14svh,9rem)] md:pb-[clamp(1.5rem,5svh,3.5rem)] live:h-svh live:min-h-0">
          <Eyebrow>{why.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-[clamp(2.5rem,min(1.3rem+5vw,20svh-4.2rem),6rem)] leading-[0.98] font-[450] tracking-[-0.038em] fa:text-[clamp(2.25rem,min(1.2rem+4.3vw,17svh-3.4rem),5.25rem)] fa:leading-[1.25]">
            {why.title[0]}
            <br />
            {why.title[1]}
          </h2>
          <p className="type-body mt-4 max-w-[27rem] text-white/85 md:mt-6 md:text-lg md:leading-6.5">
            {why.text}
          </p>

          <div className="relative mt-auto max-md:mt-60 live:mt-auto">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-white/22"
            />
            <span
              aria-hidden="true"
              className="why-current absolute inset-x-0 top-0 h-0.5 bg-volt"
            />
            <ul className="reasons grid md:grid-cols-4 md:gap-x-5">
              {why.reasons.map((reason, index) => {
                const Icon = icons[reason.id];
                return (
                  <li
                    key={reason.id}
                    className={cn(
                      "reason flex gap-4 pt-5 max-md:border-b max-md:border-white/12 max-md:pb-5 md:flex-col md:gap-[clamp(1rem,10svh-2.5rem,3.5rem)] md:pt-6",
                      `why-light-${index + 1}`,
                    )}
                  >
                    <span className="reason-icon grid size-12 shrink-0 place-items-center rounded-[0.875rem] border bg-white/6 backdrop-blur-md">
                      <Icon className="size-6" strokeWidth={1.5} />
                    </span>
                    <div className="reason-text">
                      <h3 className="text-xl leading-7 font-medium tracking-[-0.026em] lg:text-[1.625rem] lg:leading-8">
                        {reason.title}
                      </h3>
                      <p className="type-body mt-1.5 max-w-[18.5rem] leading-[1.3125] text-white/90 md:mt-2.5">
                        {reason.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </Scene>
  );
}

/** Corners of the car's lights in the photo's pixels, first to last. */
const bars = [
  "1759,733 1818,739 1813,764 1756,758",
  "1761,696 1828,702 1823,727 1758,721",
  "1763,660 1838,666 1832,691 1760,685",
  "1763,623 1848,629 1843,654 1762,648",
];

function ChargeLights() {
  return (
    <>
      <Image
        src={glow}
        alt=""
        sizes="650px"
        className="why-glow absolute top-[17.311%] left-[38.462%] w-1/2"
      />
      <svg
        viewBox="0 0 2600 1733"
        aria-hidden="true"
        className="absolute inset-0 size-full"
      >
        {bars.map((points, index) => (
          <g key={points} className={`why-bar why-light-${index + 1}`}>
            <polygon
              points={points}
              fill="#4ade80"
              stroke="#4ade80"
              strokeWidth="26"
              strokeLinejoin="round"
              opacity="0.12"
            />
            <polygon
              points={points}
              fill="#64f79a"
              stroke="#64f79a"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </g>
        ))}
      </svg>
    </>
  );
}
