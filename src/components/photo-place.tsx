import { MapPinIcon } from "lucide-react";

import type { PhotoInfo } from "@/content/photos";
import type { Content } from "@/content/types";
import { fill } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Where a photo was taken and, if its licence asks for it, who took it. */
export function PhotoPlace({
  photo: { place, credit },
  content: { locale, photoBy },
  className,
}: {
  photo: PhotoInfo;
  content: Pick<Content, "locale" | "photoBy">;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-start gap-1.5 text-[0.8125rem] leading-5 tracking-tight",
        className,
      )}
    >
      <MapPinIcon
        aria-hidden="true"
        className="mt-0.75 size-3.5 shrink-0"
        strokeWidth={1.75}
      />
      <span>
        {place[locale]}
        {credit && (
          <>
            <br />
            <a
              href={credit.href}
              target="_blank"
              rel="noreferrer"
              className="pointer-events-auto -my-1 inline-block py-1 underline decoration-current/40 decoration-1 underline-offset-3 hover:decoration-current"
            >
              {fill(photoBy, credit.name[locale], credit.licence)}
            </a>
          </>
        )}
      </span>
    </p>
  );
}
