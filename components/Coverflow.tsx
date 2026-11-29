"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export type FlowItem = { src: string; title: string; type: string; category: string; href: string };

export default function Coverflow({ items }: { items: FlowItem[] }) {
  const n = items.length;
  const router = useRouter();
  const [i, setI] = useState(0);
  const [drag, setDrag] = useState(0);
  const [hover, setHover] = useState(false);
  const start = useRef<{ x: number; t: number } | null>(null);
  const moved = useRef(false);
  const step = useRef(240);

  useEffect(() => {
    const set = () => { step.current = window.innerWidth < 700 ? 150 : 240; };
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);

  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);

  // gentle autoplay, paused while hovering or dragging
  useEffect(() => {
    if (hover || start.current) return;
    const id = setInterval(() => go(1), 3800);
    return () => clearInterval(id);
  }, [hover, go, i]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest?.("input,textarea")) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [go]);

  const onDown = (e: React.PointerEvent) => {
    start.current = { x: e.clientX, t: Date.now() };
    moved.current = false;
  };
  const onMove = (e: React.PointerEvent) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    if (Math.abs(dx) > 6) moved.current = true;
    setDrag(dx);
  };
  const onUp = () => {
    if (!start.current) return;
    const shift = Math.round(-drag / (step.current * 0.8));
    if (shift) go(shift);
    start.current = null;
    setDrag(0);
  };

  const wrap = (o: number) => {
    let v = ((o % n) + n) % n;
    if (v > n / 2) v -= n;
    return v;
  };

  const active = items[i];
  return (
    <div className="flow" onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); onUp(); }}>
      <div
        className={`flow-stage ${start.current ? "dragging" : ""}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured designs"
      >
        {items.map((it, k) => {
          const o = wrap(k - i) + drag / step.current;
          const a = Math.abs(o);
          const hidden = a > 3.2;
          const style: React.CSSProperties = {
            transform: `translateX(calc(${o} * var(--step))) translateZ(${-a * 150}px) rotateY(${-Math.max(-1, Math.min(1, o)) * 32}deg) scale(${1 - Math.min(a, 3) * 0.04})`,
            zIndex: 100 - Math.round(a * 10),
            opacity: hidden ? 0 : 1 - Math.max(0, a - 2) * 0.6,
            pointerEvents: hidden ? "none" : "auto",
            filter: a > 0.5 ? `brightness(${1 - Math.min(a, 2.5) * 0.18})` : "none",
          };
          return (
            <a
              key={it.href}
              href={it.href}
              className={`flow-card ${a < 0.5 ? "on" : ""}`}
              style={style}
              draggable={false}
              onClick={(e) => {
                e.preventDefault();
                if (moved.current) return;
                router.push(it.href);
              }}
              aria-label={`${it.title} — open project`}
            >
              <Image src={it.src} alt={it.title} fill sizes="(max-width: 700px) 60vw, 300px" draggable={false} priority={a < 1.5} />
              <span className="flow-open">Open ↗</span>
            </a>
          );
        })}
      </div>

      <div className="flow-bar">
        <button onClick={() => go(-1)} aria-label="Previous design">←</button>
        <a className="flow-caption" href={active.href} onClick={(e) => { e.preventDefault(); router.push(active.href); }}>
          <span className="flow-type">{active.category} · {active.type}</span>
          <span className="flow-title">{active.title}</span>
        </a>
        <button onClick={() => go(1)} aria-label="Next design">→</button>
      </div>
      <div className="flow-dots">
        {items.map((it, k) => <button key={it.href} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={`Show ${it.title}`} />)}
      </div>
      <p className="flow-hint">Swipe or drag · click a design to open it</p>
    </div>
  );
}
