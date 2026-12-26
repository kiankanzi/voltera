import { BoltSolid } from "@/components/icons";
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

/** The glass card above the charger: a dial that fills to 61% on load. */
export function ChargingStatus({
  content,
  className,
}: {
  content: Content;
  className?: string;
}) {
  const { locale, units, hero } = content;

  return (
    <div
      className={cn(
        "relative aspect-240/280 overflow-hidden rounded-3xl text-white backdrop-blur-xl",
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
        {hero.status.title}
      </p>
      <p className="absolute top-[51.6%] left-1/2 -translate-1/2 text-base leading-none tracking-[-0.04em] md:text-lg">
        <span className="sr-only">
          {fill(units.percent, formatNumber(61, locale))}
        </span>
        <span aria-hidden="true" className="charge-value hero-level" />
      </p>
      <div className="absolute inset-x-[6.67%] bottom-[5%] flex items-center justify-between text-[0.6875rem] leading-5 tracking-tight whitespace-nowrap md:text-[0.8125rem] xl:text-sm">
        <p>{hero.status.level}</p>
        <p className="flex items-center gap-1.25">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-volt" />
          {hero.status.state}
        </p>
      </div>
    </div>
  );
}
