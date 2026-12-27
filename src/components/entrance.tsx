"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

import { trackEntrance } from "@/lib/scroll";

/**
 * Sets `--enter` for the styles inside it, 0 to 1 while it comes into view: the
 * lights of the network's map go on as somebody arrives there.
 */
export function Entrance(props: ComponentPropsWithoutRef<"div">) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current!;
    return trackEntrance(element, (entered) => {
      element.style.setProperty("--enter", entered.toFixed(4));
    });
  }, []);

  return <div {...props} ref={ref} />;
}
