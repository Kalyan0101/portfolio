import type { ReactNode } from "react";

/**
 * Decorative line art on programming themes. Everything here sits behind the
 * content (-z-10), ignores the pointer and is hidden from screen readers.
 */

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

/** Light running along a path. Draw it over the same path in the resting colour. */
function Flow({ d, after = 0 }: { d: string; after?: number }) {
  return (
    <path
      d={d}
      pathLength={100}
      strokeDasharray="8 120"
      strokeDashoffset={9}
      className="animate-art-flow text-accent-soft"
      style={delay(after)}
    />
  );
}

/** A symbol whose outer characters ease apart and back together. */
function Glyph({ children }: { children: string }) {
  return (
    <span className="whitespace-pre font-mono text-5xl font-light 2xl:text-7xl">
      <span className="animate-art-spread inline-block [--shift:-0.12em]">
        {children[0]}
      </span>
      {children.slice(1, -1)}
      <span className="animate-art-spread inline-block [--shift:0.12em]">
        {children.at(-1)}
      </span>
    </span>
  );
}

const MAIN = "M20 8v204";
const BRANCH = "M20 46c0 24 40 16 40 40v48c0 24-40 16-40 40";

/** Commits on main, with a feature branch that merges back. */
function GitGraph() {
  return (
    <svg viewBox="0 0 80 220" className="w-16 2xl:w-20" {...stroke}>
      <path d={MAIN} />
      <path d={BRANCH} />
      <Flow d={MAIN} />
      <Flow d={BRANCH} after={0.6} />
      {[
        [20, 20],
        [20, 46],
        [60, 90],
        [20, 110],
        [60, 128],
        [20, 174],
        [20, 202],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="5"
          className="animate-art-glow fill-surface"
          // light up roughly as the flow passes
          style={delay((cy / 220) * 3 - 0.3)}
        />
      ))}
    </svg>
  );
}

function Database() {
  return (
    <svg viewBox="0 0 90 110" className="w-20 2xl:w-28" {...stroke}>
      <path d="M7 18v74M83 18v74" />
      <ellipse cx="45" cy="18" rx="38" ry="13" className="animate-art-glow" />
      {[43, 68, 92].map((y, i) => (
        <path
          key={y}
          d={`M7 ${y}c0 7 17 13 38 13s38-6 38-13`}
          className="animate-art-glow"
          style={delay((i + 1) * 0.4)}
        />
      ))}
    </svg>
  );
}

/** Two tables joined by a foreign key. */
function Schema() {
  return (
    <svg viewBox="0 0 120 170" className="w-28 2xl:w-36" {...stroke}>
      <rect x="2" y="2" width="72" height="66" rx="5" />
      <path d="M2 20h72M12 11h26" />
      <rect x="46" y="102" width="72" height="66" rx="5" />
      <path d="M46 120h72M56 111h30" />
      {[
        "M12 33h10M30 33h32",
        "M12 45h10M30 45h22",
        "M12 57h10M30 57h28",
        "M56 133h10M74 133h26",
        "M56 145h10M74 145h32",
        "M56 157h10M74 157h20",
      ].map((row, i) => (
        <path key={row} d={row} className="animate-art-glow" style={delay(i * 0.4)} />
      ))}
      <path d="M74 33h20v69" strokeDasharray="4 5" className="animate-art-dash" />
    </svg>
  );
}

const TREE_LEFT = "M60 24v16H40q-10 0-10 10v12";
const TREE_RIGHT = "M60 24v16h20q10 0 10 10v12";

/** A component tree, updating from the root down. */
function Tree() {
  return (
    <svg viewBox="0 0 120 130" className="w-28 2xl:w-36" {...stroke}>
      <path d={TREE_LEFT} />
      <path d={TREE_RIGHT} />
      <path d="M30 82v23M90 82v10M72 107v-5q0-10 10-10h16q10 0 10 10v5" />
      <Flow d={TREE_LEFT} after={0.4} />
      <Flow d={TREE_RIGHT} after={0.4} />
      <rect x="44" y="4" width="32" height="20" rx="4" className="animate-art-glow" />
      {[14, 74].map((x) => (
        <rect
          key={x}
          x={x}
          y="62"
          width="32"
          height="20"
          rx="4"
          className="animate-art-glow"
          style={delay(2.4)}
        />
      ))}
      {[30, 72, 108].map((cx) => (
        <circle
          key={cx}
          cx={cx}
          cy="115"
          r="8"
          className="animate-art-glow"
          style={delay(3)}
        />
      ))}
    </svg>
  );
}

/** Types its lines out, clears and starts over. */
function Terminal({ lines }: { lines: readonly string[] }) {
  return (
    <div className="w-28 rounded-md border border-current font-mono text-[10px] leading-relaxed 2xl:w-44 2xl:text-xs">
      <div className="flex gap-1 border-b border-current px-2 py-1.5">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="size-1.5 rounded-full border border-current" />
        ))}
      </div>
      <div className="whitespace-pre p-2">
        <div className="animate-art-clear">
          {lines.map((line, i) => (
            <p key={line} className="animate-art-type-loop" style={delay(i * 1.4)}>
              {line}
            </p>
          ))}
        </div>
        <p>
          $ <span className="animate-blink">▍</span>
        </p>
      </div>
    </div>
  );
}

const requests = [
  "GET    /orders 200",
  "POST   /login  201",
  "PATCH  /cart   200",
  "DELETE /items  204",
];

/** Requests light up one after another. */
function HttpLog() {
  return (
    <div className="whitespace-pre font-mono text-[10px] leading-6 2xl:text-xs 2xl:leading-7">
      {requests.map((request, i) => (
        <p key={request} className="animate-art-glow" style={delay(i * 0.9)}>
          {request}
        </p>
      ))}
    </div>
  );
}

type Placement = {
  side: "left" | "right";
  /** distance from the top of the section */
  top: string;
  art: ReactNode;
};

/** `glyph` sits beside the heading on screens too narrow for the side art. */
const sectionArt: Record<string, { glyph: string; side: readonly Placement[] }> = {
  about: {
    glyph: "{ }",
    side: [
      { side: "left", top: "22%", art: <Glyph>{"{ }"}</Glyph> },
      { side: "right", top: "40%", art: <Tree /> },
    ],
  },
  skills: {
    glyph: "</>",
    side: [
      { side: "left", top: "45%", art: <Database /> },
      { side: "right", top: "18%", art: <Glyph>{"</>"}</Glyph> },
    ],
  },
  experience: {
    glyph: "=>",
    side: [
      { side: "left", top: "20%", art: <GitGraph /> },
      { side: "right", top: "45%", art: <HttpLog /> },
    ],
  },
  projects: {
    glyph: "[ ]",
    side: [
      { side: "left", top: "8%", art: <Schema /> },
      {
        side: "right",
        top: "28%",
        art: <Terminal lines={["$ bun run build", "✓ built"]} />,
      },
      { side: "left", top: "52%", art: <Glyph>{"=>"}</Glyph> },
      { side: "right", top: "74%", art: <GitGraph /> },
    ],
  },
  education: {
    glyph: "01",
    side: [
      { side: "left", top: "30%", art: <Glyph>{"[ ]"}</Glyph> },
    ],
  },
  contact: {
    glyph: "$_",
    side: [
      { side: "right", top: "30%", art: <Terminal lines={["$ git push", "✓ main"]} /> },
      { side: "left", top: "40%", art: <Glyph>{"( )"}</Glyph> },
    ],
  },
};

/** Art in the gutters either side of a section's column. Needs a `relative` parent. */
export function SectionArtifacts({ id }: { id: string }) {
  const art = sectionArt[id];
  if (!art) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      <span className="absolute right-6 top-20 -z-10 whitespace-pre font-mono text-5xl font-light text-accent-soft/20 xl:hidden">
        {art.glyph}
      </span>
      {art.side.map(({ side, top, art: node }, i) => (
        <div
          key={top}
          style={{ top }}
          className={`absolute -z-10 hidden xl:block ${
            side === "left"
              ? "right-full -mr-2 text-accent-soft/45 2xl:mr-12"
              : "left-full -ml-2 text-accent-alt/45 2xl:ml-12"
          }`}
        >
          <div className={i % 2 ? "animate-drift-slow" : "animate-drift"}>{node}</div>
        </div>
      ))}
    </div>
  );
}

const heroCode = [
  "const developer = {",
  '  name: "Kalyan Naskar",',
  '  stack: ["React", "Node.js"],',
  '  databases: ["PostgreSQL",',
  '              "MongoDB"],',
  "  endToEnd: true,",
  "};",
  "",
  "export default developer;",
];

/** Editor window and loose symbols filling the empty side of the hero. */
export function HeroArtifacts() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 select-none font-mono"
    >
      {/* narrow screens: symbols above and below the text only */}
      <span className="animate-drift absolute right-6 top-8 whitespace-pre text-5xl font-light text-accent-soft/20 lg:hidden">
        {"{ }"}
      </span>
      <span className="animate-drift-slow absolute bottom-8 left-6 text-4xl font-light text-accent-alt/20 lg:hidden">
        {"</>"}
      </span>

      <div className="absolute right-6 top-[16%] hidden lg:block xl:right-10 2xl:right-[12%]">
        <div className="animate-drift w-72 rounded-xl border border-accent-soft/25 bg-card/40 text-[11px] leading-6 xl:w-96 xl:text-sm xl:leading-7">
          <div className="flex items-center gap-1.5 border-b border-accent-soft/20 px-4 py-2.5 text-muted/60">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="size-2 rounded-full bg-accent-soft/30" />
            ))}
            <span className="ml-2 text-xs">developer.ts</span>
          </div>
          <ol className="py-3 text-accent-soft/50">
            {heroCode.map((line, i) => (
              <li key={i} className="flex">
                <span className="w-8 shrink-0 text-right text-muted/30 xl:w-10">
                  {i + 1}
                </span>
                {/* typed out once, then each line lights up in turn */}
                <span
                  className="animate-art-type whitespace-pre pl-4"
                  style={delay(0.8 + i * 0.45)}
                >
                  <span
                    className="animate-art-glow"
                    style={{ ...delay(5 + i * 0.5), animationDuration: "9s" }}
                  >
                    {line}
                  </span>
                  {i === heroCode.length - 1 && (
                    <span className="animate-blink">▍</span>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="animate-drift-slow absolute bottom-[10%] right-[8%] hidden text-accent-alt/30 lg:block 2xl:right-[14%]">
        <GitGraph />
      </div>
      <div className="animate-drift absolute bottom-[16%] right-[24%] hidden text-accent-soft/25 lg:block">
        <Glyph>{"</>"}</Glyph>
      </div>
    </div>
  );
}
