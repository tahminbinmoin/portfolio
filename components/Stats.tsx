"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setV(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - start) / 1100);
        setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref} className="num">{v}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="stats wrap">
      {site.stats.map((s) => (
        <div key={s.label} className="stat">
          <Counter to={s.value} suffix={s.suffix} />
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
