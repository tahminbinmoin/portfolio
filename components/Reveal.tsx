"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* Fades its children up once they scroll into view (threshold 0.1, once). */
export function useInView<T extends Element>(threshold = 0.1) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold]);
  return { ref, inView };
}

export default function Reveal({ delay = 0, className = "", style, children }: { delay?: number; className?: string; style?: CSSProperties; children: ReactNode }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`${className} ${inView ? "fade-up" : "pre-fade"}`} style={{ ...style, animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
}
