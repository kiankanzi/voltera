import { About } from "@/components/sections/about";
import { Closing } from "@/components/sections/closing";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Network } from "@/components/sections/network";
import { Pricing } from "@/components/sections/pricing";
import { Services } from "@/components/sections/services";
import { Why } from "@/components/sections/why";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Content } from "@/content/types";

/**
 * The landing page in one language. Client components get only the texts that
 * they show, so nobody downloads the page in both languages.
 */
export function Home({ content }: { content: Content }) {
  return (
    <>
      <a
        href="#main"
        className="fixed start-3 top-3 z-50 -translate-y-20 rounded-full bg-white px-5 py-3 font-medium text-black focus:translate-y-0"
      >
        {content.header.skip}
      </a>
      <SiteHeader
        text={content.header}
        otherLanguage={content.otherLanguage}
        dir={content.dir}
      />
      <main id="main">
        <Hero content={content} />
        <About content={content} />
        <Services content={content} />
        <Why content={content} />
        <HowItWorks content={content} />
        <Network content={content} />
        <Pricing content={content} />
        <Closing content={content} />
      </main>
      <SiteFooter content={content} />
    </>
  );
}
