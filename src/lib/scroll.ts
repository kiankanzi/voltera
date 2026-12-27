/**
 * Keeps an element where it is on the screen for a while: what closes above it
 * would pull it away from the finger that tapped it.
 */
export function holdInPlace(element: HTMLElement, ms: number) {
  const topOf = () => element.getBoundingClientRect().top;
  const top = topOf();
  const end = performance.now() + ms;

  function hold(now: number) {
    const moved = topOf() - top;
    if (Math.abs(moved) >= 0.5) {
      window.scrollBy({ top: moved, behavior: "instant" });
    }
    if (now < end) requestAnimationFrame(hold);
  }
  requestAnimationFrame(hold);
}

const INERTIA_MS = 90;
const SETTLED = 0.0005;

/**
 * Tells how far an element has come in: 0 as its top edge appears at the bottom
 * of the screen, 1 once it has reached the top. It follows the page with a
 * little inertia and rests while nothing moves. Returns how to stop it.
 */
export function trackEntrance(
  element: HTMLElement,
  update: (entered: number) => void,
) {
  let now: number | null = null;
  let frame = 0;
  let last = 0;

  function goal() {
    const { top } = element.getBoundingClientRect();
    return Math.min(1, Math.max(0, 1 - top / window.innerHeight));
  }

  function tick(time: number) {
    const rest = goal() - (now ?? goal());
    const step = 1 - Math.exp(-(time - last) / INERTIA_MS);
    last = time;
    frame = 0;

    if (now === null || Math.abs(rest) < SETTLED) now = goal();
    else {
      now += rest * step;
      frame = requestAnimationFrame(tick);
    }
    update(now);
  }

  function wake() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  wake();
  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", wake);
  return () => {
    window.removeEventListener("scroll", wake);
    window.removeEventListener("resize", wake);
    cancelAnimationFrame(frame);
  };
}
