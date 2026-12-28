import { useSyncExternalStore } from "react";

const WIDE = "(width >= 64rem)";

function watch(changed: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
}

/** Whether there is room for things beside each other, as in the styles. */
export const useWide = () =>
  useSyncExternalStore(
    watch,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
