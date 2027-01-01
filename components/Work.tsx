"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { categories, allProjects, coverSrc, countSub, countCategory, countNoun, totalPieces } from "@/content/work";
import SecHead from "./SecHead";
import { ArrowUpRight, Layers } from "./Icons";

export default function Work() {
  const [catId, setCatId] = useState(categories[0].id);
  const cat = categories.find((c) => c.id === catId)!;
  const [subId, setSubId] = useState(cat.subcategories[0].id);
  const sub = cat.subcategories.find((s) => s.id === subId) ?? cat.subcategories[0];
  const refs = allProjects.filter((p) => p.category.id === cat.id && p.sub.id === sub.id);

  const pickCat = (id: string) => {
    const c = categories.find((x) => x.id === id)!;
    setCatId(id);
    setSubId(c.subcategories[0].id);
  };

  return (
    <section className="sec" id="work">
      <div className="wrap">
        <SecHead tag="Curated selection" line title="Selected" accent="work." text={cat.blurb}
          stat={String(totalPieces ?? "")} statLabel="Pieces" />

        {/* level 1: categories */}
        <div className="cats" role="tablist" aria-label="Work categories">
          {categories.map((c) => (
            <button key={c.id} role="tab" aria-selected={c.id === catId} className={`cat-tab ${c.id === catId ? "on" : ""}`} onClick={() => pickCat(c.id)}>
              {c.title}<span className="cat-n">{countCategory(c)}</span>
            </button>
          ))}
        </div>

        {/* level 2: sub-categories */}
        <div className="subs" role="tablist" aria-label={`${cat.title} ${cat.subLabel ?? "sub-categories"}`}>
          <span className="subs-label"><Layers size={12} />{cat.subLabel ?? "Sub-categories"}</span>
          {cat.subcategories.map((s) => (
            <button key={s.id} role="tab" aria-selected={s.id === sub.id} className={`sub-tab ${s.id === sub.id ? "on" : ""}`} onClick={() => setSubId(s.id)}>
              {s.short} <span>{countSub(cat, s)}</span>
            </button>
          ))}
        </div>

        <div className="sub-info" key={"i" + cat.id + sub.id}>
          <p><b>{sub.title}.</b> {sub.blurb} <span className="dim">{countSub(cat, sub)} {countNoun(cat, countSub(cat, sub))}.</span></p>
          {sub.pdf && <a className="pill-btn dark sm" href={sub.pdf} target="_blank" rel="noreferrer">Download the PDF <span className="pill-ic"><ArrowUpRight size={12} /></span></a>}
        </div>

        <div className={`grid ${refs.some((p) => p.video) ? "grid-video" : ""}`} key={cat.id + sub.id}>
          {refs.map((p, i) => (
            <Link href={`/work/${p.slug}`} key={p.slug} className="card" style={{ animationDelay: `${i * 60}ms` }}
              onMouseEnter={(e) => { const v = e.currentTarget.querySelector("video"); if (v) v.play().catch(() => {}); }}
              onMouseLeave={(e) => { const v = e.currentTarget.querySelector("video"); if (v) { v.pause(); v.currentTime = 0; } }}>
              <div className={`card-media ${p.video ? "tall" : ""}`}>
                <Image src={coverSrc(p)} alt={p.title} fill sizes={p.video ? "(max-width: 700px) 46vw, (max-width: 1100px) 23vw, 240px" : "(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 300px"} />
                {p.video && <video src={p.video.src} muted loop playsInline preload="none" aria-hidden tabIndex={-1} />}
                {p.video && <span className="card-len"><span aria-hidden>▶</span> {p.video.length}</span>}
                {p.demo && <span className="card-len card-demo"><span aria-hidden>▶</span> Demo {p.demo.length}</span>}
              </div>
              <div className="card-body">
                <span className="card-kicker"><i className="dot live" />{p.type}</span>
                <h3>{p.title}</h3>
                <div className="card-foot">
                  <span>{p.video ? p.sub.short : `${p.slides} ${p.slides === 1 ? "slide" : "slides"}`}</span>
                  <span className="card-go">View details <span className="pill-ic"><ArrowUpRight size={11} /></span></span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
