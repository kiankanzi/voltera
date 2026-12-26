import type { ComponentType, SVGProps } from "react";

import { Aparat, Instagram, LinkedIn, Telegram } from "@/components/icons";
import { LanguageLink } from "@/components/language-link";
import { Logo } from "@/components/logo";
import { Scene } from "@/components/scene";
import { UpdatesForm } from "@/components/updates-form";
import { areas } from "@/content/stations";
import { trips } from "@/content/trips";
import type { Content, Link, SocialId } from "@/content/types";
import { areaAnchor, tripAnchor } from "@/lib/anchors";
import { fill } from "@/lib/format";
import { cn } from "@/lib/utils";

const socialIcons: Record<SocialId, ComponentType<SVGProps<SVGSVGElement>>> = {
  instagram: Instagram,
  telegram: Telegram,
  aparat: Aparat,
  linkedin: LinkedIn,
};

export function SiteFooter({ content }: { content: Content }) {
  const { footer, otherLanguage, locale } = content;

  const groups: { title: string; links: Link[] }[] = [
    {
      title: footer.stations,
      links: areas.map(({ id, name }) => ({
        label: name[locale],
        href: `#${areaAnchor(id)}`,
      })),
    },
    {
      title: footer.trips,
      links: trips.map(({ id, name }) => ({
        label: fill(footer.tripTo, name[locale]),
        href: `#${tripAnchor(id)}`,
      })),
    },
    footer.help,
  ];

  return (
    <footer data-surface="dark" className="bg-black text-white">
      <div className="shell pt-14 pb-7 lg:pt-24">
        <div className="grid gap-x-5 gap-y-14 lg:grid-cols-12">
          <div
            id="stay-connected"
            className="scroll-mt-4 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-5 lg:col-span-5"
          >
            <h2 className="max-w-[8em] text-[2.25rem] leading-[1.06] font-medium tracking-[-0.035em] fa:leading-[1.35] fa:lg:text-[2.625rem] md:max-lg:row-span-2 lg:text-[3rem]">
              {footer.updates.title}
            </h2>
            <div className="mt-7 max-w-md md:max-lg:mt-0 lg:mt-9">
              <UpdatesForm text={footer.updates} />
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <ul className="flex gap-2">
                {footer.socials.map((social) => (
                  <SocialIcon key={social.id} {...social} />
                ))}
              </ul>
              <LanguageLink language={otherLanguage} className="h-12 px-5" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-xl leading-7 font-medium tracking-tight">
                  {group.title}
                </h2>
                <ul className="mt-2.5">
                  {group.links.map(({ label, href }) => (
                    <li key={href}>
                      <a
                        href={href}
                        className="inline-block py-1.5 text-base leading-6 font-light tracking-tight text-white/85 decoration-1 underline-offset-4 transition-colors hover:text-white hover:underline lg:text-lg lg:leading-6.5"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Scene as="div" className="relative mt-16 lg:mt-28">
          <Logo className="w-full text-[#1c1c1c]" />
          <div aria-hidden="true" className="wordmark-charge absolute inset-0">
            <Logo className="w-full" />
          </div>
        </Scene>

        <div className="mt-7 grid grid-cols-2 gap-x-8 gap-y-2 text-sm leading-5 tracking-tight text-white/85 md:mt-10 md:grid-cols-[1fr_auto_1fr]">
          <p>{footer.location}</p>
          <p className="max-md:order-last max-md:col-span-2">
            {footer.copyright}
          </p>
          <p className="justify-self-end">
            <bdi dir="ltr" className="whitespace-nowrap tabular-nums">
              {footer.phone}
            </bdi>{" "}
            <span className="whitespace-nowrap text-white/70">
              ({footer.example})
            </span>
          </p>
        </div>
        <p
          lang="en"
          dir="ltr"
          className="mt-6 border-t border-white/16 pt-6 text-center text-base leading-6 font-medium tracking-tight"
        >
          Designed and Developed by Ravand
        </p>
      </div>
    </footer>
  );
}

function SocialIcon({ id, label, href }: Content["footer"]["socials"][number]) {
  const Icon = socialIcons[id];
  const style = "glass grid size-12 place-items-center rounded-full";

  return (
    <li>
      {href ? (
        <a
          href={href}
          aria-label={label}
          className={cn(style, "transition-colors hover:border-white/30")}
        >
          <Icon className="size-4.75" />
        </a>
      ) : (
        <span role="img" aria-label={label} className={style}>
          <Icon className="size-4.75" />
        </span>
      )}
    </li>
  );
}
