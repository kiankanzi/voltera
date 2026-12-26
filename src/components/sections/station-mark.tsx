import { BoltSolid } from "@/components/icons";
import type { Status } from "@/lib/stations";

/**
 * A station, in the list and on the map: full if two sources list it, large if
 * it charges fast, and with a warning if something is wrong with it.
 */
export function StationMark({
  status,
  fast = false,
}: {
  status: Status;
  fast?: boolean;
}) {
  const warns = status === "partly" || status === "fault";

  return (
    <span
      aria-hidden="true"
      data-status={status}
      data-fast={fast || warns}
      className="station-mark"
    >
      {warns ? "!" : <BoltSolid />}
    </span>
  );
}
