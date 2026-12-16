import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { PointerEvent, ReactNode } from "react";

const spring = { stiffness: 250, damping: 18 };

type TiltProps = {
  children: ReactNode;
  className?: string;
  /** degrees of rotation at the edges */
  max?: number;
};

/** Leans its child towards the mouse in 3D, with a glare that follows. */
export default function Tilt({ children, className = "", max = 10 }: TiltProps) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const glareX = useTransform(px, (v) => v * 100);
  const glareY = useTransform(py, (v) => v * 100);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(167, 243, 208, 0.16), transparent 55%)`;

  // measured on the outer box, which does not move, so the tilt cannot jitter
  function handleMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  }

  function reset() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div onPointerMove={handleMove} onPointerLeave={reset} className={`group/tilt ${className}`}>
      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        whileHover={{ scale: 1.03 }}
        className="relative h-full"
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
        />
      </motion.div>
    </div>
  );
}
