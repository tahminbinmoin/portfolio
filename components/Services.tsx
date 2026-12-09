"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import Reveal from "./Reveal";
import { ChevronLeft, ChevronRight } from "./Icons";

/* Auto-scrolling service cards (every 3s, pauses on hover). The list is tripled
   and the index snaps back to the middle copy, so it scrolls forever. */
export default function Services() {
  const list = site.services;
  const n = list.length;
  const items = [...list, ...list, ...list];
  const [idx, setIdx] = useState(n);
  const [anim, setAnim] = useState(true);
  const [step, setStep] = useState(451.5);
  const [paused, setPaused] = useState(false);
  const first = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const measure = () => { if (first.current) setStep(first.current.offsetWidth + 24); };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const go = useCallback((d: number) => { setAnim(true); setIdx((i) => i + d); }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 3000);
    return () => clearInterval(t);
  }, [paused, go]);

  // once the slide finishes, jump silently back into the middle copy
  const onEnd = () => {
    if (idx >= 2 * n || idx < n) { setAnim(false); setIdx((i) => (i >= 2 * n ? i - n : i + n)); }
  };
  useEffect(() => { if (!anim) { const r = requestAnimationFrame(() => setAnim(true)); return () => cancelAnimationFrame(r); } }, [anim]);

  return (
    <section className="svc-sec" id="services">
      <div className="svc-head">
        <Reveal delay={0.1}><h2 className="big-h">What I <span className="serif">bring</span></h2></Reveal>
        <Reveal delay={0.2} className="svc-meta">
          <span className="svc-dots" aria-hidden>{list.map((s) => <i key={s.title} />)}</span>
          <span>{n} services · {site.stats[1]?.value ?? 3} industries</span>
        </Reveal>
      </div>
      <div className="svc-viewport" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="svc-track" onTransitionEnd={(e) => { if (e.target === e.currentTarget) onEnd(); }}
          style={{ transform: `translateX(${-idx * step}px)`, transition: anim ? "transform .8s cubic-bezier(0.4,0,0.2,1)" : "none" }}>
          {items.map((s, k) => (
            <div key={k} ref={k === 0 ? first : undefined} className={`svc-card ${k < idx ? "gone" : ""}`} style={!anim ? { transition: "none" } : undefined} aria-hidden={k < n || k >= 2 * n}>
              <span className="svc-num serif">{String((k % n) + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <div className="svc-tags"><span className="arrow">→</span>{s.tags.join(" · ")}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="svc-ctrl">
        <button onClick={() => go(-1)} aria-label="Previous service"><ChevronLeft /></button>
        <button onClick={() => go(1)} aria-label="Next service"><ChevronRight /></button>
      </div>
    </section>
  );
}
