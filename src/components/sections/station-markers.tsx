"use client";

import { useState } from "react";

import { BoltSolid, WarningSolid, WrenchSolid } from "@/components/icons";
import { network, type StationStatus } from "@/content/site";
import { projectToMap } from "@/lib/projection";
import { cn } from "@/lib/utils";

const icons = {
  available: BoltSolid,
  maintenance: WrenchSolid,
  offline: WarningSolid,
} satisfies Record<StationStatus, unknown>;

const colors: Record<StationStatus, string> = {
  available: "var(--color-available)",
  maintenance: "var(--color-maintenance)",
  offline: "var(--color-offline)",
};

/** Stations on the map. Hover, focus or tap one to see its city and status. */
export function StationMarkers() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <ul aria-label="Stations">
      {network.stations.map(({ city, lon, lat, status }, index) => {
        const { x, y } = projectToMap(lon, lat);
        const Icon = icons[status];
        const label = network.statusLabels[status];

        return (
          <li
            key={city}
            className={cn(
              "absolute size-[12.6cqw] -translate-1/2",
              open === city && "z-10",
            )}
            style={
              {
                left: `${x}%`,
                top: `${y}%`,
                "--status": colors[status],
                "--i": index * 2,
              } as React.CSSProperties
            }
          >
            <button
              type="button"
              aria-label={`${city}: ${label}`}
              className="pop station-marker size-full"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setOpen(city);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") setOpen(null);
              }}
              onFocus={() => setOpen(city)}
              onBlur={() => setOpen(null)}
              onClick={() => setOpen(city)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setOpen(null);
              }}
            >
              <span className="station-marker-core">
                <Icon className="size-[2.7cqw] min-w-3 text-(--status)" />
              </span>
            </button>

            <p
              aria-hidden="true"
              data-open={open === city}
              className={cn(
                "pointer-events-none absolute bottom-[calc(100%+0.5rem)] flex items-center gap-2 rounded-full border border-white/12 bg-[#12191e] py-1.5 pr-3.5 pl-3 text-sm leading-5 tracking-tight whitespace-nowrap",
                "translate-y-1 opacity-0 transition-[opacity,translate] duration-200 ease-volt data-[open=true]:translate-y-0 data-[open=true]:opacity-100",
                x < 25 && "left-0",
                x >= 25 && x <= 75 && "left-1/2 -translate-x-1/2",
                x > 75 && "right-0",
              )}
            >
              <span className="size-1.5 rounded-full bg-(--status)" />
              <span className="font-medium">{city}</span>
              <span className="text-white/70">{label}</span>
            </p>
          </li>
        );
      })}
    </ul>
  );
}
