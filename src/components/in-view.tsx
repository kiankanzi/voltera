"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from "react";

/**
 * Marks its content as seen once it scrolls into view. The `draw-x`, `draw-y`
 * and `pop` classes inside it wait for that before they animate.
 */
export function InView(props: ComponentPropsWithoutRef<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -18% 0px" },
    );

    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return <div {...props} ref={ref} data-seen={seen} />;
}
