import Image from "next/image";

import photo from "@/assets/photos/cta.jpg";
import { Eyebrow } from "@/components/eyebrow";
import { PillLink } from "@/components/pill-link";
import { closing } from "@/content/site";

export function Closing() {
  return (
    <section
      data-surface="dark"
      className="relative isolate overflow-hidden bg-black text-white"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-140 md:h-168 lg:h-full">
        <Image
          src={photo}
          alt={closing.photoAlt}
          fill
          placeholder="blur"
          sizes="(width < 48rem) 680px, 100vw"
          className="object-cover object-[35%_50%] md:object-[30%_60%] lg:object-[50%_calc(7.25rem-27.5vw)]"
        />
        <div aria-hidden="true" className="shade-closing absolute inset-0" />
      </div>

      <div className="shell flex min-h-220 flex-col justify-end gap-8 pt-24 pb-20 lg:min-h-[clamp(47rem,81vw,73rem)] lg:flex-row lg:items-end lg:justify-between lg:pb-24">
        <div>
          <Eyebrow>{closing.eyebrow}</Eyebrow>
          <h2 className="type-h2 mt-3 leading-[1.125]">
            {closing.title[0]}
            <br />
            {closing.title[1]}
          </h2>
        </div>

        <div className="max-w-[28.5625rem]">
          <p className="type-body text-white/80">{closing.text}</p>
          <div className="mt-7 flex flex-wrap gap-2 lg:mt-8">
            <PillLink href={closing.primary.href}>
              {closing.primary.label}
            </PillLink>
            <PillLink href={closing.secondary.href} tone="glass">
              {closing.secondary.label}
            </PillLink>
          </div>
        </div>
      </div>
    </section>
  );
}
