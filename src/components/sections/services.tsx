import appPhotoFa from "@/assets/photos/charging-app-fa.jpg";
import appPhoto from "@/assets/photos/charging-app.jpg";
import fastPhoto from "@/assets/photos/fast-charging.jpg";
import homePhoto from "@/assets/photos/home-charging.jpg";
import publicPhoto from "@/assets/photos/public-charging.jpg";
import { Eyebrow } from "@/components/eyebrow";
import { ServicePanels } from "@/components/sections/service-panels";
import type { Content } from "@/content/types";

export function Services({ content }: { content: Content }) {
  const { services, locale } = content;

  return (
    <section id="services" className="shell pt-6 pb-24 lg:pb-40">
      <Eyebrow>{services.eyebrow}</Eyebrow>
      <h2 className="mt-3 max-w-[16em] text-[clamp(2.125rem,1.5rem+2.2vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.032em] text-balance fa:text-[clamp(2rem,1.4rem+1.8vw,3.125rem)] fa:leading-[1.35]">
        {services.title}
      </h2>
      <ServicePanels
        text={services}
        photos={{
          fast: fastPhoto,
          home: homePhoto,
          public: publicPhoto,
          app: locale === "fa" ? appPhotoFa : appPhoto,
        }}
      />
    </section>
  );
}
