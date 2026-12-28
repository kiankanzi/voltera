"use client";

import { useId, useState } from "react";

import { textAction } from "@/components/action";
import { SocketDrawing } from "@/components/sections/socket-drawing";
import type { Content } from "@/content/types";
import { fill } from "@/lib/format";
import { showInNetwork } from "@/lib/show-in-network";
import type { SocketId } from "@/lib/stations";

/** Shows what each socket looks like, and the stations that have its plug. */
export function SocketGuide({
  sockets,
  text,
}: {
  sockets: { id: SocketId; name: string; stations: string }[];
  text: Content["how"]["socket"];
}) {
  const [shown, setShown] = useState<SocketId>(sockets[0].id);
  const group = useId();
  const { name, stations } = sockets.find(({ id }) => id === shown)!;

  return (
    <>
      <div className="socket-stage">
        <SocketDrawing
          key={shown}
          socket={shown}
          label={fill(text.alt, name)}
          className="socket-drawing"
        />
      </div>
      <fieldset className="socket-choice">
        <legend className="type-note text-black/70">{text.question}</legend>
        <div>
          {sockets.map((socket) => (
            <label key={socket.id}>
              <input
                type="radio"
                name={group}
                value={socket.id}
                checked={socket.id === shown}
                autoComplete="off"
                onChange={() => setShown(socket.id)}
                className="sr-only"
              />
              <bdi>{socket.name}</bdi>
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" className="socket-about">
        <p className="type-note text-black/75">
          {text.about[shown]} {text.power}
        </p>
        <button
          type="button"
          onClick={() => showInNetwork("", { filter: name })}
          className={textAction}
        >
          {stations}
        </button>
      </div>
    </>
  );
}
