import { useId } from "react";

import type { SocketId } from "@/lib/stations";

type Contact = {
  x: number;
  y: number;
  /** Of the sleeve around it. */
  r: number;
  /** Carries the power, not only a signal or the protective earth. */
  power?: boolean;
};

/** Outline and contacts of the car's side, seen from the front, in one scale. */
const faces: Record<
  SocketId,
  { outline: string; second?: string; contacts: Contact[] }
> = {
  // GB/T 20234.3: two large contacts for direct current, protective earth
  // between the auxiliary supply at the foot, and the signals at the top.
  gbt: {
    outline: "M121 68a157 157 0 1 0 158 0Z",
    contacts: [
      { x: 146, y: 98, r: 21 },
      { x: 200, y: 98, r: 21 },
      { x: 254, y: 98, r: 21 },
      { x: 200, y: 151, r: 21 },
      { x: 124, y: 196, r: 53, power: true },
      { x: 276, y: 196, r: 53, power: true },
      { x: 137, y: 286, r: 21 },
      { x: 200, y: 288, r: 34 },
      { x: 263, y: 286, r: 21 },
    ],
  },
  // IEC 62196-2: two signals, neutral, earth and phase, and two more phases.
  type2: {
    outline:
      "M116 70h168q14 0 24 11a158 158 0 0 1 32 116a140 140 0 0 1-280 0a158 158 0 0 1 32-116q10-11 24-11Z",
    contacts: [
      { x: 160, y: 114, r: 21 },
      { x: 240, y: 114, r: 21 },
      { x: 115, y: 178, r: 29, power: true },
      { x: 200, y: 178, r: 29 },
      { x: 285, y: 178, r: 29, power: true },
      { x: 158, y: 254, r: 29, power: true },
      { x: 242, y: 254, r: 29, power: true },
    ],
  },
  // IEC 62196-3: the same above two contacts for direct current.
  ccs2: {
    outline:
      "M146 26h108q9 0 16 7a102 102 0 0 1 20 75a90 90 0 0 1-180 0a102 102 0 0 1 20-75q7-7 16-7Z",
    second: "M118 222h164a62 62 0 0 1 0 124h-164a62 62 0 0 1 0-124Z",
    contacts: [
      { x: 174, y: 54, r: 13.5 },
      { x: 226, y: 54, r: 13.5 },
      { x: 145, y: 95, r: 18.5, power: true },
      { x: 200, y: 95, r: 18.5 },
      { x: 255, y: 95, r: 18.5, power: true },
      { x: 173, y: 144, r: 18.5, power: true },
      { x: 227, y: 144, r: 18.5, power: true },
      { x: 129, y: 284, r: 41, power: true },
      { x: 271, y: 284, r: 41, power: true },
    ],
  },
};

/** A socket as it is on a car: dark plastic, sleeves and metal pins. */
export function SocketDrawing({
  socket,
  label,
  className,
}: {
  socket: SocketId;
  label: string;
  className?: string;
}) {
  const id = useId();
  const { outline, second, contacts } = faces[socket];
  const parts = [outline, second].filter((path) => path !== undefined);

  return (
    <svg
      viewBox="0 0 400 372"
      role="img"
      aria-label={label}
      className={className}
    >
      <defs>
        <linearGradient id={`${id}rim`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b6a72" />
          <stop offset="0.35" stopColor="#2b363c" />
          <stop offset="1" stopColor="#11191d" />
        </linearGradient>
        <linearGradient id={`${id}face`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1216" />
          <stop offset="1" stopColor="#1f2a30" />
        </linearGradient>
        <linearGradient id={`${id}sleeve`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a585f" />
          <stop offset="1" stopColor="#1a2429" />
        </linearGradient>
        <radialGradient id={`${id}pin`} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#c4cdd1" />
          <stop offset="1" stopColor="#6d7a81" />
        </radialGradient>
      </defs>

      {parts.map((path) => (
        <g key={path}>
          <path
            d={path}
            fill={`url(#${id}rim)`}
            stroke={`url(#${id}rim)`}
            strokeWidth="26"
            strokeLinejoin="round"
          />
          <path
            d={path}
            fill={`url(#${id}face)`}
            stroke="#070c0f"
            strokeWidth="3"
          />
        </g>
      ))}

      {contacts.map(({ x, y, r, power }) => (
        <g key={`${x} ${y}`}>
          <circle cx={x} cy={y} r={r} fill={`url(#${id}sleeve)`} />
          <circle
            cx={x}
            cy={y}
            r={r * 0.78}
            fill="#060b0e"
            stroke={power ? "#4ade80" : "none"}
            strokeWidth={power ? 2.5 : 0}
          />
          <circle cx={x} cy={y} r={r * 0.46} fill={`url(#${id}pin)`} />
        </g>
      ))}
    </svg>
  );
}
