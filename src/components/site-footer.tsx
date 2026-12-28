import type { ComponentType, CSSProperties, SVGProps } from "react";

import { Aparat, Instagram, LinkedIn, Telegram } from "@/components/icons";
import { LanguageLink } from "@/components/language-link";
import { NearestStation } from "@/components/nearest-station";
import { Logo } from "@/components/logo";
import { UpdatesForm } from "@/components/updates-form";
import { company as ownDetails } from "@/content/company";
import { trips } from "@/content/trips";
import type { Content, Link, SocialId } from "@/content/types";
import { areaAnchor, tripAnchor } from "@/lib/anchors";
import { fill, formatNumber } from "@/lib/format";
import { stationIndex } from "@/lib/station-index";

const socialIcons: Record<SocialId, ComponentType<SVGProps<SVGSVGElement>>> = {
  instagram: Instagram,
  telegram: Telegram,
  aparat: Aparat,
  linkedin: LinkedIn,
};

/** `company`: only what is really there gets a place. */
export function SiteFooter({
  content,
  company = ownDetails,
}: {
  content: Content;
  company?: typeof ownDetails;
}) {
  const { footer, otherLanguage, units, locale } = content;
  const { email, address, socials, updates } = company;
  const reachable = Boolean(email || address || socials.length);

  const groups: {
    title: string;
    /** In one column of its list. */
    rows: number;
    links: (Link & { detail?: string })[];
  }[] = [
    {
      title: footer.stations,
      rows: 5,
      links: stationIndex(locale).areas.map(({ id, name, count }) => ({
        label: name,
        href: `#${areaAnchor(id)}`,
        detail: formatNumber(count, locale),
      })),
    },
    {
      title: footer.trips,
      rows: 4,
      links: trips.map(({ id, name, km }) => ({
        label: name[locale],
        href: `#${tripAnchor(id)}`,
        detail: fill(units.km, formatNumber(km, locale)),
      })),
    },
    { ...footer.help, rows: footer.help.links.length },
  ];

  return (
    <footer data-surface="dark" className="footer text-white">
      <div className="footer-panel">
        <div className="footer-top">
          <a
            href="#top"
            aria-label={content.header.home}
            className="-my-3 w-fit rounded-sm py-3"
          >
            <Logo className="w-44 max-w-full lg:w-56" />
          </a>
          <p className="type-lead text-white/85">{footer.line}</p>
          <NearestStation filter={content.network.nearby}>
            {footer.nearby}
          </NearestStation>
        </div>

        {(reachable || updates) && (
          <div className="footer-contact">
            {reachable && (
              <div>
                <h2 className="footer-title">{footer.contact}</h2>
                <address className="mt-3 grid justify-items-start gap-1 text-lg leading-8 not-italic">
                  {email && (
                    <a href={`mailto:${email}`} className="hover:underline">
                      <bdi dir="ltr">{email}</bdi>
                    </a>
                  )}
                  {address && <span>{address[locale]}</span>}
                </address>
                {socials.length > 0 && (
                  <ul className="mt-5 flex gap-2">
                    {socials.map(({ id, name, href }) => {
                      const Icon = socialIcons[id];
                      return (
                        <li key={id}>
                          <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={name[locale]}
                            className="glass grid size-11 place-items-center rounded-full transition-colors hover:border-white/30"
                          >
                            <Icon className="size-4.5" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
            {updates && (
              <div id="stay-connected">
                <h2 className="footer-title">{footer.updates.title}</h2>
                <div className="mt-3 max-w-md">
                  <UpdatesForm text={footer.updates} />
                </div>
              </div>
            )}
          </div>
        )}

        <div className="footer-links">
          {groups.map(({ title, rows, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="footer-title">{title}</h2>
              <ul style={{ "--rows": rows } as CSSProperties}>
                {links.map(({ label, href, detail }) => (
                  <li key={href}>
                    <a href={href}>
                      <span>{label}</span>
                      {detail && <span>{detail}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-end">
          <p>
            {footer.copyright}
            <span className="ms-6 inline-block">{footer.location}</span>
          </p>
          <LanguageLink
            language={otherLanguage}
            className="h-11 px-5 text-[0.9375rem]"
          />
          <a
            href="https://ravand.dev"
            target="_blank"
            rel="noopener"
            lang="en"
            dir="ltr"
            className="footer-maker"
          >
            Designed and Developed by <span>Ravand</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
