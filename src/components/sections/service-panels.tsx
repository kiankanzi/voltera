"use client";

import type { StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

import { ArrowHook } from "@/components/icons";
import { Photo } from "@/components/photo";
import type { Content, ServiceId } from "@/content/types";
import { fill } from "@/lib/format";

/** `focus` is what a closed panel looks at, as a share of the open one. */
const views: Record<
  ServiceId,
  { focus: [x: number, y: number]; position: string }
> = {
  fast: { focus: [0.56, 0.42], position: "50% 40%" },
  home: { focus: [0.59, 0.34], position: "50% 22%" },
  public: { focus: [0.5, 0.5], position: "50% 42%" },
  app: { focus: [0.47, 0.4], position: "50% 30%" },
};

const HOVER_DELAY_MS = 90;

const panelId = (id: ServiceId) => `${id}-charging`;

/**
 * Opens by click, tap or keyboard, by resting the mouse on a panel, and by a
 * link to it from elsewhere on the page.
 */
export function ServicePanels({
  text,
  photos,
}: {
  text: Content["services"];
  photos: Record<ServiceId, StaticImageData>;
}) {
  const [open, setOpen] = useState(0);
  const hover = useRef<number>(undefined);

  useEffect(() => {
    function openLinked() {
      const hash = window.location.hash.slice(1);
      const linked = text.items.findIndex(({ id }) => panelId(id) === hash);
      if (linked >= 0) setOpen(linked);
    }

    openLinked();
    window.addEventListener("hashchange", openLinked);
    return () => window.removeEventListener("hashchange", openLinked);
  }, [text]);

  return (
    <ul className="panels mt-10 lg:mt-16">
      {text.items.map((service, index) => {
        const { focus, position } = views[service.id];
        const isOpen = index === open;
        const bodyId = `service-${service.id}`;

        return (
          <li
            key={service.id}
            id={panelId(service.id)}
            data-open={isOpen}
            data-surface="dark"
            className="panel scroll-mt-4 bg-[#22282b] text-white"
            style={
              {
                "--i": index,
                "--after": index > open ? 1 : 0,
                "--is-open": isOpen ? 1 : 0,
                "--focus-x": focus[0],
                "--focus-y": focus[1],
              } as React.CSSProperties
            }
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse") return;
              hover.current = window.setTimeout(
                () => setOpen(index),
                HOVER_DELAY_MS,
              );
            }}
            onPointerLeave={() => window.clearTimeout(hover.current)}
          >
            <Photo
              src={photos[service.id]}
              alt={service.photoAlt}
              fill
              sizes="(width < 64rem) 94vw, (width < 90rem) 66vw, 920px"
              className="panel-photo object-cover"
              style={{ objectPosition: position }}
            />
            <div aria-hidden="true" className="panel-shade" />
            <div aria-hidden="true" className="panel-dim" />

            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={bodyId}
                onClick={() => setOpen(index)}
                className="panel-button absolute inset-0 cursor-pointer rounded-(--radius) -outline-offset-6 aria-expanded:cursor-default"
              >
                <span className="sr-only">{service.title}</span>
              </button>
            </h3>

            <p
              aria-hidden="true"
              className="panel-label pointer-events-none justify-between gap-4 px-5 text-xl leading-6 font-medium tracking-tight lg:flex-col lg:items-start lg:pb-7"
            >
              <span className="text-volt lg:order-first">+</span>
              <span className="max-lg:order-first">{service.title}</span>
            </p>

            <div
              id={bodyId}
              className="panel-body pointer-events-none absolute inset-0 flex flex-col justify-end gap-x-10 p-5 lg:p-9 xl:flex-row xl:items-end xl:justify-between"
            >
              <div>
                <p className="text-base leading-5 font-medium tracking-tight">
                  {`{ ${service.tag} }`}
                </p>
                <p
                  aria-hidden="true"
                  className="mt-3 text-[2rem] leading-none font-medium tracking-[-0.035em] lg:text-[3.25rem] fa:mt-1.5 fa:text-[1.875rem] fa:leading-[1.4] fa:lg:text-[2.75rem]"
                >
                  {service.title}
                </p>
                <p className="type-body mt-3 max-w-[24rem] text-white/85 lg:mt-4 lg:text-lg lg:leading-6.5">
                  {service.text}
                </p>
              </div>
              <a
                href={service.href}
                className="group pointer-events-auto mt-6 inline-flex shrink-0 items-center gap-3.5 self-start rounded-full pe-2 xl:mt-0 xl:self-end"
              >
                <span className="grid size-12 place-items-center rounded-full bg-white text-black transition-colors duration-300 group-hover:bg-volt">
                  <ArrowHook className="size-4.5" />
                </span>
                <span className="text-lg font-medium tracking-tight underline decoration-1 underline-offset-4 lg:text-xl">
                  {text.more}
                  <span className="sr-only">
                    {" "}
                    {fill(text.moreAbout, service.title)}
                  </span>
                </span>
              </a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
