"use client";

import { motion, type MotionValue } from "framer-motion";

/* ─────────────────────────────────────────────────────────────────────
   Spine SVG — serpentine S-curve
   ·  CARD_W = 34%  ↔  mirrors  lg:w-[34%]
   ·  The curve is defined to pass through xAt(i), yAt(i) — so the dot
      placed at the card's inner edge is always ON the line.
   ·  preserveAspectRatio="none" + vectorEffect="non-scaling-stroke"
      stretches the path to the section's real height while keeping the
      stroke a true hairline on both axes.
───────────────────────────────────────────────────────────────────── */

const CARD_W = 34;
const EDGE_L = CARD_W;
const EDGE_R = 100 - CARD_W;

function spineD(count: number): string {
  if (count === 0) return "";
  const step = 100 / count;
  const xAt = (i: number) => (i % 2 === 0 ? EDGE_L : EDGE_R);
  const yAt = (i: number) => (i + 0.5) * step;

  let d = `M ${xAt(0)} 0`;
  for (let i = 0; i < count; i++) {
    const x = xAt(i);
    const y = yAt(i);
    d += ` L ${x} ${y}`;
    if (i < count - 1) {
      const nx = xAt(i + 1);
      const ny = yAt(i + 1);
      const pull = step * 0.42;
      d += ` C ${x} ${y + pull}, ${nx} ${ny - pull}, ${nx} ${ny}`;
    }
  }
  d += ` L ${xAt(count - 1)} 100`;
  return d;
}

function SpinePath({
  d,
  stroke,
  strokeWidth = "1.5",
  opacity = 1,
}: {
  d: string;
  stroke: string;
  strokeWidth?: string;
  opacity?: number;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="h-full w-full"
      aria-hidden="true"
    >
      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        opacity={opacity}
      />
    </svg>
  );
}

/**
 * JourneySpine — three-layer serpentine timeline path (desktop only).
 *
 * Uses CSS `clip-path` driven by `spineClip` to reveal the active glow
 * and primary line as the user scrolls, without dash-offset or path-length
 * measurements.
 */
export function JourneySpine({
  count,
  spineClip,
  reduceMotion,
}: {
  count: number;
  spineClip: MotionValue<string>;
  reduceMotion: boolean;
}) {
  const d = spineD(count);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden lg:block"
    >
      {/* Layer 1 — ghost: the full route, always visible */}
      <SpinePath d={d} stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" />

      {/* Layer 2 — glow: thicker translucent copy of the active portion */}
      <motion.div
        style={{ clipPath: reduceMotion ? undefined : spineClip }}
        className="absolute inset-0"
      >
        <SpinePath
          d={d}
          stroke="color-mix(in srgb, var(--color-primary) 35%, transparent)"
          strokeWidth="6"
          opacity={1}
        />
      </motion.div>

      {/* Layer 3 — sharp primary line */}
      <motion.div
        style={{ clipPath: reduceMotion ? undefined : spineClip }}
        className="absolute inset-0"
      >
        <SpinePath d={d} stroke="var(--color-primary)" strokeWidth="2" />
      </motion.div>
    </div>
  );
}
