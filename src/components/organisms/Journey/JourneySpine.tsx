import { motion, type MotionValue } from "framer-motion";

export function JourneySpine({
  progress,
  reduceMotion,
}: {
  progress: MotionValue<number>;
  reduceMotion: boolean;
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-2 w-px bg-line-strong">
      <motion.div
        className="h-full origin-top bg-primary"
        style={reduceMotion ? undefined : { scaleY: progress }}
      />
    </div>
  );
}
