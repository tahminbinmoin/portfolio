"use client";
import { useEffect, useState } from "react";

/* Types the text out once, then keeps a blinking cursor. The full text is in the
   HTML for search engines and screen readers. */
export default function Typewriter({ text, speed = 85 }: { text: string; speed?: number }) {
  const [n, setN] = useState(text.length);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let i = 0;
    const id = setInterval(() => { i += 1; setN(i); if (i >= text.length) clearInterval(id); }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return (
    <span className="tw" aria-label={text}>
      <span aria-hidden>{text.slice(0, n)}</span>
      <span className="tw-cursor" aria-hidden />
      <span className="tw-ghost" aria-hidden>{text.slice(n)}</span>
    </span>
  );
}
