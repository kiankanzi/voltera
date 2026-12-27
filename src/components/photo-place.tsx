import { MapPinIcon } from "lucide-react";

import { creditOf, PhotoCredit } from "@/components/photo-credit";
import type { PhotoInfo } from "@/content/photos";
import type { Content } from "@/content/types";
import { cn } from "@/lib/utils";

/** Where a photo was taken and, if its licence asks for it, who took it. */
export function PhotoPlace({
  photo,
  content,
  className,
}: {
  photo: PhotoInfo;
  content: Pick<Content, "locale" | "photoBy" | "photoEdited">;
  className?: string;
}) {
  const credit = creditOf(photo, content);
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
        {photo.place[content.locale]}
        {credit && <PhotoCredit credit={credit} />}
      </span>
    </p>
  );
}
