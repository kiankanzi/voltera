import { BoltSolid } from "@/components/icons";
import { arrive, car, stops } from "@/content/example";
import type { Content } from "@/content/types";
import { fill, formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

/* The dial, in the card's own 240 × 280 units. */
const CENTER = { x: 120, y: 144 };
const RADIUS = 71.4;
const TICKS = 64;

/** Length of each hatch mark, clockwise from the bottom of the dial. */
const HATCHES = [
  3.6, 5.2, 5.4, 6.1, 8.5, 12, 18.7, 24.4, 30.4, 31.5, 23, 14.6, 8.8, 4.9, 4.5,
  5.4,
];
const FIRST_HATCH = 33;

const round = (value: number) => Math.round(value * 100) / 100;

function pointAt(tick: number) {
  const angle = (tick / TICKS) * 2 * Math.PI;
  return {
    angle,
    x: round(CENTER.x + RADIUS * Math.sin(angle)),
    y: round(CENTER.y - RADIUS * Math.cos(angle)),
  };
}

const dots = Array.from({ length: TICKS }, (_, tick) => tick)
  .filter((tick) => tick < FIRST_HATCH || tick >= FIRST_HATCH + HATCHES.length)
  .map(pointAt);

const hatches = HATCHES.map((length, index) => {
  const { angle, x, y } = pointAt(FIRST_HATCH + index);
  // Marks lean up and to the right, a little towards the centre of the dial.
  const lean = Math.PI / 4 + 0.3 * ((Math.PI * 5) / 4 - angle);
  return {
    x1: x,
    y1: y,
    x2: round(x + length * Math.cos(lean)),
    y2: round(y - length * Math.sin(lean)),
  };
});

const [stop] = stops;
const levels = {
  /** Still plugged in as the page opens, full before the car leaves. */
  start: 92,
  full: 100,
  arrive: Math.round(stop.arrive),
  leave: Math.round(stop.leave),
  end: Math.round(arrive),
};

/**
 * The glass card in the sky: the battery of a car on the way from Tehran to
 * Isfahan. It fills on load and follows the trip as the page scrolls.
 */
export function ChargingStatus({
  content,
  className,
}: {
  content: Content;
  className?: string;
}) {
  const { locale, units, hero } = content;
  const { status, journey } = hero;
  const percent = (level: number) =>
    fill(units.percent, formatNumber(level, locale));

  return (
    <div
      style={
        {
          "--level-start": levels.start,
          "--level-arrive": levels.arrive,
          "--level-leave": levels.leave,
          "--level-end": levels.end,
        } as React.CSSProperties
      }
      className={cn(
        "@container relative aspect-240/280 overflow-hidden rounded-3xl border border-white/12 text-white backdrop-blur-xl",
        "bg-[linear-gradient(100deg,transparent_35%,rgb(8_32_54/0.3)),linear-gradient(to_bottom,#233c48ee,#2c4854ee_22%,#36505dee_48%,#445a64ee_74%,#4e6167ee)]",
        className,
      )}
    >
      <svg
        viewBox="0 0 240 280"
        fill="none"
        stroke="currentColor"
        className="absolute inset-0 size-full rtl:-scale-x-100"
        aria-hidden="true"
      >
        <circle cx="210" cy="30" r="22" className="stroke-white/12" />
        <path
          d="M210 8a22 22 0 0 1 21.7 25.8"
          pathLength="1"
          strokeDasharray="1"
          strokeWidth="1.3"
          strokeLinecap="round"
          className="sweep"
        />
        {dots.map(({ x, y }) => (
          <circle
            key={`${x} ${y}`}
            cx={x}
            cy={y}
            r="0.85"
            fill="currentColor"
            stroke="none"
          />
        ))}
        {hatches.map((line, index) => (
          <line
            key={index}
            {...line}
            pathLength="1"
            strokeDasharray="1"
            strokeWidth="1.2"
            className="hatch"
            style={{ "--i": index } as React.CSSProperties}
          />
        ))}
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r="27"
          stroke="none"
          className="fill-[#2b4654]/80"
        />
      </svg>

      <BoltSolid className="absolute end-[8.54%] top-[7.32%] w-[7.92%]" />

      <p className="absolute start-[6.67%] top-[7.15%] text-[0.8125rem] leading-5 font-medium tracking-tight md:text-[0.9375rem] xl:text-base">
        {fill(status.title, car.name[locale])}
      </p>
      <ul className="sr-only">
        <li>{`${journey[0]}: ${percent(levels.full)}`}</li>
        <li>
          {`${journey[2]}: ${fill(content.trips.fromTo, percent(levels.arrive), percent(levels.leave))}`}
        </li>
        <li>{`${journey[3]}: ${percent(levels.end)}`}</li>
      </ul>
      <p
        aria-hidden="true"
        className="absolute top-[51.6%] left-1/2 -translate-1/2 text-base leading-none tracking-[-0.04em] md:text-lg"
      >
        <span className="charge-value hero-level" />
      </p>
      <div
        aria-hidden="true"
        className="absolute inset-x-[6.67%] bottom-[5%] flex items-center justify-between text-[0.6875rem] leading-5 tracking-tight whitespace-nowrap md:text-[min(0.8125rem,7.3cqi)] xl:text-[min(0.875rem,7.3cqi)]"
      >
        <p>{status.level}</p>
        <p className="grid justify-items-end">
          <span className="hero-charging flex items-center gap-1.25">
            <span className="size-1.5 rounded-full bg-volt" />
            {status.charging}
          </span>
          <span className="hero-driving flex items-center gap-1.25">
            <span className="size-1.5 rounded-full border border-current" />
            {status.onTheWay}
          </span>
        </p>
      </div>
    </div>
  );
}
