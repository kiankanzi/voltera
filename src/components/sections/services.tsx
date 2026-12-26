import { Eyebrow } from "@/components/eyebrow";
import { ServicePanels } from "@/components/sections/service-panels";
import { services } from "@/content/site";

export function Services() {
  return (
    <section id="services" className="shell pt-6 pb-24 lg:pb-40">
      <Eyebrow>{services.eyebrow}</Eyebrow>
      <h2 className="mt-3 max-w-[16em] text-[clamp(2.125rem,1.5rem+2.2vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.032em] text-balance">
        {services.title.join(" ")}
      </h2>
      <ServicePanels />
    </section>
  );
}
