import { motion } from "motion/react";
import { skills } from "../data/portfolio";
import Tilt from "./fx/Tilt";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="02." title="Technical Skills">
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((group, groupIndex) => (
          <Reveal key={group.group} delay={groupIndex * 0.1}>
            <Tilt className="h-full" max={9}>
              <div className="beam-border relative h-full rounded-xl border border-line bg-card p-6 transition-colors hover:border-accent/50">
                <h3 className="font-semibold text-white">{group.group}</h3>
                <motion.ul
                  className="mt-4 flex flex-wrap gap-2"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={{
                    show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
                  }}
                >
                  {group.items.map(({ label, Icon }, i) => (
                    <motion.li
                      key={label}
                      // each chip is thrown in from its own direction
                      variants={{
                        hidden: {
                          opacity: 0,
                          scale: 0,
                          x: Math.sin(i * 5 + groupIndex) * 220,
                          y: Math.cos(i * 3 + groupIndex) * 160,
                          rotate: Math.sin(i * 9) * 270,
                        },
                        show: {
                          opacity: 1,
                          scale: 1,
                          x: 0,
                          y: 0,
                          rotate: 0,
                          transition: { type: "spring", stiffness: 110, damping: 12 },
                        },
                      }}
                      whileHover={{
                        scale: 1.25,
                        rotate: [0, -12, 10, -6, 0],
                        backgroundColor: "rgba(16, 185, 129, 0.25)",
                        transition: { duration: 0.5 },
                      }}
                      className="flex cursor-default items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-accent-soft"
                    >
                      <Icon aria-hidden className="text-sm" />
                      {label}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
