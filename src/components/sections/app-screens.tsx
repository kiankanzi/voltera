import {
  BatteryFullIcon,
  CarFrontIcon,
  CheckIcon,
  PlugZapIcon,
  SearchIcon,
  SignalIcon,
  WifiIcon,
} from "lucide-react";
import Image from "next/image";

import { BoltSolid } from "@/components/icons";
import { LiveNumber } from "@/components/live-number";
import { Logo } from "@/components/logo";
import { car, charge, levels, route, station, streets } from "@/content/demo";
import * as example from "@/content/example";
import { stations } from "@/content/stations";
import type { Content } from "@/content/types";
import { fill, formatNumber } from "@/lib/format";
import { strongest } from "@/lib/stations";
import { cn } from "@/lib/utils";

/*
 * The app as the three steps see it. Sizes are in em, so the screens scale
 * with the phone around them. They illustrate the steps and are hidden from
 * assistive technology. The station, the streets, the route and the car are
 * real; the visit is an example and says so.
 */

type ScreenProps = { content: Content };

function StatusBar({ clock }: { clock: string }) {
  return (
    <div className="relative z-10 flex h-[2.9em] shrink-0 items-center justify-between px-[1.7em]">
      <span className="text-[0.82em] font-medium tracking-tight">{clock}</span>
      <span className="absolute top-[0.7em] left-1/2 h-[1.55em] w-[5.6em] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-[0.25em] [&>svg]:size-[0.95em]">
        <SignalIcon strokeWidth={2.6} className="rtl:-scale-x-100" />
        <WifiIcon strokeWidth={2.4} />
        <BatteryFullIcon strokeWidth={1.8} className="rtl:-scale-x-100" />
      </span>
    </div>
  );
}

function AppButton({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid h-[3em] place-items-center rounded-[1.2em] bg-black text-white">
      <span className="text-[0.95em] font-medium tracking-tight">
        {children}
      </span>
    </div>
  );
}

/* ---------------------------------------------------------------- find */

export function FindScreen({ content }: ScreenProps) {
  const { demo, network, units, locale } = content;
  const [[plug, kw, count]] = station.plugs;
  const facts = [
    network.plugs[plug],
    kw && fill(units.kw, formatNumber(kw, locale)),
    count && fill(network.details.plugCount.other, formatNumber(count, locale)),
  ];

  return (
    <div className="relative h-full bg-[#eef1f1]">
      <Image
        src={streets.image}
        alt=""
        fill
        sizes="340px"
        className="object-cover"
      />
      <svg
        viewBox="0 0 302 620"
        fill="none"
        className="absolute inset-0 size-full"
      >
        <path
          d={route.path}
          pathLength="1"
          stroke="#16a34a"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="route"
        />
        <circle {...centre(route.start)} r="17" fill="#000" fillOpacity="0.1" />
        <circle
          {...centre(route.start)}
          r="8"
          fill="#000"
          stroke="#fff"
          strokeWidth="3.5"
        />
        {streets.others.map(({ x, y }) => (
          <MapPin key={`${x} ${y}`} x={x} y={y} />
        ))}
        <MapPin {...streets.goal} chosen />
      </svg>

      <StatusBar clock={demo.clock} />
      <div className="relative mx-[1.1em] mt-[0.3em] flex h-[2.9em] items-center gap-[0.6em] rounded-[1.1em] bg-white px-[1em] shadow-[0_0.4em_1.4em_rgb(0_0_0/0.1)]">
        <SearchIcon className="size-[1.1em]" strokeWidth={2} />
        <span className="text-[0.9em] tracking-tight text-black/60">
          {demo.search}
        </span>
      </div>

      <div className="absolute inset-x-[0.7em] bottom-[0.7em]">
        <p
          dir="ltr"
          className="mb-[0.5em] w-fit rounded-full bg-white/85 px-[0.8em] text-[0.62em] leading-[1.9] text-black/75"
        >
          © OpenStreetMap
        </p>
        <div className="rounded-[2.1em] bg-white p-[1.1em] shadow-[0_-0.4em_2em_rgb(0_0_0/0.1)]">
          <div className="flex items-center gap-[0.8em]">
            <span className="grid size-[2.9em] place-items-center rounded-[0.95em] bg-black text-volt">
              <BoltSolid className="size-[1.4em]" />
            </span>
            <span className="flex flex-col tracking-tight">
              <span className="text-[1.05em] leading-[1.25] font-medium">
                {station.name[locale]}
              </span>
              <span className="text-[0.82em] text-black/60">
                {fill(
                  demo.distance,
                  fill(units.km, formatNumber(route.km, locale)),
                )}
              </span>
            </span>
          </div>
          <div className="mt-[0.9em] mb-[1em] flex gap-[0.4em]">
            {facts.filter(Boolean).map((fact) => (
              <span
                key={fact}
                className="grow rounded-[0.75em] bg-mist py-[0.5em] text-center text-[0.8em] font-medium tracking-tight whitespace-nowrap"
              >
                {fact}
              </span>
            ))}
          </div>
          <AppButton>{demo.actions.find}</AppButton>
        </div>
      </div>
    </div>
  );
}

const centre = ({ x, y }: { x: number; y: number }) => ({ cx: x, cy: y });

function MapPin({
  x,
  y,
  chosen = false,
}: {
  x: number;
  y: number;
  chosen?: boolean;
}) {
  const r = chosen ? 19 : 11;

  return (
    <g>
      {chosen && (
        <circle cx={x} cy={y} r="31" fill="#4ade80" fillOpacity="0.3" />
      )}
      <circle
        cx={x}
        cy={y}
        r={r}
        fill={chosen ? "#4ade80" : "#000"}
        stroke="#fff"
        strokeWidth="3"
      />
      <BoltSolid
        x={x - r * 0.55}
        y={y - r * 0.55}
        width={r * 1.1}
        height={r * 1.1}
        color={chosen ? "#000" : "#fff"}
      />
    </g>
  );
}

/* ---------------------------------------------------------------- charge */

/** The stretch of the scene in which the battery fills. */
const filling = { start: 0.36, end: 0.66 };

export function ChargeScreen({ content }: ScreenProps) {
  const { demo, network, units, calculator, locale } = content;
  const [[plug]] = station.plugs;

  return (
    <div className="flex h-full flex-col bg-white">
      <StatusBar clock={demo.clock} />
      <div className="flex items-center justify-between px-[1.3em] pt-[0.5em]">
        <Logo className="w-[6em]" />
        <span className="flex items-center gap-[0.4em] rounded-full bg-[#e3f9ea] px-[0.8em] py-[0.35em] text-[0.8em] font-medium tracking-tight">
          <span className="size-[0.5em] rounded-full bg-[#16a34a]" />
          {demo.charging}
        </span>
      </div>

      <div className="relative mx-auto mt-[1.1em] size-[12.6em]">
        <svg viewBox="0 0 224 224" fill="none" className="size-full -rotate-90">
          <circle cx="112" cy="112" r="98" strokeWidth="15" stroke="#eef0f0" />
          <circle
            cx="112"
            cy="112"
            r="98"
            strokeWidth="15"
            strokeLinecap="round"
            pathLength="1"
            className="level-ring stroke-volt"
            style={
              {
                "--from": levels.from / 100,
                "--to": levels.to / 100,
              } as React.CSSProperties
            }
          />
        </svg>
        <span className="absolute inset-0 grid place-content-center text-center">
          <span className="text-[3.2em] leading-none font-medium tracking-[-0.05em]">
            <InUnit unit={units.percent}>
              <LiveNumber {...levels} locale={locale} {...filling} />
            </InUnit>
          </span>
          <span className="mt-[0.35em] text-[0.85em] tracking-tight text-black/60">
            {demo.level}
          </span>
        </span>
      </div>

      <div className="mx-[1.1em] mt-[1.1em] grid grid-cols-2 gap-[0.6em] fa:grid-cols-[2fr_3fr]">
        <Stat label={demo.timeLeft} unit={units.minutes}>
          <LiveNumber
            from={Math.round(charge.minutes)}
            to={0}
            locale={locale}
            {...filling}
          />
        </Stat>
        <Stat label={demo.added} unit={units.kwh}>
          <LiveNumber
            from={0}
            to={charge.kwh}
            digits={1}
            locale={locale}
            {...filling}
          />
        </Stat>
      </div>

      <div className="mx-[1.1em] mt-[0.6em] grid grow content-center gap-[1em] rounded-[1.2em] bg-mist px-[1em] py-[0.8em]">
        <Part icon={<CarFrontIcon />} name={car.name[locale]}>
          {fill(
            calculator.battery,
            fill(units.kwh, formatNumber(car.kwh, locale)),
          )}
        </Part>
        <Part icon={<PlugZapIcon />} name={station.name[locale]}>
          <bdi>{network.plugs[plug]}</bdi>
          {locale === "fa" ? "، " : ", "}
          {fill(units.kw, formatNumber(strongest(station), locale))}
        </Part>
      </div>
      <div className="p-[1.1em] pt-[0.8em]">
        <AppButton>{demo.actions.charge}</AppButton>
      </div>
    </div>
  );
}

function Part({
  icon,
  name,
  children,
}: {
  icon: React.ReactNode;
  name: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-[0.8em] tracking-tight">
      <span className="[&>svg]:size-[1.5em] [&>svg]:stroke-[1.6]">{icon}</span>
      <span>
        <span className="block text-[0.95em] leading-[1.35] font-medium">
          {name}
        </span>
        <span className="block text-[0.8em] leading-[1.45] text-black/60">
          {children}
        </span>
      </span>
    </div>
  );
}

/** A number in the place that a unit such as `{} kWh` leaves for it. */
function InUnit({
  unit,
  className,
  children,
}: {
  unit: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [before, after] = unit.split("{}");
  return (
    <>
      {before}
      {children}
      <span className={className}>{after}</span>
    </>
  );
}

function Stat({
  label,
  unit,
  children,
}: {
  label: string;
  unit: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[1.2em] bg-mist px-[1em] py-[0.75em] tracking-tight">
      <p className="text-[0.8em] text-black/60">{label}</p>
      <p className="mt-[0.1em] text-[1.35em] font-medium">
        <InUnit unit={unit} className="fa:text-[0.6em]">
          {children}
        </InUnit>
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- pay */

export function PayScreen({ content }: ScreenProps) {
  const { demo, network, units, locale } = content;
  const [[plug]] = station.plugs;
  const receipt = [
    [
      demo.receipt.time,
      fill(units.minutes, formatNumber(Math.round(charge.minutes), locale)),
    ],
    [demo.receipt.station, station.name[locale]],
    [demo.receipt.charger, network.plugs[plug]],
    [demo.receipt.car, car.name[locale]],
  ];

  return (
    <div className="paid flex h-full flex-col bg-white">
      <StatusBar clock={demo.clock} />
      <div className="flex grow flex-col items-center px-[1.1em] pt-[1.9em] fa:pt-[1.2em]">
        <span className="grid size-[4.8em] place-items-center rounded-full bg-volt">
          <CheckIcon className="size-[2.3em]" strokeWidth={2.4} />
        </span>
        <p className="mt-[0.95em] text-[1.35em] font-medium tracking-tight">
          {demo.done}
        </p>
        <p className="mt-[0.5em] text-[3.6em] leading-none font-medium tracking-[-0.05em] tabular-nums">
          <InUnit
            unit={units.kwh}
            className="text-[0.42em] tracking-tight fa:mt-[0.6em] fa:block fa:text-center fa:text-[0.3em]"
          >
            {formatNumber(charge.kwh, locale, { maximumFractionDigits: 1 })}
          </InUnit>
        </p>

        <dl className="mt-[1.6em] w-full rounded-[1.4em] bg-mist px-[1.1em] fa:mt-[1.3em]">
          {receipt.map(([label, value], index) => (
            <div
              key={label}
              className={cn(
                "flex justify-between py-[0.8em] text-[0.92em] tracking-tight fa:py-[0.68em]",
                index > 0 && "border-t border-black/7",
              )}
            >
              <dt className="text-black/60">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-[0.9em] rounded-full border border-black/15 px-[0.9em] text-[0.78em] leading-[1.9] text-black/65">
          {demo.example}
        </p>
      </div>

      <div className="relative m-[1.1em]">
        <AppButton>{demo.actions.pay}</AppButton>
        <div className="paid-after absolute inset-0 flex items-center justify-center gap-[0.45em] bg-volt">
          <CheckIcon className="size-[1.15em]" strokeWidth={2.6} />
          <span className="text-[0.95em] font-medium tracking-tight">
            {demo.actions.paid}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- trip */

const { trip, stops, arrive } = example;

/** Its road from the side, 0 to 100 from the highest point down. */
const road = trip.heights
  .map((metres, step) => {
    const share = metres / trip.highest.metres;
    return `${step} ${(100 - 92 * share).toFixed(1)}`;
  })
  .join("L");

/** The trip of the first screen as the app plans it, in the dark. */
export function TripScreen({ content }: ScreenProps) {
  const { demo, trips: text, units, locale } = content;
  const level = (value: number) =>
    fill(units.percent, formatNumber(Math.round(value), locale));
  const nameOf = (id: string) =>
    stations.find((one) => one.id === id)!.name[locale];

  return (
    <div className="flex h-full flex-col bg-[#0a161c] text-white">
      <StatusBar clock={demo.clock} />
      <p className="px-[1.2em] pt-[0.9em] text-[1.5em] leading-[1.25] font-medium tracking-tight">
        {fill(text.title[0], trip.name[locale])}
      </p>
      <p className="px-[2em] pt-[0.4em] text-[0.9em] tracking-tight text-white/70">
        {fill(units.km, formatNumber(Math.round(trip.km), locale))}{" "}
        {fill(text.title[1], example.car.name[locale])}
      </p>

      <svg
        viewBox={`0 0 ${trip.heights.length - 1} 100`}
        preserveAspectRatio="none"
        fill="none"
        className="mt-[1.4em] h-[6.5em] w-full rtl:-scale-x-100"
      >
        <path
          d={`M0 100L${road}L${trip.heights.length - 1} 100Z`}
          className="fill-volt/15"
        />
        <path
          d={`M${road}`}
          stroke="#4ade80"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <ol className="mx-[1.3em] mt-[1.4em] grow">
        <Leg name={text.start} level={level(100)} />
        {stops.map((stop) => (
          <Leg
            key={stop.station}
            name={nameOf(stop.station)}
            level={level(stop.leave)}
            charging
          >
            {fill(text.fromTo, level(stop.arrive), level(stop.leave))}
          </Leg>
        ))}
        <Leg name={trip.name[locale]} level={level(arrive)} last />
      </ol>
    </div>
  );
}

function Leg({
  name,
  level,
  charging = false,
  last = false,
  children,
}: {
  name: string;
  level: string;
  charging?: boolean;
  last?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <li
      className={cn(
        "relative flex gap-[0.8em] tracking-tight",
        !last && "pb-[1.5em]",
      )}
    >
      {!last && (
        <span className="absolute start-[0.7em] top-[1.6em] bottom-[-0.1em] w-px bg-volt/60" />
      )}
      <span className="grid size-[1.45em] shrink-0 place-items-center">
        {charging ? (
          <span className="grid size-full place-items-center rounded-full bg-volt text-black">
            <BoltSolid className="size-[0.8em]" />
          </span>
        ) : (
          <span className="size-[0.7em] rounded-full bg-white" />
        )}
      </span>
      <span className="grow">
        <span className="block leading-[1.45] font-medium">{name}</span>
        {children && (
          <span className="block text-[0.82em] leading-[1.6] text-white/70">
            {children}
          </span>
        )}
      </span>
      <span className="leading-[1.45] font-medium">{level}</span>
    </li>
  );
}
