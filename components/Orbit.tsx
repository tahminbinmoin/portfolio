"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export type OrbitItem = { src: string; title: string; type: string; category: string; href: string };

const AUTO_SPEED = 9; // degrees per second while idle

export default function Orbit({ items }: { items: OrbitItem[] }) {
  const n = items.length;
  const step = 360 / n;
  const router = useRouter();
  const ring = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const vel = useRef(0);            // inertia after a swipe (deg / s)
  const target = useRef<number | null>(null); // used by the arrow buttons
  const hovering = useRef(false);
  const drag = useRef<{ x: number; a: number; lastX: number; lastT: number } | null>(null);
  const moved = useRef(false);
  const [front, setFront] = useState(0);

  const frontOf = useCallback((a: number) => ((Math.round(-a / step) % n) + n) % n, [n, step]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (!drag.current) {
        if (target.current !== null) {
          const d = target.current - angle.current;
          angle.current += d * Math.min(1, dt * 8);
          if (Math.abs(d) < 0.05) { angle.current = target.current; target.current = null; }
        } else if (Math.abs(vel.current) > 1) {
          angle.current += vel.current * dt;
          vel.current *= Math.pow(0.04, dt); // friction
        } else if (!reduce) {
          angle.current -= AUTO_SPEED * dt * (hovering.current ? 0.25 : 1);
        }
      }
      if (ring.current) ring.current.style.transform = `rotateX(-4deg) rotateY(${angle.current}deg)`;
      const f = frontOf(angle.current);
      setFront((p) => (p === f ? p : f));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [frontOf]);

  const go = (dir: number) => {
    vel.current = 0;
    const base = target.current ?? Math.round(angle.current / step) * step;
    target.current = base - dir * step;
  };

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, a: angle.current, lastX: e.clientX, lastT: performance.now() };
    moved.current = false;
    vel.current = 0;
    target.current = null;
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 6) moved.current = true;
    angle.current = d.a + dx * 0.28;
    const now = performance.now();
    const dt = (now - d.lastT) / 1000;
    if (dt > 0) vel.current = ((e.clientX - d.lastX) * 0.28) / dt;
    d.lastX = e.clientX;
    d.lastT = now;
  };
  const onUp = () => {
    if (!drag.current) return;
    drag.current = null;
    vel.current = Math.max(-400, Math.min(400, vel.current));
  };

  const active = items[front];
  return (
    <div className="orbit-block">
      <div
        className="orbit-stage"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={() => { hovering.current = false; onUp(); }}
        onPointerEnter={() => { hovering.current = true; }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured designs — drag or swipe to spin, click a design to open it"
      >
        <div className="orbit-ring" ref={ring}>
          {items.map((it, k) => (
            <a
              key={it.href}
              href={it.href}
              className={`orbit-item ${k === front ? "on" : ""}`}
              style={{ transform: `rotateY(${k * step}deg) translateZ(var(--orbit-r))` }}
              draggable={false}
              onClick={(e) => {
                e.preventDefault();
                if (moved.current) return;
                router.push(it.href);
              }}
              aria-label={`${it.title} — open project`}
            >
              <Image src={it.src} alt={it.title} fill sizes="200px" draggable={false} priority={k < 4} />
            </a>
          ))}
        </div>
      </div>

      <div className="flow-bar wrap">
        <span className="flow-count">{String(front + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
        <a className="flow-caption" href={active.href} onClick={(e) => { e.preventDefault(); router.push(active.href); }}>
          <span className="flow-title">{active.title}</span>
          <span className="flow-type">{active.category} — {active.type}</span>
        </a>
        <div className="flow-btns">
          <button onClick={() => go(-1)} aria-label="Previous design">←</button>
          <button onClick={() => go(1)} aria-label="Next design">→</button>
        </div>
      </div>
      <p className="flow-hint wrap">Drag to spin. Click a design to open it.</p>
    </div>
  );
}
