import { motion } from "motion/react";
import { useEffect } from "react";
import { profile } from "../data/portfolio";

const SPLASH_DURATION_MS = 2400;
const SHUTTERS = 6;
const curtainEase = [0.76, 0, 0.24, 1] as const;

type SplashScreenProps = { onFinish: () => void };

/** One-time intro overlay: monogram + name assemble, then the shutters fly apart. */
export default function SplashScreen({ onFinish }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(onFinish, SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, [onFinish]);

  const [firstName, lastName] = profile.name.split(" ");

  return (
    <motion.div
      // stays mounted until the last shutter has left
      exit={{ opacity: 1, transition: { duration: 1.2 } }}
      className="fixed inset-0 z-[100] overflow-hidden"
    >
      {/* shutters: alternate ones leave upwards and downwards */}
      <div aria-hidden="true" className="absolute inset-0 flex">
        {Array.from({ length: SHUTTERS }, (_, i) => (
          <motion.div
            key={i}
            exit={{ y: i % 2 ? "101%" : "-101%" }}
            transition={{ duration: 0.7, delay: 0.15 + i * 0.07, ease: curtainEase }}
            className="-mr-px h-full flex-1 bg-surface"
          />
        ))}
      </div>

      <motion.div
        exit={{ opacity: 0, scale: 2.5, transition: { duration: 0.45, ease: "easeIn" } }}
        className="relative flex h-full flex-col items-center justify-center"
      >
        {/* rings spinning around the monogram */}
        {[18, 24].map((size, i) => (
          <motion.div
            key={size}
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: i ? -360 : 360 }}
            transition={{ duration: 2, ease: "easeOut" }}
            style={{ width: `${size}rem`, height: `${size}rem` }}
            className="absolute rounded-full border-2 border-dashed border-accent/30 border-t-accent-alt"
          />
        ))}

        {/* monogram */}
        <motion.p
          initial={{ opacity: 0, scale: 6, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 110, damping: 12 }}
          className="relative font-mono text-5xl font-bold"
        >
          <span className="text-accent-soft">&lt;</span>
          <span className="text-gradient">KN</span>
          <span className="text-accent-soft"> /&gt;</span>
        </motion.p>

        {/* letters fly in from all over */}
        <p className="relative mt-6 flex whitespace-pre text-xl font-semibold tracking-[0.3em] text-ink sm:text-2xl">
          {`${firstName} ${lastName}`.split("").map((char, i) => (
            <motion.span
              key={`${char}-${i}`}
              initial={{
                opacity: 0,
                x: Math.sin(i * 7) * 300,
                y: Math.cos(i * 5) * 300,
                rotate: Math.sin(i * 3) * 360,
              }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              transition={{ delay: 0.4 + i * 0.04, type: "spring", stiffness: 100, damping: 13 }}
            >
              {char}
            </motion.span>
          ))}
        </p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.5 }}
          className="relative mt-2 font-mono text-xs tracking-widest text-muted uppercase"
        >
          {profile.role}
        </motion.p>

        {/* loading bar */}
        <div className="relative mt-10 h-0.5 w-48 overflow-hidden rounded bg-line">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: (SPLASH_DURATION_MS - 500) / 1000, ease: "easeInOut" }}
            className="h-full origin-left bg-linear-to-r from-accent to-accent-alt"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
