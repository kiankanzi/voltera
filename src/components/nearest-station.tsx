"use client";

import { LocateFixedIcon } from "lucide-react";

import { actionStyle } from "@/components/action";
import { showInNetwork } from "@/lib/show-in-network";

/** Asks where somebody is, and shows the nearest station on the map. */
export function NearestStation({
  filter,
  children,
}: {
  /** What the button for it is called in the network. */
  filter: string;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={() => showInNetwork("", { filter })}
      className={actionStyle("volt")}
    >
      <LocateFixedIcon
        aria-hidden="true"
        className="size-4.5"
        strokeWidth={1.75}
      />
      {children}
    </button>
  );
}
