import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  /** slide-in direction */
  from?: "bottom" | "left" | "right";
  className?: string;
};

const offsets = {
  bottom: { x: 0, y: 90, rotateX: -45, rotateY: 0, rotate: 0 },
  left: { x: -120, y: 0, rotateX: 0, rotateY: 55, rotate: -4 },
  right: { x: 120, y: 0, rotateX: 0, rotateY: -55, rotate: 4 },
} as const;

const settled = { opacity: 1, x: 0, y: 0, rotateX: 0, rotateY: 0, rotate: 0, scale: 1 };

/** Swings children in from 3D space, out of focus, when they scroll into view. */
export default function Reveal({
  children,
  delay = 0,
  from = "bottom",
  className,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      style={{ transformPerspective: 1000 }}
      initial={{ ...offsets[from], opacity: 0, scale: 0.85, filter: "blur(12px)" }}
      whileInView={{ ...settled, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        type: "spring",
        stiffness: 90,
        damping: 13,
        delay,
        opacity: { duration: 0.4, delay },
        filter: { duration: 0.5, delay },
      }}
    >
      {children}
    </motion.div>
  );
}
