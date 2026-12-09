"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* Image that drifts against the scroll while it is on screen (±70px). */
export default function Parallax({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [y, setY] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let on = false, raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh - r.top) / (vh + r.height); // 0 → 1 while crossing the viewport
      setY(Math.max(-0.5, Math.min(0.5, 0.5 - p)) * 140);
    };
    const onScroll = () => { if (on && !raf) raf = requestAnimationFrame(update); };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) update(); });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={ref} className="parallax" style={{ transform: `translateY(${y}px)` }}>
      <Image src={src} alt={alt} width={640} height={800} sizes="320px" />
    </div>
  );
}
