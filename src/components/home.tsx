import { JourneyProvider } from "@/components/journey";
import { About } from "@/components/sections/about";
import { Closing } from "@/components/sections/closing";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Network } from "@/components/sections/network";
import { Services } from "@/components/sections/services";
import { Trips } from "@/components/sections/trips";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader, type Menus } from "@/components/site-header";
import { trips } from "@/content/trips";
import type { Content } from "@/content/types";
import { areaAnchor, tripAnchor } from "@/lib/anchors";
import { fill, formatCount, formatNumber } from "@/lib/format";
import { journeyIn } from "@/lib/journey";
import { stationIndex } from "@/lib/station-index";

/**
 * The landing page in one language. Client components get only the texts that
 * they show, so nobody downloads the page in both languages.
 */
export function Home({ content }: { content: Content }) {
  return (
    <JourneyProvider
      data={journeyIn(content.locale)}
      text={content.journey}
      tripText={content.trips}
      units={content.units}
      locale={content.locale}
    >
      <a
        href="#main"
        className="fixed start-3 top-3 z-50 -translate-y-20 rounded-full bg-white px-5 py-3 font-medium text-black focus:translate-y-0"
      >
        {content.header.skip}
      </a>
      <SiteHeader
        text={content.header}
        menus={menusOf(content)}
        otherLanguage={content.otherLanguage}
        dir={content.dir}
      />
      <main id="main">
        <Hero content={content} />
        <About content={content} />
        <Services content={content} />
        <Trips content={content} />
        <HowItWorks content={content} />
        <Network content={content} />
        <Closing content={content} />
      </main>
      <SiteFooter content={content} />
    </JourneyProvider>
  );
}

/** What is in the sections with a list of places. */
export function menusOf({ locale, network, units }: Content): Menus {
  return {
    stations: stationIndex(locale).areas.map(({ id, name, count }) => ({
      label: name,
      href: `#${areaAnchor(id)}`,
      detail: formatCount(count, network.stations, locale),
      short: formatNumber(count, locale),
    })),
    trips: trips.map(({ id, name, km }) => ({
      label: name[locale],
      href: `#${tripAnchor(id)}`,
      detail: fill(units.km, formatNumber(km, locale)),
    })),
  };
}
