"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

export default function Viewer({ slides, title, ratio }: { slides: string[]; title: string; ratio: string }) {
  const [i, setI] = useState(0);
  const n = slides.length;
  const go = useCallback((d: number) => setI((x) => Math.min(n - 1, Math.max(0, x + d))), [n]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [go]);
  const [x0, setX0] = useState<number | null>(null);
  return (
    <div className="viewer">
      <div className="viewer-stage" style={{ aspectRatio: ratio }}
        onTouchStart={(e) => setX0(e.touches[0].clientX)}
        onTouchEnd={(e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); setX0(null); }}>
        {slides.map((s, k) => (
          <div key={s} className={`vslide ${k === i ? "on" : ""}`} aria-hidden={k !== i}>
            <Image src={s} alt={`${title} — slide ${k + 1}`} fill sizes="(max-width: 700px) 92vw, 560px" priority={k < 2} />
          </div>
        ))}
        <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
      </div>
      <div className="viewer-bar">
        <button onClick={() => go(-1)} disabled={i === 0} aria-label="Previous slide">←</button>
        <div className="scrub">
          {slides.map((_, k) => <button key={k} className={k === i ? "on" : k < i ? "past" : ""} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} />)}
        </div>
        <span className="vcount">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
        <button onClick={() => go(1)} disabled={i === n - 1} aria-label="Next slide">→</button>
      </div>
    </div>
  );
}
