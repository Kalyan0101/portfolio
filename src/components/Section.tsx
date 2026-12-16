import { motion } from "motion/react";
import type { ReactNode } from "react";
import { SectionArtifacts } from "./CodeArtifacts";
import ScrambleText from "./fx/ScrambleText";
import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
};

export default function Section({ id, eyebrow, title, children }: SectionProps) {
  return (
    <section id={id} className="relative mx-auto w-full max-w-5xl px-6 py-20">
      <SectionArtifacts id={id} />
      <Reveal>
        <p className="font-mono text-sm text-accent-soft">{eyebrow}</p>
        <h2 className="mt-1 text-3xl font-bold tracking-tight text-white">
          <ScrambleText text={title} />
        </h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: [0, 220, 64] }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
          className="mt-3 h-0.5 rounded bg-linear-to-r from-accent to-accent-alt shadow-[0_0_12px_rgba(34,211,238,0.8)]"
        />
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}
