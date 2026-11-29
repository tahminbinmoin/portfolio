"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1200;
      const step = (t: number) => {
        const k = Math.min(1, (t - start) / dur);
        setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref} className="num">{v}<em>{suffix}</em></span>;
}

export default function Stats() {
  return (
    <section className="stats wrap">
      {site.stats.map((s) => (
        <div key={s.label} className="stat">
          <Counter to={s.value} suffix={s.suffix} />
          <div className="stat-label">{s.label}</div>
          <div className="stat-track"><span /></div>
        </div>
      ))}
    </section>
  );
}
