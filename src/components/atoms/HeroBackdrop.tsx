/** Star coordinates as viewport percentages, with per-star opacity. */
const STARS = [
  [12, 18, 0.35], [23, 42, 0.2], [31, 12, 0.45], [38, 61, 0.25],
  [44, 27, 0.3], [52, 8, 0.4], [58, 48, 0.22], [64, 33, 0.35],
  [71, 15, 0.28], [77, 55, 0.4], [83, 24, 0.25], [89, 40, 0.3],
  [8, 55, 0.25], [17, 68, 0.3], [47, 72, 0.2], [67, 66, 0.28],
  [93, 62, 0.22], [28, 34, 0.2], [55, 22, 0.25], [86, 9, 0.35],
  [5, 30, 0.3], [35, 47, 0.22], [61, 12, 0.3], [74, 38, 0.2],
  [96, 27, 0.28], [20, 8, 0.25], [42, 15, 0.35], [80, 68, 0.24],
] as const;

const starShadows = STARS.map(([x, y, opacity]) =>
  x + "cqw " + y + "cqh 0 rgb(255 255 255 / " + opacity + ")"
).join(", ");

export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {/* 1. Grid in the brand blue, faded out toward the edges. */}
      <div
        /*
         * Opacity raised from 0.06 to 0.14 with the switch from white lines to
         * blue: the accent is darker than white, so at the old value the grid
         * disappeared entirely rather than reading as tinted.
         */
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--color-primary) 1px, transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage:
            "radial-gradient(ellipse 75% 55% at 50% 35%, #000 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 55% at 50% 35%, #000 30%, transparent 100%)",
        }}
      />

      {/* 2. Overhead spotlight. */}
      <div
        className="absolute inset-x-0 top-0 h-[45%]"
        style={{
          background:
            "radial-gradient(ellipse 45% 100% at 50% 0%, rgba(255,217,159,0.16), transparent 70%)",
        }}
      />

      {/* One shadow per star, relative to the backdrop. */}
      <div className="absolute inset-0 [container-type:size]">
        <span className="absolute top-0 left-0 size-px rounded-full" style={{ boxShadow: starShadows }} />
      </div>
    </div>
  );
}
