"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";

/* A staff-ID card hanging from a lanyard. It sways gently, and you can grab it
   and swing it; it springs back like a pendulum. */
function barcode(seed: string) {
  let h = 2166136261;
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  for (let i = 0; x < 118; i++) {
    h ^= seed.charCodeAt(i % seed.length); h = Math.imul(h, 16777619) >>> 0;
    const w = 1 + (h % 3);
    if (i % 2 === 0) bars.push({ x, w });
    x += w + 1 + ((h >> 3) % 2);
  }
  return bars;
}

export default function IdBadge() {
  const rig = useRef<HTMLDivElement>(null);
  const st = useRef({ a: 0, v: 0, drag: false, grabA: 0, grabX: 0, lastX: 0, lastT: 0 });

  useEffect(() => {
    const el = rig.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(0.033, (t - last) / 1000); last = t;
      const s = st.current;
      if (!s.drag) {
        const sway = reduce ? 0 : Math.sin(t / 1400) * 2.2;          // idle sway, degrees
        const acc = -28 * (s.a - sway) - 2.6 * s.v;                    // spring + damping
        s.v += acc * dt; s.a += s.v * dt;
      }
      el.style.transform = `rotate(${s.a.toFixed(3)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const down = (e: PointerEvent) => {
      const s = st.current;
      s.drag = true; s.grabA = s.a; s.grabX = e.clientX; s.lastX = e.clientX; s.lastT = performance.now(); s.v = 0;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      const s = st.current;
      if (!s.drag) return;
      const now = performance.now();
      s.a = Math.max(-38, Math.min(38, s.grabA + (e.clientX - s.grabX) * 0.12));
      s.v = ((e.clientX - s.lastX) * 0.12) / Math.max(0.008, (now - s.lastT) / 1000);
      s.lastX = e.clientX; s.lastT = now;
    };
    const up = () => { st.current.drag = false; };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  const bars = barcode(site.name);
  const city = site.location.split(",")[0];
  return (
    <div className="badge-wrap" aria-label={`ID card: ${site.name}, ${site.shortName}`} role="img">
      <div className="badge-rig" ref={rig}>
        <div className="strap"><span className="strap-text">THE M STUDIO · THE M STUDIO · THE M STUDIO</span></div>
        <div className="clip"><span /></div>
        <div className="badge-card">
          <div className="badge-top">
            <span className="badge-brand"><i>M</i>Official ID</span>
            <span className="badge-loc"><i className="dot" />{city.toUpperCase()} · BD</span>
          </div>
          <div className="badge-photo">
            {site.photo && <Image src={site.photo} alt="" fill sizes="240px" priority draggable={false} />}
            <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
          </div>
          <span className="badge-role">{site.shortName}</span>
          <b className="badge-name">{site.name.toUpperCase()}</b>
          <span className="badge-sub">Based in {city}</span>
          <div className="badge-foot">
            <div><span>ID NO.</span><b>TM-{new Date().getFullYear()}</b></div>
            <svg viewBox="0 0 120 26" width="96" height="22" aria-hidden>
              {bars.map((b, i) => <rect key={i} x={b.x} y="0" width={b.w} height="26" fill="currentColor" />)}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
