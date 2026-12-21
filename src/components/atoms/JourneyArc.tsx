import { useId } from "react";

/** One point for each stop, evenly spaced along the same quadratic curve. */
export function JourneyArc({ active, count, compact = false }: { active: number; count: number; compact?: boolean }) {
  const id = useId();
  const width = compact ? 680 : 400;
  const baseline = compact ? 63 : 90;
  const rise = compact ? 42 : 60;
  const arc = (offset: number) =>
    `M0 ${baseline - offset} Q${width / 2} ${baseline - 2 * rise - offset} ${width} ${baseline - offset}`;
  const stops = Array.from({ length: count }, (_, i) => {
    const t = 0.1 + (0.8 * i) / Math.max(1, count - 1);
    return { x: t * width, y: baseline - 4 * rise * t * (1 - t) };
  });
  const current = stops[active];

  return (
    <svg aria-hidden="true" viewBox={compact ? "0 0 680 58" : "0 0 400 112"} className="pointer-events-none relative block w-full overflow-visible">
      <defs>
        <radialGradient id={id + "-sun"}>
          <stop stopColor="#ffedd6" stopOpacity=".9" />
          <stop offset=".12" stopColor="#ffb665" stopOpacity=".5" />
          <stop offset=".5" stopColor="#f28c51" stopOpacity=".15" />
          <stop offset="1" stopColor="#f28c51" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "-edge"}>
          <stop stopColor="#efa36f" stopOpacity=".1" />
          <stop offset=".5" stopColor="#ffe4c5" />
          <stop offset="1" stopColor="#efa36f" stopOpacity=".1" />
        </linearGradient>
      </defs>
      <path d={arc(0) + " V115 H0Z"} fill="var(--color-surface-dark)" />
      <path d={arc(0)} fill="none" stroke={`url(#${id}-edge)`} />
      <path d={arc(compact ? 10 : 16)} fill="none" stroke="#ffffff30" strokeDasharray="1 6" />
      {stops.map(({ x, y }, index) => (
        <circle key={index} cx={x} cy={y} r={compact ? 3 : 2.5} fill="#151515" stroke="#ffe4c5" />
      ))}
      <g className="motion-safe:transition-transform motion-safe:duration-300"
        style={{ transform: `translate(${current.x}px, ${current.y}px)` }}>
        <circle r="44" fill={`url(#${id}-sun)`} />
        <circle r="4.5" fill="white" stroke="#ffe4c5" />
        <circle r="10" fill="none" stroke="#fff9" />
      </g>
    </svg>
  );
}
