import { CheckIcon } from "lucide-react";

import { Eyebrow } from "@/components/eyebrow";
import { PillLink } from "@/components/pill-link";
import { ChargeCalculator } from "@/components/sections/charge-calculator";
import { cars } from "@/content/cars";
import { stations } from "@/content/stations";
import type { Content } from "@/content/types";
import { fill, formatNumber } from "@/lib/format";
import { isOpen, statusOf } from "@/lib/stations";

const heading =
  "text-[2rem] leading-none font-medium tracking-[-0.035em] lg:text-[2.5rem] fa:text-[1.75rem] fa:leading-[1.4] fa:lg:text-[2.125rem]";

/** The stations that take the Sharinet app. */
const ofMapna = stations.filter(
  (station) => station.operator === "mapna" && isOpen(statusOf(station)),
).length;

export function Plans({ content }: { content: Content }) {
  const { plans, dir, locale } = content;
  const { flexible, support } = plans;

  return (
    <section id="plans" className="sheet full-screen">
      <div className="shell pt-24 pb-24 lg:pt-40 lg:pb-40">
        <Eyebrow>{plans.eyebrow}</Eyebrow>
        <h2 className="type-section mt-3">
          {plans.title[0]} <br />
          {plans.title[1]}
        </h2>

        <div className="mt-10 rounded-[2rem] bg-mist p-5 md:p-10 lg:mt-16 lg:rounded-[2.5rem] lg:p-14">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div>
              <h3 className={heading}>{flexible.name}</h3>
              <p className="type-body mt-3 max-w-[26rem] text-black/75">
                {flexible.text}
              </p>
            </div>
            <ul className="flex flex-wrap gap-x-7 gap-y-2.5 text-lg leading-6.5 tracking-tight">
              {flexible.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2.5">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-volt text-black">
                    <CheckIcon
                      aria-hidden="true"
                      className="size-3.5"
                      strokeWidth={2.4}
                    />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 border-t border-black/10 pt-8 lg:mt-12 lg:pt-12">
            <ChargeCalculator
              cars={cars.map((car) => ({ ...car, name: car.name[locale] }))}
              text={content.calculator}
              units={content.units}
              locale={locale}
              dir={dir}
            >
              <PillLink href={flexible.action.href} tone="black">
                {flexible.action.label}
              </PillLink>
            </ChargeCalculator>
          </div>
        </div>

        <h3 className={`${heading} mt-20 lg:mt-32`}>{support.title}</h3>
        <div className="mt-8 grid gap-x-5 gap-y-14 lg:mt-12 lg:grid-cols-12">
          <div id="payment" className="scroll-mt-28 lg:col-span-5">
            <h4 className="text-xl leading-7 font-medium tracking-tight">
              {support.payment.title}
            </h4>
            <p className="type-lead mt-3 max-w-[30rem]">
              {fill(support.payment.text, formatNumber(ofMapna, locale))}
            </p>
            <p className="type-body mt-4 max-w-[30rem] text-black/75">
              {support.payment.others}
            </p>
            <PillLink
              href={support.payment.action.href}
              target="_blank"
              rel="noreferrer"
              tone="black"
              className="mt-8"
            >
              {support.payment.action.label}
              <span className="sr-only">
                {` (${content.network.details.newTab})`}
              </span>
            </PillLink>
          </div>

          <div
            id="road-numbers"
            className="scroll-mt-28 lg:col-span-6 lg:col-start-7"
          >
            <h4 className="text-xl leading-7 font-medium tracking-tight">
              {support.road.title}
            </h4>
            <ul className="mt-3 border-b border-black/12">
              {support.road.numbers.map(({ number, label }) => (
                <li key={number} className="border-t border-black/12">
                  <a
                    href={`tel:${number}`}
                    className="group flex items-baseline justify-between gap-6 py-3.5 -outline-offset-2 lg:py-4"
                  >
                    <span className="text-lg leading-7 tracking-tight underline-offset-6 group-hover:underline">
                      {label}
                    </span>
                    <span className="text-[2.5rem] leading-none font-medium tracking-[-0.04em] tabular-nums lg:text-[3.25rem]">
                      {formatNumber(Number(number), locale)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
