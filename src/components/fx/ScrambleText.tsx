import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const CHARS = "!<>-_\\/[]{}=+*^?#01";

/** Decodes from random symbols into `text` when it scrolls into view. */
export default function ScrambleText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!inView || reduce) return;
    let frame = 0;
    const timer = setInterval(() => {
      const revealed = ++frame / 3;
      setShown(
        Array.from(text, (char, i) =>
          i < revealed || char === " "
            ? char
            : CHARS[Math.floor(Math.random() * CHARS.length)],
        ).join(""),
      );
      if (revealed >= text.length) clearInterval(timer);
    }, 35);
    return () => clearInterval(timer);
  }, [inView, reduce, text]);

  return (
    <span ref={ref} className="relative inline-block">
      {/* holds the final width so the layout does not jump while decoding */}
      <span className="opacity-0">{text}</span>
      <span aria-hidden="true" className="absolute left-0 top-0 whitespace-nowrap">
        {shown}
      </span>
    </span>
  );
}
