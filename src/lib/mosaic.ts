import type { AreaId } from "@/content/stations/types";

/** How the pictures lie in a frame of this size, in lines beside or below each
    other. */
type Board = {
  size: { width: number; height: number };
  /** Whether each line is a column. */
  columns: boolean;
  lines: AreaId[][];
  /** No picture is narrower or lower than this. */
  least: { width: number; height: number };
  /** What an open picture takes of the frame at rest: of its width where the
      lines are columns, else of its height. */
  open: number;
};

/** In shares of the frame at rest, from its start and its top. */
export type Rect = { x: number; y: number; width: number; height: number };

export const boards = {
  /** A phone with letters twice as large. */
  tiny: {
    size: { width: 175, height: 1440 },
    columns: false,
    lines: [
      ["isfahan"],
      ["tehran"],
      ["north"],
      ["south"],
      ["west"],
      ["mashhad"],
      ["shiraz"],
      ["east"],
      ["qom"],
      ["karaj"],
    ],
    least: { width: 175, height: 128 },
    open: 720 / 1440,
  },
  small: {
    size: { width: 350, height: 880 },
    columns: false,
    lines: [
      ["isfahan"],
      ["tehran"],
      ["north", "south"],
      ["west", "mashhad", "shiraz"],
      ["east", "qom", "karaj"],
    ],
    least: { width: 108, height: 112 },
    open: 644 / 880,
  },
  medium: {
    size: { width: 740, height: 832 },
    columns: false,
    lines: [
      ["isfahan", "tehran"],
      ["north", "south"],
      ["west", "mashhad", "shiraz"],
      ["east", "qom", "karaj"],
    ],
    least: { width: 140, height: 108 },
    open: 528 / 832,
  },
  large: {
    size: { width: 1320, height: 600 },
    columns: true,
    lines: [
      ["isfahan"],
      ["tehran", "karaj"],
      ["north", "mashhad"],
      ["south", "shiraz"],
      ["west", "east", "qom"],
    ],
    least: { width: 132, height: 76 },
    open: 0.54,
  },
} satisfies Record<string, Board>;

export type BoardId = keyof typeof boards;

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

/** Divides `whole` by weight. Nobody gets less than `least`. */
export function divide(weights: number[], least: number, whole = 1) {
  const small = new Set<number>();
  for (;;) {
    const left = whole - least * small.size;
    const total = sum(weights.filter((_, index) => !small.has(index)));
    const shareOf = (weight: number) =>
      total ? (weight / total) * left : left / (weights.length - small.size);
    const next = weights.findIndex(
      (weight, index) => !small.has(index) && shareOf(weight) < least,
    );
    if (next < 0 || small.size === weights.length - 1) {
      return weights.map((weight, index) =>
        small.has(index) ? least : shareOf(weight),
      );
    }
    small.add(next);
  }
}

/**
 * Gives every area a picture as large as its number of stations. The one that
 * somebody opens gets more room.
 *
 * Side by side, the others make room for it. Below each other, all that is
 * above it stays as it was, so that it stays where it was tapped, and the frame
 * grows: `tall` says how often it holds its own height at rest.
 */
export function compose(
  board: Board,
  countOf: (id: AreaId) => number,
  opened: AreaId | null,
) {
  return board.columns
    ? { tall: 1, rects: inColumns(board, countOf, opened) }
    : inRows(board, countOf, opened);
}

function inColumns(
  { size, lines, least, open }: Board,
  countOf: (id: AreaId) => number,
  opened: AreaId | null,
) {
  const [leastWidth, leastHeight] = shares(least, size);
  const weights = lines.map((ids) => sum(ids.map(countOf)));
  const own = lines.findIndex((ids) => opened && ids.includes(opened));

  let widths = divide(weights, leastWidth);
  if (own >= 0) {
    const taken = Math.max(open, widths[own]);
    const others = divide(
      weights.filter((_, line) => line !== own),
      leastWidth,
      1 - taken,
    );
    widths = [...others.slice(0, own), taken, ...others.slice(own)];
  }

  const rects = {} as Record<AreaId, Rect>;
  let x = 0;
  lines.forEach((ids, line) => {
    const others = leastHeight * (ids.length - 1);
    const heights =
      line === own
        ? ids.map((id) => (id === opened ? 1 - others : leastHeight))
        : divide(ids.map(countOf), leastHeight);
    let y = 0;
    ids.forEach((id, index) => {
      rects[id] = { x, y, width: widths[line], height: heights[index] };
      y += heights[index];
    });
    x += widths[line];
  });
  return rects;
}

function inRows(
  { size, lines, least, open }: Board,
  countOf: (id: AreaId) => number,
  opened: AreaId | null,
) {
  const [leastWidth, leastHeight] = shares(least, size);
  const heights = divide(
    lines.map((ids) => sum(ids.map(countOf))),
    leastHeight,
  );

  const rects = {} as Record<AreaId, Rect>;
  let y = 0;
  function add(ids: AreaId[], height: number) {
    const widths = divide(ids.map(countOf), leastWidth);
    let x = 0;
    ids.forEach((id, index) => {
      rects[id] = { x, y, width: widths[index], height };
      x += widths[index];
    });
    y += height;
  }

  lines.forEach((ids, line) => {
    if (!opened || !ids.includes(opened)) {
      add(ids, heights[line]);
      return;
    }
    add([opened], Math.max(open, heights[line]));
    const others = ids.filter((id) => id !== opened);
    if (others.length) add(others, heights[line]);
  });
  return { tall: y, rects };
}

const shares = (part: Board["least"], whole: Board["size"]) => [
  part.width / whole.width,
  part.height / whole.height,
];
