"use client";

import {
  HouseIcon,
  MapPinIcon,
  RouteIcon,
  SquareParkingIcon,
  ZapIcon,
  type LucideIcon,
} from "lucide-react";
import type { StaticImageData } from "next/image";
import {
  useEffect,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { TextAction } from "@/components/action";
import { Amount } from "@/components/amount";
import { useJourney } from "@/components/journey";
import { Photo } from "@/components/photo";
import { PhotoCredit, type CreditText } from "@/components/photo-credit";
import type { Content, Counted, ServiceId } from "@/content/types";
import { estimateCharge } from "@/lib/charge";
import { fill, formatCount } from "@/lib/format";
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

type Network = {
  stations: number;
  towns: number;
  confirmed: number;
  counted: Counted;
};

const icons: Record<ServiceId, LucideIcon> = {
  home: HouseIcon,
  fast: ZapIcon,
  public: SquareParkingIcon,
  app: RouteIcon,
};

/** These say something about one car, so they are estimates. */
const estimated: ServiceId[] = ["home", "fast", "app"];

const anchorOf = (id: ServiceId) => `${id}-charging`;

/** One picture on the whole screen and, at its foot, what is in it for you. */
export function ServiceStage({
  services,
  text,
  network,
  children,
}: {
  services: Service[];
  text: Pick<Content["services"], "eyebrow" | "facts" | "estimate">;
  network: Network;
  children: ReactNode;
}) {
  const [open, setOpen] = useState<ServiceId>(services[0].id);
  /** Pictures load once they are asked for, and then stay. */
  const [seen, setSeen] = useState<ServiceId[]>([services[0].id]);

  function show(id: ServiceId) {
    setOpen(id);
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

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const forward = document.documentElement.dir === "rtl" ? -1 : 1;
    const now = services.findIndex(({ id }) => id === open);
    const last = services.length - 1;
    const next = {
      ArrowRight: now + forward,
      ArrowLeft: now - forward,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const { id } = services[(next + services.length) % services.length];
    show(id);
    document.getElementById(`service-tab-${id}`)?.focus();
  }

  const { photo: shown } = services.find(({ id }) => id === open)!;

  return (
    <div className="services-stage">
      {services.map(({ id }) => (
        <span key={id} id={anchorOf(id)} className="services-anchor" />
      ))}

      <div className="services-view">
        {services.map(({ id, photo }) => (
          <div
            key={id}
            aria-hidden={id !== open}
            className={cn("services-photo", id === open && "is-open")}
          >
            {(seen.includes(id) || id === services[1].id) && (
              <Photo
                src={photo.src}
                alt={photo.alt}
                fill
                // Cut on its sides, a picture is wider than its frame.
                sizes="(width < 30rem) 680px, (width < 48rem) 60rem, max(100vw, 165vh)"
                className="object-cover"
                style={{ objectPosition: photo.focus }}
              />
            )}
          </div>
        ))}
        <div aria-hidden="true" className="services-shade" />
        <p className="services-place">
          <MapPinIcon
            aria-hidden="true"
            className="mt-0.75 size-3.5 shrink-0"
            strokeWidth={1.75}
          />
          <span>
            {shown.place}
            {shown.credit && <PhotoCredit credit={shown.credit} />}
          </span>
        </p>
      </div>

      <div className="services-frame shell">
        <div className="services-head">{children}</div>

        <div className="services-panel panel">
          <div
            role="tablist"
            aria-label={text.eyebrow}
            className="services-tabs"
            onKeyDown={onKeyDown}
          >
            {services.map(({ id, title, tag }) => {
              const Icon = icons[id];
              return (
                <button
                  key={id}
                  id={`service-tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={id === open}
                  aria-controls={`service-${id}`}
                  tabIndex={id === open ? 0 : -1}
                  onClick={() => show(id)}
                >
                  <Icon
                    aria-hidden="true"
                    className="size-5 shrink-0"
                    strokeWidth={1.5}
                  />
                  <span>
                    <span className="services-name">{title}</span>
                    <span className="services-tag">{tag}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="services-bodies">
            {services.map(({ id, text: about, action }) => (
              <div
                key={id}
                id={`service-${id}`}
                role="tabpanel"
                aria-labelledby={`service-tab-${id}`}
                data-open={id === open}
                className="services-body"
              >
                <Figures id={id} text={text.facts} network={network} />
                <div className="services-text">
                  <p className="type-body text-white/85">{about}</p>
                  <TextAction href={action.href} className="mt-1.5">
                    {action.label}
                  </TextAction>
                  {estimated.includes(id) && (
                    <p className="type-note mt-1.5 text-white/70">
                      {text.estimate}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

type Figure = {
  value: string;
  label: string;
  /** Of a bar below the number, where it is a part of something. */
  share?: number;
};

/** A night at a home charger, and how full a fast one makes the battery. */
const NIGHT = { hours: 8, kw: 7, efficiency: 0.8 };
const FAST = { from: 20, to: 80, kw: [60, 120] };

/** On the freeway a car goes less far than its maker says. */
const ON_FREEWAYS = 0.65;

/** Two numbers for each service, worked out for the car of the page. */
function Figures({
  id,
  text,
  network,
}: {
  id: ServiceId;
  text: Content["services"]["facts"];
  network: Network;
}) {
  const { car, trips, plans, say, locale } = useJourney();

  const figures: Record<ServiceId, () => Figure[]> = {
    home() {
      const share = Math.min(
        1,
        (NIGHT.hours * NIGHT.kw * NIGHT.efficiency) / car.kwh,
      );
      return [
        {
          value: say.level(share * 100),
          label: fill(text.night, car.name),
          share,
        },
        {
          value: say.aboutKm(share * car.km * ON_FREEWAYS),
          label: text.nightKm,
        },
      ];
    },
    fast() {
      const { from, to } = FAST;
      const minutes = FAST.kw.map(
        (chargerKw) =>
          estimateCharge({ from, to, batteryKwh: car.kwh, chargerKw }).minutes,
      );
      return FAST.kw.map((kw, index) => ({
        value: say.time(minutes[index]),
        label: fill(text.fast, say.level(from), say.level(to), say.kw(kw)),
        share: minutes[index] / Math.max(...minutes),
      }));
    },
    public: () => [
      {
        value: formatCount(network.stations, network.counted, locale),
        label: fill(text.towns, say.number(network.towns)),
        share: 1,
      },
      {
        value: formatCount(network.confirmed, network.counted, locale),
        label: text.confirmed,
        share: network.confirmed / network.stations,
      },
    ],
    app() {
      const reached = trips.filter((trip) => !plans.get(trip.id)!.gap);
      const farthest = reached.reduce((far, trip) =>
        trip.km > far.km ? trip : far,
      );
      return [
        {
          value: formatCount(reached.length, text.destinations, locale),
          label: fill(text.reachable, say.number(trips.length), car.name),
          share: reached.length / trips.length,
        },
        {
          value: say.km(farthest.km),
          label: fill(text.farthest, farthest.name),
        },
      ];
    },
  };

  return (
    <dl className="services-figures">
      {figures[id]().map(({ value, label, share }) => (
        <div key={label}>
          <dt className="type-note text-white/75">{label}</dt>
          <dd className="figure">
            <Amount>{value}</Amount>
          </dd>
          <dd aria-hidden="true" className="meter" data-none={!share}>
            {share !== undefined && (
              <span style={{ "--share": share } as CSSProperties} />
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
