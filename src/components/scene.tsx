"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
} from "react";

import { scrollToPin, track, uncover, type Progress } from "@/lib/scroll";

type Listener = (progress: Progress) => void;

type SceneContextValue = {
  listen: (listener: Listener) => () => void;
  /** Scrolls to a point of the pinned stretch, 0 to 1. */
  seek: (pin: number) => void;
};

const SceneContext = createContext<SceneContextValue | null>(null);

/**
 * A part of the page that moves with the scroll position. It sets `--enter`,
 * `--pin` and `--leave` (0 to 1, see `lib/scroll`) for the styles inside it.
 * A child with `data-stage` is the part that stays pinned; if the next section
 * slides over it (`covered`), its controls belong at the start of the scene.
 */
export function Scene({
  as: Tag = "section",
  covered = false,
  children,
  ...props
}: ComponentPropsWithoutRef<"section"> & {
  as?: "section" | "div" | "li" | "footer";
  covered?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [listeners] = useState(() => new Set<Listener>());
  const [latest] = useState<{ progress: Progress | null }>({ progress: null });

  useEffect(() => {
    const element = ref.current!;
    const stage = element.querySelector<HTMLElement>(":scope > [data-stage]");

    return track(element, { stage, covered }, (progress) => {
      latest.progress = progress;
      element.style.setProperty("--enter", progress.enter.toFixed(4));
      element.style.setProperty("--pin", progress.pin.toFixed(4));
      element.style.setProperty("--leave", progress.leave.toFixed(4));
      listeners.forEach((listener) => listener(progress));
    });
  }, [covered, latest, listeners]);

  const [context] = useState<SceneContextValue>(() => ({
    listen(listener) {
      listeners.add(listener);
      if (latest.progress) listener(latest.progress);
      return () => listeners.delete(listener);
    },
    seek(pin) {
      const element = ref.current;
      if (!element) return;
      const stage = element.querySelector<HTMLElement>(":scope > [data-stage]");
      scrollToPin(element, { stage, covered }, pin);
    },
  }));

  function showControl(event: KeyboardEvent) {
    if (!tabbedHere(event) || !isLive()) return;
    const element = ref.current!;
    if (element.querySelector(":scope > [data-stage]")) context.seek(0);
    else uncover(event.target as Element, element.nextElementSibling);
  }

  return (
    <SceneContext value={context}>
      <Tag
        {...props}
        ref={ref as never}
        onKeyUp={covered ? showControl : undefined}
      >
        {children}
      </Tag>
    </SceneContext>
  );
}

export function useScene() {
  const scene = useContext(SceneContext);
  if (!scene) throw new Error("useScene needs a <Scene> around it");
  return scene;
}

/** Whether a `keyup` tells that the Tab key has just brought the focus here. */
export function tabbedHere(event: KeyboardEvent) {
  return event.key === "Tab" && !event.ctrlKey && !event.altKey;
}

/**
 * Whether the pinned, scroll-driven version of the page is on. The styles
 * decide (see the `live` variant), so both always agree.
 */
export function isLive() {
  return (
    getComputedStyle(document.documentElement).getPropertyValue("--live") ===
    "1"
  );
}
