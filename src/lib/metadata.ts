import type { Metadata } from "next";

import { facts } from "@/content/stations";
import type { Content } from "@/content/types";
import { fill, formatNumber } from "@/lib/format";

/** Used for absolute links in social previews. */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const paths = { fa: "/", en: "/en" };
const regions = { fa: "fa_IR", en: "en_US" };

export function metadataFor({ locale, site, otherLanguage }: Content) {
  const { name, title } = site;
  const description = fill(
    site.description,
    formatNumber(facts.stations, locale),
    formatNumber(facts.towns, locale),
  );

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: paths[locale],
      languages: { ...paths, "x-default": paths.fa },
    },
    openGraph: {
      type: "website",
      siteName: name,
      title,
      description,
      url: paths[locale],
      locale: regions[locale],
      alternateLocale: regions[otherLanguage.locale],
    },
    twitter: { card: "summary_large_image" },
  } satisfies Metadata;
}
