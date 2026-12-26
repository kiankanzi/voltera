/**
 * Moves the list of stations. On large screens it scrolls inside its column. On
 * phones it is part of the page and passes under the map, which stays on top.
 */

function columnOf(entry: HTMLElement) {
  const column = entry.closest<HTMLElement>("[data-list]")!;
  const scrolls = getComputedStyle(column).overflowY === "auto";
  return { column, scrolls };
}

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
  behavior: ScrollBehavior = "auto",
) {
  const { column, scrolls } = columnOf(entry);
  const now = entry.getBoundingClientRect().top;

  if (scrolls) {
    column.scrollBy({ top: now - top, behavior });
    return;
  }

  // Once its end is on the screen the section stands still while the page
  // scrolls on. So the goal is where the section starts, which always moves.
  const view = column.closest<HTMLElement>("section")!;
  const inView = now - view.getBoundingClientRect().top;
  const endReached = Math.min(0, window.innerHeight - view.offsetHeight);
  const start = Math.max(top - inView, endReached);
  window.scrollBy({
    top: view.parentElement!.getBoundingClientRect().top - start,
    behavior,
  });
}

/**
 * For a smooth scroll that follows an instant one. While an earlier scroll is
 * still running, the browser would drop it if it came in the same frame.
 */
export function afterJump(scroll: () => void) {
  requestAnimationFrame(() => requestAnimationFrame(scroll));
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
  const visible = visiblePart(entry);
  const highest = visible.top + headingAbove(entry);
  const { top, bottom, height } = entry.getBoundingClientRect();

  if (top < highest) moveTo(entry, highest);
  else if (bottom > visible.bottom) {
    moveTo(entry, Math.max(highest, visible.bottom - height));
  }
}
