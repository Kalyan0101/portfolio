import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";
import { useId, useState, type ReactNode } from "react";
import { projects } from "../data/portfolio";
import { ExternalLinkIcon, StarIcon } from "./icons";
import Tilt from "./fx/Tilt";
import Reveal from "./Reveal";
import Section from "./Section";

type Project = (typeof projects)[number];

/** Points shown on a card before "Show more" is pressed. */
const FEATURED_POINTS = 3;
const COMPACT_POINTS = 1;
const COMPACT_TECH = 3;

/** Card with a soft glow that follows the cursor. */
function GlowCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${x}% ${y}%, rgba(34, 211, 238, 0.09), transparent 65%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - rect.left) / rect.width) * 100);
    y.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <article
      onMouseMove={handleMouseMove}
      className={`beam-border group relative h-full overflow-hidden rounded-xl border border-line bg-card transition-[border-color,box-shadow] duration-300 hover:border-accent/60 hover:shadow-[0_12px_40px_-16px_rgba(16,185,129,0.35)] ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glow }}
      />
      {children}
    </article>
  );
}

function Title({ project, size }: { project: Project; size: string }) {
  return (
    <h3 className={`flex items-center gap-2 font-semibold text-white ${size}`}>
      {project.name}
      {project.aiAssisted && (
        <span
          role="img"
          aria-label="AI-assisted development"
          title="AI-assisted development"
          className="text-accent-alt"
        >
          <StarIcon />
        </span>
      )}
    </h3>
  );
}

function Points({ points }: { points: readonly string[] }) {
  return points.map((point) => (
    <li key={point} className="flex gap-2.5">
      <span aria-hidden="true" className="text-accent-soft">▹</span>
      <span>{point}</span>
    </li>
  ));
}

/** The first `visible` points, plus a toggle that slides the rest open. */
function ExpandablePoints({
  points,
  visible,
  open,
  id,
}: {
  points: readonly string[];
  visible: number;
  open: boolean;
  id: string;
}) {
  return (
    <div className="text-sm leading-relaxed text-muted">
      <ul className="space-y-2">
        <Points points={points.slice(0, visible)} />
      </ul>
      <div id={id}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="space-y-2 pt-2">
                <Points points={points.slice(visible)} />
              </div>
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Toggle({
  open,
  onClick,
  controls,
  project,
}: {
  open: boolean;
  onClick: () => void;
  controls: string;
  project: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls={controls}
      className="ml-auto cursor-pointer font-mono text-xs text-muted transition-colors hover:text-accent-soft"
    >
      {open ? "Show less −" : "Show more +"}
      <span className="sr-only"> about {project}</span>
    </button>
  );
}

function TechChips({ tech }: { tech: Project["tech"] }) {
  return tech.map(({ label, Icon }) => (
    <li
      key={label}
      className="flex items-center gap-1.5 rounded-md border border-line bg-surface/70 px-2 py-1 font-mono text-[11px] text-accent-soft"
    >
      <Icon aria-hidden className="text-xs" />
      {label}
    </li>
  ));
}

function Links({ links }: { links: Project["links"] }) {
  return links.map((link) => (
    <a
      key={link.url}
      href={link.url}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 rounded-md border border-accent/40 px-2.5 py-1 text-xs font-semibold text-accent-soft transition-colors hover:bg-accent/10"
    >
      {link.label} <ExternalLinkIcon />
    </a>
  ));
}

/**
 * Featured cards show more points and the whole stack; the others show one
 * point and a few tags until expanded.
 */
function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const { featured } = project;
  const visible = featured ? FEATURED_POINTS : COMPACT_POINTS;
  const tech =
    featured || open ? project.tech : project.tech.slice(0, COMPACT_TECH);
  const hidden = project.tech.length - tech.length;
  const canExpand = project.points.length > visible || hidden > 0 || open;

  return (
    <GlowCard>
      {featured && (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-0.5 bg-linear-to-b from-accent to-accent-alt opacity-60 transition-opacity group-hover:opacity-100"
        />
      )}
      <div className="relative flex h-full flex-col p-5 sm:p-6">
        <p className="font-mono text-xs text-muted">{project.period}</p>
        <div className="mt-2">
          <Title project={project} size={featured ? "text-xl" : "text-lg"} />
        </div>
        <p className="mt-1 text-sm text-ink/80">{project.subtitle}</p>
        <p className="mt-1 text-xs font-medium text-accent-soft">{project.role}</p>

        <div className="mt-3">
          <ExpandablePoints
            points={project.points}
            visible={visible}
            open={open}
            id={id}
          />
        </div>

        <div className="mt-auto pt-4">
          <ul className="flex flex-wrap items-center gap-1.5">
            <TechChips tech={tech as Project["tech"]} />
            {hidden > 0 && (
              <li className="px-1 font-mono text-[11px] text-muted">+{hidden}</li>
            )}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3">
            <Links links={project.links} />
            {canExpand && (
              <Toggle
                open={open}
                onClick={() => setOpen(!open)}
                controls={id}
                project={project.name}
              />
            )}
          </div>
        </div>
      </div>
    </GlowCard>
  );
}

/** Two cards to a row; a lone last card fills it. */
function ProjectGrid({ items }: { items: readonly Project[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((project, i) => (
        // stagger only across the two cards of a row
        <Reveal
          key={project.name}
          delay={(i % 2) * 0.1}
          className="md:last:odd:col-span-2"
        >
          <Tilt className="h-full" max={6}>
            <ProjectCard project={project} />
          </Tilt>
        </Reveal>
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects" eyebrow="04." title="Projects">
      <ProjectGrid items={projects.filter((project) => project.featured)} />

      <Reveal className="mb-6 mt-14 flex items-center gap-4">
        <h3 className="font-mono text-sm text-accent-soft">More projects</h3>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </Reveal>

      <ProjectGrid items={projects.filter((project) => !project.featured)} />
    </Section>
  );
}
