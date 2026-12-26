import Image, { type StaticImageData } from "next/image";

import appPhoto from "@/assets/photos/charging-app.jpg";
import fastPhoto from "@/assets/photos/fast-charging.jpg";
import homePhoto from "@/assets/photos/home-charging.jpg";
import publicPhoto from "@/assets/photos/public-charging.jpg";
import { Eyebrow } from "@/components/eyebrow";
import { ArrowHook } from "@/components/icons";
import { services } from "@/content/site";

type Service = (typeof services.items)[number];

const photos: Record<Service["id"], StaticImageData> = {
  fast: fastPhoto,
  home: homePhoto,
  public: publicPhoto,
  app: appPhoto,
};

export function Services() {
  return (
    <section id="services" className="shell pt-16 pb-20 lg:pt-30 lg:pb-30">
      <div className="text-center">
        <Eyebrow>{services.eyebrow}</Eyebrow>
        <h2 className="type-h2 mt-3 text-balance">
          {services.title[0]} <br className="max-md:hidden" />
          {services.title[1]}
        </h2>
      </div>

      <div className="mt-10 grid gap-5 lg:mt-16 xl:grid-cols-2">
        {services.items.map((service, index) => (
          <ServiceCard key={service.id} service={service} number={index + 1} />
        ))}
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  number,
}: {
  service: Service;
  number: number;
}) {
  return (
    <article
      id={`${service.id}-charging`}
      className="grid scroll-mt-24 grid-rows-[auto_auto_1fr] gap-x-6 rounded-3xl bg-mist p-4 sm:grid-cols-[minmax(0,1fr)_48.5%] sm:grid-rows-[auto_1fr] xl:gap-x-2"
    >
      <h3 className="type-title px-2 pt-2 xl:whitespace-nowrap">
        {`0${number} - ${service.title}`}
      </h3>

      <Image
        src={photos[service.id]}
        alt={service.photoAlt}
        placeholder="blur"
        sizes="(width < 40rem) 85vw, (width < 80rem) 44vw, 300px"
        className="mt-5 aspect-300/320 w-full rounded-2xl object-cover sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:aspect-300/428 sm:max-xl:aspect-300/300"
      />

      <div className="px-2 pt-6 pb-2 sm:self-end">
        <p className="text-base leading-5 font-medium tracking-tight">
          {`{ ${service.tag} }`}
        </p>
        <p className="type-body mt-3 max-w-[17.75rem] leading-[1.3125] text-black/75">
          {service.text}
        </p>
        <a
          href={service.href}
          className="group mt-8 inline-flex items-center gap-4 rounded-full pr-2"
        >
          <span className="grid size-12 place-items-center rounded-full border border-black/15 transition-colors duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
            <ArrowHook className="size-4.5" />
          </span>
          <span className="text-xl font-medium tracking-tight underline decoration-1 underline-offset-4 md:text-2xl">
            Learn More
            <span className="sr-only"> about {service.title}</span>
          </span>
        </a>
      </div>
    </article>
  );
}
