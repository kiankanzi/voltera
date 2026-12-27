"use client";

import { MapPinIcon } from "lucide-react";
import type { StaticImageData } from "next/image";
import { useEffect, useState, type ReactNode } from "react";

import { TextAction } from "@/components/action";
import { Photo } from "@/components/photo";
import { PhotoCredit, type CreditText } from "@/components/photo-credit";
import type { Content, ServiceId } from "@/content/types";
import { holdInPlace } from "@/lib/scroll";
import { cn } from "@/lib/utils";

type Service = Content["services"]["items"][number] & {
  photo: {
    src: StaticImageData;
    alt: string;
    /** What stays in the picture when it is cut. */
    focus: string;
    place: string;
    credit?: CreditText;
  };
};

/** As long as an entry takes to open in the styles, and a little more. */
const OPENING = 450;

/** Whether the list is a part of the page, and not beside its picture. */
const inOneColumn = () => !window.matchMedia("(width >= 64rem)").matches;

const anchorOf = (id: ServiceId) => `${id}-charging`;

/** A list that opens one service at a time, next to its picture. */
export function ServiceStage({
  services,
  children,
}: {
  services: Service[];
  children: ReactNode;
}) {
  const [open, setOpen] = useState<ServiceId | null>(services[0].id);
  /** The picture stays when its text is closed. */
  const [shown, setShown] = useState<ServiceId>(services[0].id);
  /** Pictures load once they are asked for, and then stay. */
  const [seen, setSeen] = useState<ServiceId[]>([services[0].id]);

  function show(id: ServiceId) {
    setOpen(id);
    setShown(id);
    setSeen((before) => (before.includes(id) ? before : [...before, id]));
  }

  // The footer links to charging at home.
  useEffect(() => {
    function openLinked() {
      const hash = window.location.hash.slice(1);
      const linked = services.find(({ id }) => anchorOf(id) === hash);
      if (linked) show(linked.id);
    }

    openLinked();
    window.addEventListener("hashchange", openLinked);
    return () => window.removeEventListener("hashchange", openLinked);
  }, [services]);

  return (
    <div className="services-frame shell">
      {services.map(({ id }) => (
        <span key={id} id={anchorOf(id)} className="services-anchor" />
      ))}
      <div className="services-head">{children}</div>

      <div className="services-view">
        {services.map(({ id, photo }) => (
          <figure
            key={id}
            aria-hidden={id !== shown}
            className={cn("services-photo", id === shown && "is-open")}
          >
            {(seen.includes(id) || id === services[1]?.id) && (
              <Photo
                src={photo.src}
                alt={photo.alt}
                fill
                // Cut on its sides, a picture is wider than its frame.
                sizes="(width < 64rem) max(100vw, 50rem), max(66vw, 165vh)"
                className="object-cover"
                style={{ objectPosition: photo.focus }}
              />
            )}
            <figcaption>
              <MapPinIcon
                aria-hidden="true"
                className="mt-0.75 size-3.5 shrink-0"
                strokeWidth={1.75}
              />
              <span>
                {photo.place}
                {photo.credit && (
                  <PhotoCredit
                    credit={photo.credit}
                    tabIndex={id === shown ? undefined : -1}
                  />
                )}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <ul className="services-list">
        {services.map(({ id, title, tag, text, action }) => (
          <li key={id} data-open={id === open}>
            <h3>
              <button
                type="button"
                aria-expanded={id === open}
                aria-controls={`service-${id}`}
                onClick={({ currentTarget }) => {
                  if (inOneColumn()) holdInPlace(currentTarget, OPENING);
                  if (id === open) setOpen(null);
                  else show(id);
                }}
              >
                <span className="type-name grow">{title}</span>
                <span className="services-tag">{tag}</span>
                <svg
                  viewBox="0 0 18 18"
                  aria-hidden="true"
                  className="size-4.5 shrink-0 stroke-volt stroke-[1.6]"
                >
                  <path d="M2 9h14" />
                  <path d="M9 2v14" className="services-plus" />
                </svg>
              </button>
            </h3>
            <div id={`service-${id}`} className="services-more">
              <div>
                <div className="services-text">
                  <p className="type-body text-white/85">{text}</p>
                  <TextAction href={action.href} className="mt-2">
                    {action.label}
                  </TextAction>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
