import type { ComponentPropsWithRef } from "react";

import { ArrowOut } from "@/components/icons";
import { cn } from "@/lib/utils";

const tones = {
  /** The main step of a screen. */
  volt: "bg-volt text-black hover:bg-[#6ee79a]",
  /** Next to it, on night and on photos. */
  glass: "glass text-white hover:border-white/30",
  /** The main step on white. */
  night: "bg-night text-white hover:bg-[#16252d]",
};

/** A step to take: one height and one shape on the whole page. */
export function Action({
  tone = "volt",
  external = false,
  className,
  children,
  ...props
}: ComponentPropsWithRef<"a"> & {
  tone?: keyof typeof tones;
  /** Leaves the page: opens a new tab and shows an arrow. */
  external?: boolean;
}) {
  return (
    <a
      {...props}
      {...(external && { target: "_blank", rel: "noreferrer" })}
      className={cn(
        "inline-flex h-12 shrink-0 items-center justify-center gap-2.5 rounded-full px-6 text-base font-medium tracking-tight whitespace-nowrap transition-colors duration-200",
        tones[tone],
        className,
      )}
    >
      {children}
      {external && <ArrowOut className="size-3" />}
    </a>
  );
}

/** How a quieter step looks, for buttons too. */
export const textAction =
  "inline-block rounded-sm py-2.5 text-base font-medium tracking-tight underline decoration-volt decoration-2 underline-offset-8 transition-colors duration-200 hover:decoration-current";

/** A quieter step, in a line of text or at its end. */
export function TextAction({
  className,
  ...props
}: ComponentPropsWithRef<"a">) {
  return <a {...props} className={cn(textAction, className)} />;
}
