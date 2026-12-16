import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; r: number };

const LINK_DISTANCE = 130;
const MOUSE_DISTANCE = 200;

/** Drifting constellation behind the page. The cursor wires in, a click blasts it apart. */
export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || reduce) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(110, Math.floor((width * height) / 14000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 1.6 + 0.6,
      }));
    }

    function line(a: { x: number; y: number }, b: { x: number; y: number }, color: string) {
      ctx!.strokeStyle = color;
      ctx!.beginPath();
      ctx!.moveTo(a.x, a.y);
      ctx!.lineTo(b.x, b.y);
      ctx!.stroke();
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      ctx!.lineWidth = 1;

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        // blasted particles slow back down to a drift
        if (Math.hypot(p.vx, p.vy) > 0.5) {
          p.vx *= 0.96;
          p.vy *= 0.96;
        }
        p.x = (p.x + width) % width;
        p.y = (p.y + height) % height;

        ctx!.fillStyle = "rgba(52, 211, 153, 0.55)";
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < LINK_DISTANCE) {
            line(p, q, `rgba(16, 185, 129, ${0.22 * (1 - d / LINK_DISTANCE)})`);
          }
        }

        const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (d < MOUSE_DISTANCE) {
          line(p, mouse, `rgba(34, 211, 238, ${0.5 * (1 - d / MOUSE_DISTANCE)})`);
        }
      });

      frame = requestAnimationFrame(draw);
    }

    const move = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const leave = () => {
      mouse.x = mouse.y = -9999;
    };
    const blast = (e: PointerEvent) => {
      for (const p of particles) {
        const dx = p.x - e.clientX;
        const dy = p.y - e.clientY;
        const d = Math.hypot(dx, dy) || 1;
        if (d < 260) {
          const force = (1 - d / 260) * 9;
          p.vx += (dx / d) * force;
          p.vy += (dy / d) * force;
        }
      }
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", blast);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", blast);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [reduce]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
