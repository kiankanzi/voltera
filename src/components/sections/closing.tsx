import { Action } from "@/components/action";
import { ClosingTrip, ClosingView } from "@/components/sections/closing-view";
import { creditOf } from "@/components/photo-credit";
import { photos } from "@/content/photos";
import type { Content } from "@/content/types";

/** The end of the trip: the page closes at the place that somebody chose. */
export function Closing({ content }: { content: Content }) {
  const { closing, locale } = content;
  const photo = photos.khajuBridge;

  return (
    <section
      data-surface="dark"
      className="closing relative isolate bg-night text-white"
    >
      <ClosingView
        isfahan={{
          src: photo.src,
          alt: photo.alt[locale],
          place: photo.place[locale],
          credit: creditOf(photo, content),
        }}
      />
      {/* The headline stands in the sky, the rest on the dark ground, with the
          lit bridge between them. */}
      <div className="closing-frame shell">
        <ClosingTrip
          text={closing}
          title={
            <h2 className="closing-title type-display mt-3">
              {closing.title[0]}
              <br />
              {closing.title[1]}
            </h2>
          }
        >
          <Action href={closing.primary.href}>{closing.primary.label}</Action>
          <Action href={closing.secondary.href} tone="glass">
            {closing.secondary.label}
          </Action>
        </ClosingTrip>
      </div>
    </section>
  );
}
