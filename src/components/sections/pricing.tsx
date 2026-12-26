import { BadgeCheckIcon } from "lucide-react";

import { Eyebrow } from "@/components/eyebrow";
import { ArrowStraight, Bolt, TwoStars } from "@/components/icons";
import { pricing } from "@/content/site";
import { cn } from "@/lib/utils";

type Plan = (typeof pricing.plans)[number];

export function Pricing() {
  return (
    <section id="pricing" className="shell pt-20 pb-20 lg:pt-30 lg:pb-30">
      <div className="text-center">
        <Eyebrow>{pricing.eyebrow}</Eyebrow>
        <h2 className="type-h2 mt-3 leading-[1.104] text-balance">
          {pricing.title[0]} <br className="max-md:hidden" />
          {pricing.title[1]}
        </h2>
      </div>

      <div className="mx-auto mt-10 grid max-w-[68.5rem] gap-5 md:grid-cols-2 lg:mt-15.5">
        {pricing.plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>
    </section>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const premium = plan.id === "premium";
  const Icon = premium ? TwoStars : Bolt;

  return (
    <article
      data-surface={premium ? "dark" : undefined}
      className={cn(
        "flex flex-col rounded-3xl p-6",
        premium ? "bg-black text-white" : "bg-mist",
      )}
    >
      <Icon aria-hidden="true" className="size-12" strokeWidth={1.2} />

      <h3 className="type-title mt-7">{plan.name}</h3>
      <p
        className={cn(
          "type-body mt-1.5 max-w-[24rem] text-pretty",
          premium ? "text-white/70" : "text-black/75",
        )}
      >
        {plan.text}
      </p>

      <p className="mt-6 flex items-baseline">
        <span className="text-[3.5rem] leading-16 font-[500] tracking-normal">
          {plan.price}
        </span>
        <span
          className={cn(
            "text-lg font-light tracking-tight",
            premium ? "text-white/80" : "text-black/75",
          )}
        >
          {plan.unit}
        </span>
      </p>

      <ul
        className={cn(
          "mt-6.75 mb-10.5 space-y-4 border-t pt-7.5 text-lg leading-7 font-light tracking-[-0.028em] lg:text-[1.1875rem] lg:leading-7",
          premium
            ? "border-white/10 text-white/85"
            : "border-black/6 text-black/85",
        )}
      >
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <BadgeCheckIcon
              aria-hidden="true"
              strokeWidth={premium ? 2 : 1.3}
              className={cn(
                "size-5.5 shrink-0",
                premium &&
                  "text-white *:first:fill-current *:last:stroke-black",
              )}
            />
            {feature}
          </li>
        ))}
      </ul>

      <a
        href={plan.action.href}
        className={cn(
          "group mt-auto flex h-16 items-center justify-center gap-2.5 rounded-full bg-white text-lg font-medium tracking-tight text-black md:text-xl",
          !premium && "shadow-[0_8px_16px_rgb(0_0_0/0.06)]",
        )}
      >
        {plan.action.label}
        <ArrowStraight className="size-3.5 transition-transform duration-300 ease-volt group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </article>
  );
}
