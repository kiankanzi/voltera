import { TripPlanner } from "@/components/sections/trip-planner";
import { trips } from "@/content/trips";
import type { Content } from "@/content/types";
import { tripAnchor } from "@/lib/anchors";

/** Eight roads out of Tehran, each with the place that it leads to. */
export function Trips({ content }: { content: Content }) {
  return (
    <section
      id="trips"
      data-surface="dark"
      aria-labelledby="trips-title"
      className="trips full-screen relative isolate bg-night text-white"
    >
      {trips.map(({ id }) => (
        <span
          key={id}
          id={tripAnchor(id)}
          className="full-screen absolute top-0"
        />
      ))}

      <TripPlanner statuses={content.network.status} />
    </section>
  );
}
