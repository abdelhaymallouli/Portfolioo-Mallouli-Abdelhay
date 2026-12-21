import type { Ref } from "react";

export function JourneySpine({
  ref,
  reduceMotion,
}: {
  ref: Ref<HTMLDivElement>;
  reduceMotion: boolean;
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-2 w-px bg-line-strong">
      <div
        ref={ref}
        className="h-full origin-top bg-primary"
        style={{ transform: reduceMotion ? "none" : "scaleY(0)" }}
      />
    </div>
  );
}
