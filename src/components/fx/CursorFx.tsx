import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const SYMBOLS = ["{ }", "</>", "=>", "[ ]", "( )", "&&", "++", ";"];
const COLORS = ["#34d399", "#22d3ee", "#10b981", "#e7f2ee"];
const TRAIL_LENGTH = 18;

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  life: number;
  text: string;
  color: string;
};

const pick = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)];

/** Comet trail behind the mouse, and code symbols that explode from every click. */
export default function CursorFx() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || reduce) return;

    let sparks: Spark[] = [];
    let trail: { x: number; y: number }[] = [];
    let frame = 0;
    let idleFrames = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = window.innerWidth * dpr;
      canvas!.height = window.innerHeight * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      ctx!.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // the tail catches up with the cursor once it stops
      if (++idleFrames > 2) trail.shift();
      for (let i = 1; i < trail.length; i++) {
        const t = i / trail.length;
        ctx!.strokeStyle = `rgba(34, 211, 238, ${t * 0.7})`;
        ctx!.lineWidth = t * 5;
        ctx!.lineCap = "round";
        ctx!.beginPath();
        ctx!.moveTo(trail[i - 1].x, trail[i - 1].y);
        ctx!.lineTo(trail[i].x, trail[i].y);
        ctx!.stroke();
      }

      sparks = sparks.filter((s) => s.life > 0);
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.28; // gravity
        s.vx *= 0.99;
        s.angle += s.spin;
        s.life -= 0.016;
        ctx!.save();
        ctx!.globalAlpha = Math.max(s.life, 0);
        ctx!.translate(s.x, s.y);
        ctx!.rotate(s.angle);
        ctx!.font = "600 16px 'JetBrains Mono', ui-monospace, monospace";
        ctx!.fillStyle = s.color;
        ctx!.textAlign = "center";
        ctx!.fillText(s.text, 0, 0);
        ctx!.restore();
      }

      frame = sparks.length || trail.length ? requestAnimationFrame(draw) : 0;
    }

    const start = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      idleFrames = 0;
      trail.push({ x: e.clientX, y: e.clientY });
      if (trail.length > TRAIL_LENGTH) trail = trail.slice(-TRAIL_LENGTH);
      start();
    };

    const burst = (e: PointerEvent) => {
      for (let i = 0; i < 16; i++) {
        const direction = (Math.PI * 2 * i) / 16 + Math.random() * 0.4;
        const speed = 3 + Math.random() * 6;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(direction) * speed,
          vy: Math.sin(direction) * speed - 3,
          angle: 0,
          spin: (Math.random() - 0.5) * 0.3,
          life: 1,
          text: pick(SYMBOLS),
          color: pick(COLORS),
        });
      }
      start();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", burst);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", burst);
    };
  }, [reduce]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
}
