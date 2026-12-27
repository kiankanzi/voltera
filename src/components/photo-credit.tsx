import type { PhotoInfo } from "@/content/photos";
import type { Content } from "@/content/types";
import { comma, fill } from "@/lib/format";

export type CreditText = {
  by: string;
  href: string;
  licence: string;
  licenceHref: string;
  edited: string;
  comma: string;
};

/** What a photo's licence asks to be said of it, in one language. */
export function creditOf(
  { credit }: PhotoInfo,
  {
    locale,
    photoBy,
    photoEdited,
  }: Pick<Content, "locale" | "photoBy" | "photoEdited">,
): CreditText | undefined {
  return (
    credit && {
      by: fill(photoBy, credit.name[locale]),
      href: credit.href,
      licence: credit.licence,
      licenceHref: credit.licenceHref,
      edited: photoEdited,
      comma: comma[locale],
    }
  );
}

const linked =
  "pointer-events-auto py-1.5 underline decoration-current/40 decoration-1 underline-offset-3 hover:decoration-current";

/** The photographer and the licence, each with its own link. */
export function PhotoCredit({
  credit: { by, href, licence, licenceHref, edited, comma },
  tabIndex,
}: {
  credit: CreditText;
  tabIndex?: number;
}) {
  const out = { target: "_blank", rel: "noreferrer", tabIndex };
  return (
    <span className="block">
      <a href={href} {...out} className={linked}>
        {by}
      </a>
      {comma}
      <a href={licenceHref} {...out} className={linked}>
        <bdi className="whitespace-nowrap">{licence}</bdi>
      </a>
      {comma}
      {edited}
    </span>
  );
}
