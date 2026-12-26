"use client";

import { isLive, tabbedHere, useScene } from "@/components/scene";

/**
 * One of the steps. It can only be seen while the scene is there, so that is
 * where the Tab key goes with every control in it.
 */
export function Step({
  at,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { at: number }) {
  const { seek } = useScene();

  return (
    <li
      {...props}
      onKeyUp={(event) => {
        if (tabbedHere(event) && isLive()) seek(at);
      }}
    />
  );
}

/** Goes to the point of the scene where the step is complete. */
export function StepButton({
  at,
  children,
}: {
  at: number;
  children: React.ReactNode;
}) {
  const { seek } = useScene();

  return (
    <button
      type="button"
      onClick={(event) => {
        if (isLive()) seek(at);
        else event.currentTarget.scrollIntoView({ block: "center" });
      }}
      className="cursor-pointer rounded-sm text-start outline-offset-4"
    >
      {children}
    </button>
  );
}
