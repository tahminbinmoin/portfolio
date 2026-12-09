"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { categories, allProjects, coverSrc, countSub, countNoun } from "@/content/work";
import Reveal from "./Reveal";

export default function Work() {
  const [catId, setCatId] = useState(categories[0].id);
  const cat = categories.find((c) => c.id === catId)!;
  const [subId, setSubId] = useState(cat.subcategories[0].id);
  const sub = cat.subcategories.find((s) => s.id === subId) ?? cat.subcategories[0];
  const refs = allProjects.filter((p) => p.category.id === cat.id && p.sub.id === sub.id);

  const pickCat = (id: string) => {
    const c = categories.find((x) => x.id === id);
    if (!c) return;
    setCatId(id);
    setSubId(c.subcategories[0].id);
  };

  // links like #work-vibe-coded-projects open that category
  useEffect(() => {
    const read = () => {
      const h = window.location.hash;
      if (!h.startsWith("#work-")) return;
      pickCat(h.slice(6));
      requestAnimationFrame(() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }));
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  return (
    <section className="work" id="work">
      <Reveal delay={0.1}><h2 className="big-h">Selected <span className="serif">work</span></h2></Reveal>

      <Reveal delay={0.2} className="tabs" >
        <div role="tablist" aria-label="Work categories" className="tab-row">
          {categories.map((c) => (
            <button key={c.id} role="tab" aria-selected={c.id === catId} className={`tab ${c.id === catId ? "on" : ""}`} onClick={() => pickCat(c.id)}>
              {c.title}
            </button>
          ))}
        </div>
        <div role="tablist" aria-label={`${cat.title} ${cat.subLabel ?? "sub-categories"}`} className="tab-row sub">
          <span className="tab-label">{cat.subLabel ?? "Sub-categories"}</span>
          {cat.subcategories.map((s) => (
            <button key={s.id} role="tab" aria-selected={s.id === sub.id} className={`chip ${s.id === sub.id ? "on" : ""}`} onClick={() => setSubId(s.id)}>
              {s.short}<span className="chip-n">{countSub(cat, s)}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <div className="sub-head" key={"h" + cat.id + sub.id}>
        <div>
          <h3 className="serif">{sub.title}</h3>
          <p>{sub.blurb} <span className="muted">{countSub(cat, sub)} {countNoun(cat, countSub(cat, sub))}.</span></p>
        </div>
        {sub.pdf && <a className="btn btn-secondary" href={sub.pdf} target="_blank" rel="noreferrer">Download PDF</a>}
      </div>

      <div className="proj-grid" key={cat.id + sub.id}>
        {refs.map((p, i) => (
          <Link href={`/work/${p.slug}`} key={p.slug} className="proj" style={{ animationDelay: `${0.05 + i * 0.08}s` }}>
            <div className="proj-img">
              <Image src={coverSrc(p)} alt={p.title} fill sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 380px" />
            </div>
            <div className="proj-text">
              <h4 className="serif">{p.title}</h4>
              <p>{p.type} · {p.slides} {p.slides === 1 ? "slide" : "slides"}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
