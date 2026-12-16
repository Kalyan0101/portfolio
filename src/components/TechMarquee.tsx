import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "motion/react";
import { useRef } from "react";
import { skills } from "../data/portfolio";

const allSkills = skills.flatMap((group) => [...group.items]);
const half = Math.ceil(allSkills.length / 2);

/** An endless row of tech that speeds up, leans and reverses as you scroll. */
function Row({ items, speed }: { items: typeof allSkills; speed: number }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [-2000, 0, 2000], [-6, 0, 6]);
  const skewX = useTransform(velocity, [-3000, 3000], [12, -12]);
  const position = useMotionValue(0);
  // the list is rendered twice, so wrapping at half its width is seamless
  const x = useTransform(position, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const b = boost.get();
    if (Math.abs(b) > 0.05) direction.current = Math.sign(b);
    position.set(
      position.get() + direction.current * speed * (delta / 1000) * (1 + Math.abs(b)),
    );
  });

  return (
    <motion.div style={{ x, skewX: reduce ? 0 : skewX }} className="flex w-max">
      {[0, 1].map((copy) => (
        <ul key={copy} className="flex shrink-0 gap-10 pr-10">
          {items.map(({ label, Icon }, i) => (
            <li
              key={`${label}-${i}`}
              className="flex items-center gap-2 whitespace-nowrap font-mono text-lg font-semibold text-muted transition-colors hover:text-accent-soft"
            >
              <Icon className="text-2xl text-accent-soft" />
              {label}
            </li>
          ))}
        </ul>
      ))}
    </motion.div>
  );
}

/** Decorative: the same technologies are listed properly in the Skills section. */
export default function TechMarquee() {
  return (
    <div aria-hidden="true" className="relative overflow-hidden py-10">
      <div className="-mx-6 -rotate-2 space-y-4 border-y border-accent/30 bg-card/80 py-5 shadow-[0_0_40px_-10px_rgba(16,185,129,0.4)]">
        <Row items={allSkills.slice(0, half)} speed={-1.5} />
        <Row items={allSkills.slice(half)} speed={1.5} />
      </div>
    </div>
  );
}
