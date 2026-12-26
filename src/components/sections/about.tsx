import Image from "next/image";

import photo from "@/assets/photos/about.jpg";
import { Eyebrow } from "@/components/eyebrow";
import { PillLink } from "@/components/pill-link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { about } from "@/content/site";

const columns = "lg:grid-cols-[426fr_214fr_680fr]";

export function About() {
  return (
    <section id="about" className="shell pt-20 pb-14 lg:pt-30.5 lg:pb-21.25">
      <div className={`grid gap-y-4 ${columns}`}>
        <Eyebrow>{about.eyebrow}</Eyebrow>
        <h2 className="type-h2 lg:col-span-2">
          {about.title[0]} <br className="max-sm:hidden" />
          {about.title[1]}
        </h2>
      </div>

      <div
        className={`mt-10 grid gap-x-8 gap-y-10 md:grid-cols-[2fr_3fr] lg:mt-16 lg:gap-0 ${columns}`}
      >
        <figure className="lg:row-span-2">
          <Image
            src={photo}
            alt={about.photoAlt}
            placeholder="blur"
            sizes="(width < 48rem) 92vw, (width < 90rem) 36vw, 426px"
            className="aspect-426/460 w-full rounded-[1.25rem] object-cover"
          />
          <figcaption className="mt-4.5 text-lg leading-7 font-light tracking-tight md:text-base lg:text-xl">
            {about.caption}
          </figcaption>
        </figure>

        <div className="flex flex-col items-start gap-7 lg:col-start-3 xl:flex-row xl:justify-between">
          <p className="type-body max-w-[22.25rem] text-black/80">
            {about.text}
          </p>
          <PillLink href={about.action.href} tone="black">
            {about.action.label}
          </PillLink>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue="1"
          className="md:col-span-2 lg:col-span-1 lg:col-start-3 lg:mt-27"
        >
          {about.points.map((point, index) => (
            <AccordionItem
              key={point.title}
              value={String(index)}
              className="pb-2 lg:pb-3"
            >
              <AccordionTrigger className="grid grid-cols-[3.25rem_1fr] pt-6 pb-4 font-light text-black/55 transition-colors duration-300 hover:text-black data-open:text-black md:grid-cols-[7.75rem_1fr] lg:pt-7.75 lg:pb-4.75">
                <span
                  aria-hidden="true"
                  className="text-lg leading-8 tracking-tight md:text-2xl md:leading-10"
                >
                  [0{index + 1}]
                </span>
                <span className="text-[1.375rem] leading-8 tracking-[-0.03em] md:text-[2rem] md:leading-10">
                  {point.title}
                </span>
              </AccordionTrigger>
              <AccordionContent className="type-body max-w-[39.5rem] pb-4 pl-13 text-black/80 md:pl-31 lg:pb-4.75">
                {point.text}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
