"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { categories, coverSrc, slideSrc } from "@/content/work";

const fmt = (n: number) => `00:${String(n).padStart(2, "0")}`;

export default function Work() {
  const [active, setActive] = useState(categories[0].id);
  const cat = categories.find((c) => c.id === active)!;
  const count = cat.projects.reduce((n, p) => n + p.slides, 0);
  return (
    <section className="work wrap" id="work">
      <div className="sec-head">
        <span className="sec-num">02</span><span className="sec-tag">Selected work</span>
        <h2 className="display">Work<span className="ember">.</span></h2>
      </div>

      <div className="clips" role="tablist">
        {categories.map((c, i) => {
          const pieces = c.projects.reduce((n, p) => n + p.slides, 0);
          return (
            <button key={c.id} role="tab" aria-selected={c.id === active} className={`clip ${c.id === active ? "on" : ""}`} onClick={() => setActive(c.id)}>
              <span className="clip-top"><span>{String(i + 1).padStart(2, "0")}</span><span>{fmt(pieces)}</span></span>
              <span className="clip-name">{c.short}</span>
              <span className="clip-bar"><span /></span>
            </button>
          );
        })}
      </div>

      <div className="cat-head">
        <div className="cat-title">
          <span className="cat-icon">{String(categories.indexOf(cat) + 1).padStart(2, "0")}</span>
          <h3 className="display">{cat.title}</h3>
          <span className="pill">{count} pieces</span>
        </div>
        <p className="cat-blurb">{cat.blurb}</p>
        {cat.pdf && <a className="btn-ghost" href={cat.pdf} target="_blank" rel="noreferrer">Download PDF ↗</a>}
      </div>

      <div className="grid" key={cat.id}>
        {cat.projects.map((p, i) => (
          <Link href={`/work/${p.slug}`} key={p.slug} className="card" style={{ animationDelay: `${i * 70}ms` }}>
            <div className="card-media">
              {p.slides > 1 && (
                <div className="peek" aria-hidden>
                  <Image src={slideSrc(cat.id, p, 2)} alt="" fill sizes="(max-width: 700px) 50vw, 300px" />
                </div>
              )}
              <div className="cover">
                <Image src={coverSrc(cat.id, p)} alt={p.title} fill sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 300px" />
              </div>
              <span className="badge">{p.slides} {p.slides === 1 ? "slide" : "slides"}</span>
            </div>
            <div className="card-body">
              <div className="card-type">{p.type}</div>
              <h4>{p.title}</h4>
              <span className="card-cta">View project →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
