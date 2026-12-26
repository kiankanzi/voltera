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

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-white px-5 py-3 font-medium text-black focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Why />
        <HowItWorks />
        <Network />
        <Pricing />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}
