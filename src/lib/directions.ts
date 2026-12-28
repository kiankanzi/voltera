import type { Position } from "@/lib/geo";

/** The way by car with its stops, in Google Maps. */
export function directionsHref({
  from,
  to,
  stops,
}: {
  from: Position;
  /** A name, in English, that the map can look for. */
  to: string;
  stops: Position[];
}) {
  const address = new URL("https://www.google.com/maps/dir/?api=1");
  address.searchParams.set("origin", from.join(","));
  address.searchParams.set("destination", `${to}, Iran`);
  if (stops.length) {
    address.searchParams.set(
      "waypoints",
      stops.map((stop) => stop.join(",")).join("|"),
    );
  }
  address.searchParams.set("travelmode", "driving");
  return address.href;
}
