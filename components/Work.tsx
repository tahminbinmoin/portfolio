"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { categories, allProjects, coverSrc, slideSrc, countSub, countCategory, countNoun } from "@/content/work";

const fmt = (n: number) => `00:${String(n).padStart(2, "0")}`;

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
    <section className="work wrap" id="work">
      <div className="sec-head">
        <span className="sec-num">02</span><span className="sec-tag">Selected work</span>
        <h2 className="display">Work<span className="ember">.</span></h2>
      </div>

      {/* level 1 — categories */}
      <div className="cats" role="tablist" aria-label="Work categories">
        <span className="mono-label cats-label">Category</span>
        {categories.map((c) => (
          <button key={c.id} role="tab" aria-selected={c.id === catId} className={`cat-tab ${c.id === catId ? "on" : ""}`} onClick={() => pickCat(c.id)}>
            {c.title}<span className="cat-count">{countCategory(c)}</span>
          </button>
        ))}
      </div>
      <p className="cat-desc">{cat.blurb}</p>

      {/* level 2 — sub-categories */}
      <div className="sub-label mono-label">{cat.subLabel ?? "Sub-categories"}</div>
      <div className="clips" role="tablist" aria-label={`${cat.title} ${cat.subLabel ?? "sub-categories"}`}>
        {cat.subcategories.map((s, i) => (
          <button key={s.id} role="tab" aria-selected={s.id === sub.id} className={`clip ${s.id === sub.id ? "on" : ""}`} onClick={() => setSubId(s.id)}>
            <span className="clip-top"><span>{String(i + 1).padStart(2, "0")}</span><span>{fmt(countSub(cat, s))}</span></span>
            <span className="clip-name">{s.short}</span>
            <span className="clip-bar"><span /></span>
          </button>
        ))}
      </div>

      <div className="cat-head">
        <div className="cat-title">
          <span className="cat-icon">{String(cat.subcategories.indexOf(sub) + 1).padStart(2, "0")}</span>
          <h3 className="display">{sub.title}</h3>
          <span className="pill">{countSub(cat, sub)} {countNoun(cat, countSub(cat, sub))}</span>
        </div>
        <p className="cat-blurb">{sub.blurb}</p>
        {sub.pdf && <a className="btn-ghost" href={sub.pdf} target="_blank" rel="noreferrer">Download PDF ↗</a>}
      </div>

      <div className="grid" key={cat.id + sub.id}>
        {refs.map((p, i) => (
          <Link href={`/work/${p.slug}`} key={p.slug} className="card" style={{ animationDelay: `${i * 70}ms` }}>
            <div className="card-media">
              {p.slides > 1 && (
                <div className="peek" aria-hidden>
                  <Image src={slideSrc(p, 2)} alt="" fill sizes="(max-width: 700px) 50vw, 300px" />
                </div>
              )}
              <div className="cover">
                <Image src={coverSrc(p)} alt={p.title} fill sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 300px" />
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
