/**
 * How the page goes to one of its places. Somewhere close, it scrolls there. A
 * scroll to somewhere far would rush past everything in between, so there the
 * page changes places at once, with a short fade. Back and forward are up to
 * the browser, which returns to where the visitor was, also at once.
 */

/** In screens. */
const CLOSE = 1.25;

let jumping = false;

const isCalm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * How the window scrolls now. While it changes places, all else that moves
 * belongs to that.
 */
export const scrolling = (): ScrollBehavior =>
  jumping || isCalm() ? "instant" : "smooth";

/** Whether the page is changing places. */
export const isJumping = () => jumping;

/** Too far for a scroll that somebody would want to watch. */
function isFar(target: Element) {
  const { top } = target.getBoundingClientRect();
  return !isCalm() && Math.abs(top) > window.innerHeight * CLOSE;
}

export function travel(target: Element, arrive: () => void | Promise<void>) {
  if (!isFar(target)) {
    void arrive();
    return;
  }

  async function jump() {
    jumping = true;
    // What opens there moves the rest, and the browser would scroll after it.
    const { style } = document.documentElement;
    style.overflowAnchor = "none";
    try {
      await arrive();
    } finally {
      jumping = false;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => style.removeProperty("overflow-anchor")),
      );
    }
  }

  if (!document.startViewTransition) {
    void jump();
    return;
  }
  // The next jump may begin before this one has faded.
  document.startViewTransition(jump).ready.catch(() => {});
}

/** Follows a link to a place on this page, also when it is the same again. */
export function followAnchor(anchor: string) {
  const target = document.getElementById(anchor);
  if (!target) return;

  travel(target, () => {
    if (window.location.hash !== `#${anchor}`) {
      history.pushState(null, "", `#${anchor}`);
    }
    target.scrollIntoView({ behavior: scrolling() });
    startFrom(target);

    const section = target.closest("section") ?? target;
    const topOf = () => section.getBoundingClientRect().top + window.scrollY;
    const top = topOf();
    // What is there may have to open first. This tells it about the link.
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    // What changed above it may have moved it.
    if (Math.abs(topOf() - top) >= 1) {
      target.scrollIntoView({ behavior: scrolling() });
    }
  });
}

/** Whether somebody followed a link, and did not go back or forward. */
export const isLink = (event: HashChangeEvent) => !event.isTrusted;

/** The next press of Tab goes on from here, as after a link. */
export function startFrom(target: HTMLElement) {
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  target.removeAttribute("tabindex");
}
