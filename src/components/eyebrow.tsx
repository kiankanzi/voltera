import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-base leading-5.5 font-medium tracking-[-0.01em] uppercase",
        className,
      )}
    >
      <span aria-hidden="true" className="text-volt">
        +{" "}
      </span>
      {children}
      <span aria-hidden="true" className="text-volt">
        {" "}
        +
      </span>
    </p>
  );
}
