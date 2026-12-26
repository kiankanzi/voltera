import { CheckIcon } from "lucide-react";

import photoRtl from "@/assets/photos/hero-rtl.jpg";
import photo from "@/assets/photos/hero.jpg";
import { Eyebrow } from "@/components/eyebrow";
import { TwoStars } from "@/components/icons";
import { Photo } from "@/components/photo";
import { PillLink } from "@/components/pill-link";
import { ChargeCalculator } from "@/components/sections/charge-calculator";
import type { Content, Plan } from "@/content/types";

export function Pricing({ content }: { content: Content }) {
  const { pricing, dir, locale } = content;
  const { flexible, premium } = pricing;

  return (
    <section id="pricing" className="sheet full-screen">
      <div className="shell pt-24 pb-24 lg:pt-40 lg:pb-40">
        <Eyebrow>{pricing.eyebrow}</Eyebrow>
        <h2 className="type-section mt-3">
          {pricing.title[0]} <br className="max-md:hidden" />
          {pricing.title[1]}
        </h2>

        <div className="mt-10 grid gap-4 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_23.5rem]">
          <article className="rounded-[2rem] bg-mist p-5 md:p-10 lg:rounded-[2.5rem]">
            <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-5">
              <div>
                <h3 className="text-[2rem] leading-none font-medium tracking-[-0.035em] lg:text-[2.5rem] fa:text-[1.75rem] fa:leading-[1.4] fa:lg:text-[2.125rem]">
                  {flexible.name}
                </h3>
                <p className="type-body mt-3 max-w-[22rem] text-black/75">
                  {flexible.text}
                </p>
              </div>
              <Price plan={flexible} />
            </div>

            <div className="my-8 border-y border-black/10 py-8 lg:my-10 lg:py-10">
              <ChargeCalculator
                text={content.calculator}
                units={content.units}
                rate={pricing.rate}
                locale={locale}
                dir={dir}
              />
            </div>

            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-7">
              <Features plan={flexible} />
              <PillLink href={flexible.action.href} tone="black">
                {flexible.action.label}
              </PillLink>
            </div>
          </article>

          <article
            data-surface="dark"
            className="relative isolate flex min-h-160 flex-col overflow-clip rounded-[2rem] bg-black p-5 text-white md:p-10 lg:rounded-[2.5rem] lg:p-8"
          >
            <div className="absolute inset-x-0 top-0 -z-10 h-[84%]">
              <Photo
                src={dir === "rtl" ? photoRtl : photo}
                alt=""
                fill
                sizes="(width < 64rem) 1080px, 1300px"
                className="object-cover object-[90%_50%] rtl:object-[10%_50%]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#000b,#0003_30%,#0000_44%,#000b_70%,#000_96%)]" />
            </div>

            <h3 className="flex items-center justify-between text-[2rem] leading-none font-medium tracking-[-0.035em] lg:text-[2.5rem] fa:text-[1.75rem] fa:leading-[1.4] fa:lg:text-[2.125rem]">
              {premium.name}
              <TwoStars className="size-10 text-volt" strokeWidth={1.2} />
            </h3>
            <p className="type-body mt-3 max-w-[22rem] text-white/80">
              {premium.text}
            </p>

            <div className="mt-auto mb-8 pt-72">
              <Price plan={premium} large />
            </div>
            <div className="border-t border-white/16 pt-7">
              <Features plan={premium} />
            </div>
            <PillLink href={premium.action.href} className="mt-9 w-full">
              {premium.action.label}
            </PillLink>
          </article>
        </div>
      </div>
    </section>
  );
}

function Price({ plan, large = false }: { plan: Plan; large?: boolean }) {
  return (
    <p className="flex items-baseline gap-1 tracking-tight">
      <span
        className={
          large
            ? "text-[6.5rem] leading-[0.85] font-medium tracking-[-0.055em]"
            : "text-[3.5rem] leading-none font-medium tracking-[-0.045em]"
        }
      >
        {plan.price}
      </span>
      <span className="text-xl font-light">{plan.unit}</span>
    </p>
  );
}

function Features({ plan }: { plan: Plan }) {
  return (
    <ul className="space-y-2.5 text-lg leading-6.5 tracking-tight">
      {plan.features.map((feature) => (
        <li key={feature} className="flex items-center gap-3">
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
  );
}
