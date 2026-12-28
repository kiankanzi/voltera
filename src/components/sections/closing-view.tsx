"use client";

import { MapPinIcon } from "lucide-react";
import type { ImageProps } from "next/image";
import type { ReactNode } from "react";

import { Eyebrow } from "@/components/eyebrow";
import { useJourney } from "@/components/journey";
import { Photo } from "@/components/photo";
import { PhotoCredit, type CreditText } from "@/components/photo-credit";
import type { Content } from "@/content/types";
import { fill } from "@/lib/format";
import type { TripView } from "@/lib/journey";

type View = {
  src: TripView["photo"]["src"];
  alt: string;
  place: string;
  credit?: CreditText;
};

/** The place at the end of the trip. Isfahan has one more picture here. */
export function ClosingView({ isfahan }: { isfahan: View }) {
  const { trip } = useJourney();
  const inIsfahan = trip.id === "isfahan";
  const { src, alt, place, credit }: View = inIsfahan ? isfahan : trip.photo;
  const position: ImageProps["style"] = inIsfahan
    ? undefined
    : {
        objectPosition: trip.photo.focus
          .map((share) => `${share * 100}%`)
          .join(" "),
      };

  return (
    <>
      <div className="closing-photo">
        <Photo
          key={trip.id}
          src={src}
          alt={alt}
          fill
          sizes="(width < 30rem) 680px, (width < 48rem) 900px, max(116vw, 174vh)"
          className="object-cover object-[50%_20%]"
          style={position}
        />
      </div>
      <div aria-hidden="true" className="closing-shade" />
      <p className="closing-place">
        <MapPinIcon
          aria-hidden="true"
          className="mt-0.75 size-3.5 shrink-0"
          strokeWidth={1.75}
        />
        <span>
          {place}
          {credit && <PhotoCredit credit={credit} />}
        </span>
      </p>
    </>
  );
}

export function ClosingTrip({
  text,
  title,
  children,
}: {
  text: Pick<Content["closing"], "eyebrow" | "text" | "direct" | "notYet">;
  title: ReactNode;
  children: ReactNode;
}) {
  const { trip, car, plan, say } = useJourney();
  const { gap, stops } = plan;
  const about = gap ? text.notYet : stops.length ? text.text : text.direct;

  return (
    <>
      <div>
        <Eyebrow>{fill(text.eyebrow, say.km(trip.km))}</Eyebrow>
        {title}
      </div>
      <div className="closing-foot">
        <p className="type-lead max-w-[34rem] text-white/90">
          {fill(about, car.name, trip.name, say.stops(stops.length))}
        </p>
        <div className="flex shrink-0 flex-wrap gap-2">{children}</div>
      </div>
    </>
  );
}
