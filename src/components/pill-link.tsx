import type { ComponentPropsWithRef } from "react";

import { ArrowOut } from "@/components/icons";
import { cn } from "@/lib/utils";

const tones = {
  white: { pill: "bg-white text-black", knob: "bg-black text-white" },
  black: { pill: "bg-black text-white", knob: "bg-white text-black" },
  glass: { pill: "glass text-white", knob: "bg-white text-black" },
};

const sizes = {
  md: {
    pill: "h-15 gap-3 ps-5 text-base tracking-tight",
    knob: "size-13",
    arrow: "size-3.5",
  },
  lg: {
    pill: "h-16 gap-3.5 ps-6 text-lg tracking-tight md:text-xl",
    knob: "size-14",
    arrow: "size-4",
  },
};

/** Call to action: a pill with a round arrow at its end. */
export function PillLink({
  children,
  tone = "white",
  size = "md",
  className,
  ...props
}: ComponentPropsWithRef<"a"> & {
  tone?: keyof typeof tones;
  size?: keyof typeof sizes;
}) {
  return (
    <a
      {...props}
      className={cn(
        "group inline-flex shrink-0 items-center justify-between rounded-full pe-1 font-medium whitespace-nowrap",
        tones[tone].pill,
        sizes[size].pill,
        className,
      )}
    >
      {children}
      <span
        className={cn(
          "relative grid place-items-center overflow-hidden rounded-full",
          tones[tone].knob,
          sizes[size].knob,
        )}
      >
        <ArrowSwap className={sizes[size].arrow} />
      </span>
    </a>
  );
}

/** The arrow leaves at the top end while a second one follows from below. */
export function ArrowSwap({ className }: { className?: string }) {
  const motion =
    "col-start-1 row-start-1 transition-transform duration-500 ease-volt motion-reduce:transition-none";

  return (
    <>
      <ArrowOut
        className={cn(
          motion,
          "group-hover:translate-x-[250%] group-hover:-translate-y-[250%] rtl:group-hover:-translate-x-[250%] motion-reduce:group-hover:translate-none",
          className,
        )}
      />
      <ArrowOut
        className={cn(
          motion,
          "-translate-x-[250%] translate-y-[250%] group-hover:translate-none motion-reduce:hidden rtl:translate-x-[250%]",
          className,
        )}
      />
    </>
  );
}
