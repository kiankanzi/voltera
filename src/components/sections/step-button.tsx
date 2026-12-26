"use client";

import { isLive, tabbedHere, useScene } from "@/components/scene";

/**
 * Goes to the step: the point of the scene where it is complete. So does the
 * Tab key, because a step can only be seen while the scene is there.
 */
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
      onKeyUp={(event) => {
        if (tabbedHere(event) && isLive()) seek(at);
      }}
      className="cursor-pointer rounded-sm text-start outline-offset-4"
    >
      {children}
    </button>
  );
}
