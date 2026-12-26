import Link from "next/link";

import type { OtherLanguage } from "@/content/types";
import { cn } from "@/lib/utils";

/** To the same page in the other language, named in that language. */
export function LanguageLink({
  language,
  short = false,
  className,
}: {
  language: OtherLanguage;
  short?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={language.href}
      prefetch={false}
      lang={language.locale}
      hrefLang={language.locale}
      className={cn(
        "glass grid shrink-0 place-items-center rounded-full text-base font-medium transition-colors duration-300 hover:border-white/30",
        className,
      )}
    >
      {short ? (
        <span>
          {language.short}
          <span className="sr-only"> ({language.label})</span>
        </span>
      ) : (
        language.label
      )}
    </Link>
  );
}
