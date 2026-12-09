"use client";
import { useRef, useState } from "react";
import { site } from "@/content/site";
import { allProjects, coverSrc } from "@/content/work";
import { MailIcon } from "./Icons";

type Trail = { id: number; x: number; y: number; rot: number; src: string };

/* Big call-to-action. Moving the mouse over it leaves a trail of project covers. */
export default function Partner() {
  const covers = allProjects.map(coverSrc);
  const [trail, setTrail] = useState<Trail[]>([]);
  const last = useRef(0);
  const id = useRef(0);
  const box = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const now = performance.now();
    if (now - last.current < 80 || !box.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    last.current = now;
    const r = box.current.getBoundingClientRect();
    const t: Trail = { id: id.current++, x: e.clientX - r.left, y: e.clientY - r.top, rot: Math.random() * 20 - 10, src: covers[id.current % covers.length] };
    setTrail((v) => [...v.slice(-14), t]);
    window.setTimeout(() => setTrail((v) => v.filter((x) => x.id !== t.id)), 1000);
  };

  return (
    <section className="partner" id="contact">
      <div className="partner-box" ref={box} onMouseMove={onMove}>
        {trail.map((t) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={t.id} src={t.src} alt="" className="trail" style={{ left: t.x, top: t.y, ["--r" as string]: `${t.rot}deg` }} />
        ))}
        <h2 className="partner-h serif">Let&apos;s make it work</h2>
        {site.email && (
          <a href={`mailto:${site.email}`} className="btn btn-primary partner-cta">
            <span className="avatar serif">M</span>
            <span>Knock me</span>
            <MailIcon size={16} />
          </a>
        )}
        {site.email && <a className="partner-mail" href={`mailto:${site.email}`}>{site.email}</a>}
      </div>
    </section>
  );
}
