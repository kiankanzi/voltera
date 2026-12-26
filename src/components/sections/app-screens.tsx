import {
  BatteryFullIcon,
  CheckIcon,
  SearchIcon,
  SignalIcon,
  WifiIcon,
} from "lucide-react";

import { BoltSolid } from "@/components/icons";
import { LiveNumber } from "@/components/live-number";
import { Logo } from "@/components/logo";
import type { Content } from "@/content/types";
import { formatNumber } from "@/lib/format";

/*
 * The app as the three steps see it. Sizes are in em, so the screens scale
 * with the phone around them. They illustrate the steps and are hidden from
 * assistive technology; every number in them is an example.
 */

type ScreenProps = { content: Content };

function StatusBar({ clock }: { clock: string }) {
  return (
    <div className="relative z-10 flex h-[2.9em] items-center justify-between px-[1.7em]">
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

const streets = [
  "M-20 96 320 40M-20 178 320 118M-20 262 320 198M-20 350 320 282M-20 438 320 366M40 -20 86 640M118 -20 170 640M206 -20 262 640",
  "M-20 136 320 78M-20 306 320 240M-20 396 320 324M-20 222 320 158M80 -20 128 640M162 -20 214 640M250 -20 304 640M0 -20 44 640",
];

export function FindScreen({ content: { demo } }: ScreenProps) {
  return (
    <div className="relative h-full bg-[#eef1f1]">
      <svg
        viewBox="0 0 302 620"
        fill="none"
        className="absolute inset-0 size-full"
      >
        <path d="M128 232 226 213 240 312 142 331Z" fill="#d6f2de" />
        <path
          d="M-20 470C60 430 110 470 180 430S300 350 330 360V640H-20Z"
          fill="#dce7ee"
        />
        <path d={streets[1]} stroke="#fff" strokeWidth="4" />
        <path d={streets[0]} stroke="#fff" strokeWidth="9" />

        <path
          d="M72 372 61 283 132 270 122 178 204 163 199 128"
          pathLength="1"
          stroke="#4ade80"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="route"
        />
        <circle cx="72" cy="372" r="17" fill="#000" fillOpacity="0.1" />
        <circle
          cx="72"
          cy="372"
          r="8"
          fill="#000"
          stroke="#fff"
          strokeWidth="3.5"
        />

        <MapPin x={62} y={176} />
        <MapPin x={262} y={262} />
        <MapPin x={199} y={126} chosen />
      </svg>

      <StatusBar clock={demo.clock} />
      <div className="relative mx-[1.1em] mt-[0.3em] flex h-[2.9em] items-center gap-[0.6em] rounded-[1.1em] bg-white px-[1em] shadow-[0_0.4em_1.4em_rgb(0_0_0/0.1)]">
        <SearchIcon className="size-[1.1em]" strokeWidth={2} />
        <span className="text-[0.9em] tracking-tight text-black/60">
          {demo.search}
        </span>
      </div>

      <div className="absolute inset-x-[0.7em] bottom-[0.7em] rounded-[2.1em] bg-white p-[1.1em] shadow-[0_-0.4em_2em_rgb(0_0_0/0.1)]">
        <div className="flex items-center gap-[0.8em]">
          <span className="grid size-[2.9em] place-items-center rounded-[0.95em] bg-black text-volt">
            <BoltSolid className="size-[1.4em]" />
          </span>
          <span className="flex flex-col tracking-tight">
            <span className="text-[1.05em] leading-[1.25] font-medium">
              {demo.station}
            </span>
            <span className="text-[0.82em] text-black/60">{demo.distance}</span>
          </span>
        </div>
        <div className="mt-[0.9em] mb-[1em] flex gap-[0.4em]">
          {demo.facts.map((fact) => (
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
  );
}

function MapPin({
  x,
  y,
  chosen = false,
}: {
  x: number;
  y: number;
  chosen?: boolean;
}) {
  const r = chosen ? 19 : 12;

  return (
    <g>
      {chosen && (
        <circle cx={x} cy={y} r="31" fill="#4ade80" fillOpacity="0.25" />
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

const power = [38, 52, 47, 64, 58, 72, 66, 84];

/** The stretch of the scene in which the battery fills. */
const fill = { start: 0.36, end: 0.66 };

export function ChargeScreen({
  content: { demo, units, locale },
}: ScreenProps) {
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

      <div className="relative mx-auto mt-[1.6em] size-[14em]">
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
          />
        </svg>
        <span className="absolute inset-0 grid place-content-center text-center">
          <span className="text-[3.5em] leading-none font-medium tracking-[-0.05em]">
            <InUnit unit={units.percent}>
              <LiveNumber from={61} to={100} locale={locale} {...fill} />
            </InUnit>
          </span>
          <span className="mt-[0.35em] text-[0.85em] tracking-tight text-black/60">
            {demo.level}
          </span>
        </span>
      </div>

      <div className="mx-[1.1em] mt-[1.6em] grid grid-cols-2 gap-[0.6em]">
        <Stat label={demo.timeLeft} unit={units.minutes}>
          <LiveNumber from={24} to={0} locale={locale} {...fill} />
        </Stat>
        <Stat label={demo.added} unit={units.kwh}>
          <LiveNumber
            from={31.2}
            to={demo.energy}
            digits={1}
            locale={locale}
            {...fill}
          />
        </Stat>
      </div>

      <div className="mx-[1.1em] mt-[0.6em] flex grow items-end gap-[0.45em] rounded-[1.2em] bg-mist p-[1em]">
        {power.map((height, index) => (
          <span
            key={index}
            className={
              index === power.length - 1
                ? "grow rounded-[0.4em] bg-volt"
                : "grow rounded-[0.4em] bg-black/12"
            }
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <div className="p-[1.1em] pt-[0.8em]">
        <AppButton>{demo.actions.charge}</AppButton>
      </div>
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
    <div className="rounded-[1.2em] bg-mist px-[1em] py-[0.85em] tracking-tight">
      <p className="text-[0.8em] text-black/60">{label}</p>
      <p className="mt-[0.1em] text-[1.35em] font-medium">
        <InUnit unit={unit} className="fa:block fa:text-[0.68em]">
          {children}
        </InUnit>
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- pay */

export function PayScreen({ content: { demo, units, locale } }: ScreenProps) {
  return (
    <div className="paid flex h-full flex-col bg-white">
      <StatusBar clock={demo.clock} />
      <div className="flex grow flex-col items-center px-[1.1em] pt-[2.4em]">
        <span className="grid size-[5.2em] place-items-center rounded-full bg-volt">
          <CheckIcon className="size-[2.5em]" strokeWidth={2.4} />
        </span>
        <p className="mt-[1.1em] text-[1.35em] font-medium tracking-tight">
          {demo.full}
        </p>
        <p className="mt-[0.55em] text-[3.6em] leading-none font-medium tracking-[-0.05em] tabular-nums">
          <InUnit
            unit={units.kwh}
            className="text-[0.42em] tracking-tight fa:mt-[0.6em] fa:block fa:text-center fa:text-[0.3em]"
          >
            {formatNumber(demo.energy, locale)}
          </InUnit>
        </p>

        <dl className="mt-[2.2em] w-full rounded-[1.4em] bg-mist px-[1.1em]">
          {demo.receipt.map(([label, value], index) => (
            <div
              key={label}
              className={`flex justify-between py-[0.95em] text-[0.92em] tracking-tight ${index ? "border-t border-black/7" : ""}`}
            >
              <dt className="text-black/60">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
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
