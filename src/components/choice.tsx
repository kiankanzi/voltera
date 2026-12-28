"use client";

import { ChevronDownIcon } from "lucide-react";
import { useEffect, useEffectEvent, useRef } from "react";

import { cn } from "@/lib/utils";

/**
 * A word that can be changed: it looks as the text around it does, and opens
 * the browser's own list, which every phone and every screen reader knows.
 */
export function Choice<Id extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  /** `detail`: said only in the list. */
  options: { id: Id; name: string; detail?: string }[];
  value: Id;
  onChange: (id: Id) => void;
  className?: string;
}) {
  const list = useRef<HTMLSelectElement>(null);

  // Somebody may have chosen before the page was ready.
  const catchUp = useEffectEvent(() => {
    const chosen = list.current!.value as Id;
    if (chosen !== value) onChange(chosen);
  });
  useEffect(() => catchUp(), []);

  return (
    <span className={cn("choice", className)}>
      <span aria-hidden="true" className="choice-name">
        {options.find(({ id }) => id === value)!.name}
      </span>
      <ChevronDownIcon
        aria-hidden="true"
        className="choice-sign"
        strokeWidth={2.2}
      />
      <select
        ref={list}
        aria-label={label}
        value={value}
        autoComplete="off"
        onChange={(event) => onChange(event.target.value as Id)}
      >
        {options.map(({ id, name, detail }) => (
          <option key={id} value={id}>
            {detail ? `${name} (${detail})` : name}
          </option>
        ))}
      </select>
    </span>
  );
}
