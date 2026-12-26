/**
 * Scroll progress for the page's scenes. One shared loop follows the scroll
 * position with a little inertia and stops as soon as everything has caught up.
 */

export type Progress = {
  /**
   * 0 as the top edge comes in at the bottom of the screen, 1 once it is at the
   * top, or at the end of the page for what never gets that far.
   */
  enter: number;
  /** 0 to 1 while the scene's stage is pinned. */
  pin: number;
  /** 0 as the scene starts to leave, 1 once it is gone. */
  leave: number;
};

type Tracked = {
  element: HTMLElement;
  options: TrackOptions;
  goal: Progress;
  now: Progress | null;
  update: (progress: Progress) => void;
};

type TrackOptions = {
  /** The pinned part. Without one the element just scrolls through. */
  stage?: HTMLElement | null;
  /** The next section slides over the stage while it is still pinned. */
  covered?: boolean;
};

const INERTIA_MS = 90;
const SETTLED = 0.0005;

const tracked = new Set<Tracked>();
let frame = 0;
let lastTime = 0;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Where the pinned stretch of a scene starts and how long it is, in pixels. A
 * stage that is taller than the screen is pinned only once its end is in view.
 */
function pinRange(element: HTMLElement, { stage, covered }: TrackOptions) {
  if (!stage) return { start: 0, cover: 0, length: 0 };

  const height = stage.offsetHeight;
  const start = -parseFloat(getComputedStyle(stage).top) || 0;
  const cover = covered ? height - start : 0;
  return {
    start,
    cover,
    length: Math.max(0, element.offsetHeight - height - cover),
  };
}

function measure(item: Tracked) {
  const { top, bottom } = item.element.getBoundingClientRect();
  const screen = window.innerHeight;
  const pageEnd = document.documentElement.scrollHeight - window.scrollY;
  const { start, cover, length } = pinRange(item.element, item.options);
  const pinned = -top - start;

  item.goal = {
    enter: clamp((screen - top) / Math.min(screen, pageEnd - top)),
    pin: length ? clamp(pinned / length) : 0,
    leave: cover
      ? clamp((pinned - length) / cover)
      : clamp((screen - bottom) / screen),
  };
}

/** Moves an item closer to its goal. Returns whether it is still under way. */
function advance(item: Tracked, step: number) {
  const { goal, now } = item;
  if (!now) {
    item.now = goal;
    item.update(goal);
    return false;
  }

  let moving = false;
  const next = { ...now };
  for (const key of ["enter", "pin", "leave"] as const) {
    const rest = goal[key] - now[key];
    if (rest === 0) continue;
    moving = true;
    next[key] = Math.abs(rest) < SETTLED ? goal[key] : now[key] + rest * step;
  }

  if (moving) {
    item.now = next;
    item.update(next);
  }
  return moving;
}

function tick(time: number) {
  const step = 1 - Math.exp(-(time - lastTime) / INERTIA_MS);
  lastTime = time;

  tracked.forEach(measure);
  let moving = false;
  tracked.forEach((item) => {
    if (advance(item, step)) moving = true;
  });

  frame = moving ? requestAnimationFrame(tick) : 0;
}

/** Measures all scenes again, for example after one has changed its height. */
export function wake() {
  if (frame) return;
  lastTime = performance.now();
  frame = requestAnimationFrame(tick);
}

/** Reports the element's progress until the returned function is called. */
export function track(
  element: HTMLElement,
  options: TrackOptions,
  update: Tracked["update"],
) {
  if (!tracked.size) {
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
  }

  const item: Tracked = {
    element,
    options,
    update,
    now: null,
    goal: { enter: 0, pin: 0, leave: 0 },
  };
  tracked.add(item);
  wake();

  return () => {
    tracked.delete(item);
    if (tracked.size) return;
    window.removeEventListener("scroll", wake);
    window.removeEventListener("resize", wake);
    cancelAnimationFrame(frame);
    frame = 0;
  };
}

/**
 * Scrolls back until neither the header nor the next section lies over a
 * control. A pinned scene holds its controls in place, so the browser takes
 * them for visible.
 */
export function uncover(control: Element, next: Element | null) {
  const header = parseFloat(
    getComputedStyle(document.documentElement).scrollPaddingTop,
  );

  // Scrolling moves a pinned control only once its scene lets go of it.
  for (let step = 0; step < 40 && window.scrollY > 0; step++) {
    const { top, bottom } = control.getBoundingClientRect();
    const end = next?.getBoundingClientRect().top ?? Infinity;
    const hidden = Math.max(header - top, bottom + 16 - end);
    if (hidden <= 0) return;
    window.scrollBy({ top: -hidden, behavior: "instant" });
  }
}

/** Scrolls to a point of a scene's pinned stretch, 0 to 1. 0 is its very top. */
export function scrollToPin(
  element: HTMLElement,
  options: TrackOptions,
  pin: number,
) {
  const top = element.getBoundingClientRect().top + window.scrollY;
  const { start, length } = pinRange(element, options);
  window.scrollTo({ top: pin ? top + start + length * pin : top });
}
