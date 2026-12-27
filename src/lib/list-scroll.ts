import { isJumping, scrolling } from "@/lib/travel";

/**
 * Moves the list of stations. On large screens it scrolls inside its column. On
 * phones it is part of the page and passes under the map, which stays on top.
 */

/** Between the map and the first line below it, in pixels. */
const BREATH = 16;

function columnOf(entry: HTMLElement) {
  const column = entry.closest<HTMLElement>("[data-list]")!;
  const scrolls = getComputedStyle(column).overflowY === "auto";
  return { column, scrolls };
}

/** Whether the list moves by itself and leaves the page where it is. */
export const scrollsAlone = (entry: HTMLElement) => columnOf(entry).scrolls;

/** The part of the screen in which the list can be seen. */
function visiblePart(entry: HTMLElement) {
  const { column, scrolls } = columnOf(entry);
  const { top, bottom } = column.getBoundingClientRect();
  if (scrolls) {
    return { top, bottom: Math.min(bottom - 32, window.innerHeight - 16) };
  }

  const map = column.parentElement!.querySelector<HTMLElement>("[data-map]")!;
  const covered = getComputedStyle(map).position === "sticky";
  return {
    top: covered ? map.offsetHeight : 88,
    bottom: window.innerHeight - 16,
  };
}

/** Brings the entry's upper edge to this height, or to the top of the list. */
export function moveTo(
  entry: HTMLElement,
  top = visiblePart(entry).top,
  behavior?: ScrollBehavior,
) {
  // The list may have changed again before this frame.
  if (!entry.isConnected) return;
  const { column, scrolls } = columnOf(entry);
  const now = entry.getBoundingClientRect().top;

  if (scrolls) {
    column.scrollBy({ top: now - top, behavior: behavior ?? "instant" });
    return;
  }

  // Not past the end of the section, where the next one would come in.
  const { bottom } = column.closest("section")!.getBoundingClientRect();
  const most = Math.max(0, bottom - window.innerHeight);
  window.scrollBy({
    top: Math.min(now - top, most),
    behavior: behavior ?? scrolling(),
  });
}

/** Brings the list into sight on a phone, with the line above that counts it. */
export function showList(list: HTMLElement, count: HTMLElement) {
  if (columnOf(list).scrolls) return;
  const above =
    list.getBoundingClientRect().top - count.getBoundingClientRect().top;
  moveTo(list, visiblePart(list).top + above + BREATH);
}

/**
 * For a smooth scroll that follows an instant one. While an earlier scroll is
 * still running, the browser would drop it if it came in the same frame.
 */
export function afterJump(scroll: () => void) {
  if (isJumping()) scroll();
  else requestAnimationFrame(() => requestAnimationFrame(scroll));
}

/** The name of an area may stay in sight above its stations. */
function headingAbove(entry: HTMLElement) {
  const heading = entry.closest("[data-area]")?.querySelector("h3");
  if (!heading || heading.contains(entry)) return 0;
  const stays = getComputedStyle(heading).position === "sticky";
  return stays ? heading.offsetHeight : 0;
}

/** Scrolls only as far as it takes to see the whole entry. */
export function reveal(entry: HTMLElement) {
  if (!entry.isConnected) return;
  const visible = visiblePart(entry);
  const highest = visible.top + headingAbove(entry);
  const { top, bottom, height } = entry.getBoundingClientRect();

  if (top < highest) moveTo(entry, highest);
  else if (bottom > visible.bottom) {
    moveTo(entry, Math.max(highest, visible.bottom - height));
  }
}
