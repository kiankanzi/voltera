"use client";

import { useId, useRef, useState, type FormEvent } from "react";

import { ArrowSwap } from "@/components/pill-link";
import type { Content } from "@/content/types";
import { cn } from "@/lib/utils";

type Message = { kind: "error" | "info"; text: string };

/**
 * Checks the address, but has nowhere to send it yet, and says so.
 * To connect it, replace the last `setMessage` with a request to your
 * email service.
 */
export function NewsletterForm({
  text,
}: {
  text: Content["footer"]["newsletter"];
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<Message | null>(null);
  const failed = message?.kind === "error";

  function submit(event: FormEvent) {
    event.preventDefault();
    const field = input.current!;

    if (!field.validity.valid) {
      setMessage({
        kind: "error",
        text: field.validity.valueMissing ? text.missing : text.invalid,
      });
      field.focus();
      return;
    }

    setMessage({ kind: "info", text: text.notConnected });
  }

  return (
    <form noValidate onSubmit={submit}>
      <label htmlFor={id} className="sr-only">
        {text.label}
      </label>
      <div
        className={cn(
          "glass flex h-15 items-center rounded-full pe-0.75 transition-colors has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-3 has-[input:focus-visible]:outline-ring",
          failed && "border-[#ff8a8a]",
        )}
      >
        <input
          ref={input}
          id={id}
          name="email"
          type="email"
          dir="ltr"
          required
          autoComplete="email"
          placeholder={text.label}
          aria-invalid={failed}
          aria-describedby={`${id}-message`}
          onChange={() => setMessage(null)}
          className="h-full w-full min-w-0 rounded-full bg-transparent px-4.75 text-base tracking-tight text-white outline-none placeholder:text-white/60 rtl:text-right"
        />
        <button
          type="submit"
          aria-label={text.submit}
          className="group relative grid size-13 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full bg-white text-black"
        >
          <ArrowSwap className="size-3.5" />
        </button>
      </div>
      <p
        id={`${id}-message`}
        role="status"
        className={cn(
          "min-h-7 ps-5 pt-2 text-sm leading-5 tracking-[-0.01em]",
          failed ? "text-[#ff9c9c]" : "text-white/75",
        )}
      >
        {message?.text}
      </p>
    </form>
  );
}
